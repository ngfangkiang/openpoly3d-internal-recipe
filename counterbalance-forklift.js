// Asset: counterbalance_forklift | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Chassis + Articulated Mast & Prismatic Forks
// Features: Arch-cutout chassis, ROPS cage, twin telescoping tilt pistons, lifting carriage, LPG/Electric deck swap, 512px industrial decals

export const meta = {
    id: 'counterbalance_forklift',
    name: 'Counterbalance Forklift',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_lifting', 'hydraulic_mast'],
    sceneTags: ['vehicle', 'forklift', 'construction', 'warehouse', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_amber', options: ['safety_amber', 'port_crimson', 'electric_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 2.35, min: 2.0, max: 2.85, step: 0.15 },
        hasLpgTank: { type: 'boolean', group: 'structure', default: true },
        forkLift: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial LPG Workhorse',
            values: { colorway: 'safety_amber', accentColor: '', mastHeight: 2.35, hasLpgTank: true, forkLift: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Electric Warehouse',
            values: { colorway: 'electric_cobalt', accentColor: '#00E5FF', mastHeight: 2.0, hasLpgTank: false, forkLift: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High-Reach Yard Lifter',
            values: { colorway: 'safety_amber', accentColor: '#FF9E2C', mastHeight: 2.85, hasLpgTank: true, forkLift: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Operator',
            values: { colorway: 'safety_amber', accentColor: '#FFB300', mastHeight: 2.45, hasLpgTank: true, forkLift: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Port Electric High-Mast',
            values: { colorway: 'port_crimson', accentColor: '#FF9E2C', mastHeight: 2.6, hasLpgTank: false, forkLift: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_pallet_jack', 'hydraulic_scissor_lift', 'industrial_shipping_container', 'site_operator_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_amber', 'port_crimson', 'electric_cobalt'], 'safety_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 2.0, 2.85, 2.35);
    const hasLpgTank = options.hasLpgTank !== undefined ? Boolean(options.hasLpgTank) : true;
    const forkLift = clamp(options.forkLift, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasLpgTank, forkLift, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_amber: { body: '#F2A900', accent: '#E65100', counterweight: '#2B3038', rim: '#D8DEE6', beacon: '#FF9E2C', worklight: '#FFF3D1', unitCode: 'FL-30' },
        port_crimson: { body: '#C93B4B', accent: '#FFB300', counterweight: '#242931', rim: '#C2CDD8', beacon: '#FF9E2C', worklight: '#E8F7FF', unitCode: 'PT-45' },
        electric_cobalt: { body: '#2F6FD6', accent: '#00E5FF', counterweight: '#262C36', rim: '#CFD8E3', beacon: '#FFB300', worklight: '#E0F7FF', unitCode: 'EV-25' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const smoothVal = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        S,
        bodyLen: 2.28 * S,
        bodyW: 1.32 * S,
        groundClearance: 0.18 * S,
        floorY: 0.42 * S,
        beltlineY: 0.88 * S,
        hoodTopY: 0.94 * S,
        roofY: 2.12 * S,
        cageHalfW: 0.56 * S,
        cageFrontZ: 0.62 * S,
        cageRearZ: -0.62 * S,
        rFrontWheel: 0.34 * S,
        frontTireW: 0.24 * S,
        frontAxleZ: 0.74 * S,
        frontTrackHalfW: 0.60 * S,
        rRearWheel: 0.25 * S,
        rearTireW: 0.20 * S,
        rearAxleZ: -0.78 * S,
        rearTrackHalfW: 0.54 * S,
        mastZ: 1.18 * S,
        mastH: mastHeight * S,
        mastRailHalfX: 0.31 * S,
        forkLen: 1.12 * S,
        forkW: 0.125 * S,
        forkThick: 0.044 * S,
        forkSpreadX: 0.25 * S,
        maxLiftTravel: Math.max(0.95 * S, (mastHeight - 0.82) * S),
        liftOffsetY: forkLift * Math.max(0.95 * S, (mastHeight - 0.82) * S),
        seatTopY: 1.06 * S,
        forkBaseLocalY: -0.20 * S,
        hasLpgTank: hasLpgTank ? 1 : 0
    });

    const matBody = makeMat('mat_fl_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.65, weathering: roleProfile.weatheringPreset
    });
    const matCounterweight = makeMat('mat_fl_counterweight', 'secondary_trim', {
        color: pal.counterweight, roughness: 0.72, metalness: 0.14, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matDarkFrame = makeMat('mat_fl_frame', 'secondary_trim', {
        color: '#22262E', roughness: 0.64, metalness: 0.28, hdrMetalness: 0.62, microKind: 'metal'
    });
    const matSteel = makeMat('mat_fl_steel', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_fl_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matBrass = makeMat('mat_fl_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_fl_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.12
    });
    const matSeat = makeMat('mat_fl_seat', 'secondary_trim', {
        color: '#2C3038', roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_fl_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_fl_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fl_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fl_rotor', 'metal_hardware', {
        color: '#646C78', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_fl_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matTank = makeMat('mat_fl_tank', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.82
    });
    const matFireRed = makeMat('mat_fl_extinguisher', 'primary_surface', {
        color: '#C93B4B', roughness: 0.26, metalness: 0.18
    });
    const matMirrorGlass = makeMat('mat_fl_mirror', 'glass_clear', {
        color: '#9AD4F5', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.92
    });
    const matWorklight = makeMat('mat_fl_worklight', 'emissive_core', {
        color: pal.worklight, roughness: 0.12, metalness: 0.05,
        emissive: pal.worklight, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.worklight, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.worklight, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_fl_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.10, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_fl_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_fl_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(16, 44, w - 32, h - 88);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(16, 44, w - 32, 20);
        ctx.fillRect(16, h - 64, w - 32, 14);
        ctx.fillStyle = '#F6F8FA';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, 40, h * 0.48, w * 0.45);
        ctx.fillStyle = '#FFD54F';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('3000 KG', w - 40, h * 0.42, w * 0.40);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('COUNTERBALANCE', w - 40, h * 0.62, w * 0.44);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.06 });

    const matRearHazard = makeCanvasDecal('mat_fl_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(12, 16, w - 24, h - 32);
        ctx.save();
        ctx.beginPath();
        ctx.rect(12, 16, w - 24, h - 32);
        ctx.clip();
        ctx.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 16);
            ctx.lineTo(i + 32, 16);
            ctx.lineTo(i - 48, h - 16);
            ctx.lineTo(i - 80, h - 16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(w * 0.22, h * 0.28, w * 0.56, h * 0.44);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.22, h * 0.28, w * 0.56, h * 0.44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.05 });

    const matDashGauge = makeCanvasDecal('mat_fl_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384454';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('PWR 94%', 34, 62, 180);
        ctx.fillStyle = '#56A846';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(34 + i * 28, 82, 20, 44);
        }
        ctx.fillStyle = '#FFB300';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('HYD OK', w - 34, 62, 160);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('1428.5 HRS', w - 34, 118, 220);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.20, metalness: 0.05,
        emissive: '#6CE5FF', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#6CE5FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#6CE5FF', nightEmissiveIntensity: 0.85, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fl_body) matByName.mat_fl_body.color.set(p.body);
        if (matByName.mat_fl_counterweight) matByName.mat_fl_counterweight.color.set(p.counterweight);
        if (matByName.mat_fl_accent) matByName.mat_fl_accent.color.set(p.accent);
        if (matByName.mat_fl_rim) matByName.mat_fl_rim.color.set(p.rim);
        if (matByName.mat_fl_caliper) matByName.mat_fl_caliper.color.set(p.accent);
        if (matByName.mat_fl_beacon) {
            matByName.mat_fl_beacon.color.set(bx);
            setDayEmissive(matByName.mat_fl_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_fl_beacon, bx, 1.85);
        }
        if (matByName.mat_fl_worklight) {
            matByName.mat_fl_worklight.color.set(p.worklight);
            setDayEmissive(matByName.mat_fl_worklight, p.worklight, 0.25);
            setNightEmissive(matByName.mat_fl_worklight, p.worklight, 1.65);
        }
    });

    // 1. Single-Root Chassis Pivot & Wheel-Well Lower Body
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.bodyLen,
        width: L.bodyW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 0.42 * S,
        trunkLength: 0.56 * S,
        bevel: 0.03 * S,
        cornerRadius: 0.08 * S,
        cockpitCutout: { zRear: -0.34 * S, zFront: 0.56 * S, floorY: L.floorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rFrontWheel, axleY: L.rFrontWheel, clearance: 0.048 * S, tireWidth: L.frontTireW },
            { z: L.rearAxleZ, wheelRadius: L.rRearWheel, axleY: L.rRearWheel, clearance: 0.048 * S, tireWidth: L.rearTireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('forklift_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Heavy Cast-Iron Rear Counterweight Wrap + Radiator Vent + Tow Pin
    const cwBody = markNamedPart(makeMesh(
        'rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.02, 0.72 * S, 0.62 * S, 0.14 * S, 3, smoothVal, 0.94)),
        matCounterweight
    ));
    cwBody.position.set(0, L.groundClearance + 0.37 * S, -L.bodyLen * 0.5 + 0.24 * S);
    chassisPivot.add(cwBody);

    const cwVent = makeMesh(
        'rear_radiator_vent',
        makeRecessedPanel(L.bodyW * 0.56, 0.24 * S, 0.08 * S, 0.025 * S, 0.042 * S, 0.008 * S),
        matDarkFrame
    );
    cwVent.rotation.y = Math.PI;
    cwVent.position.set(0, L.groundClearance + 0.54 * S, -L.bodyLen * 0.5 - 0.04 * S);
    chassisPivot.add(cwVent);

    const towPocket = makeMesh(
        'rear_tow_pocket',
        makeRecessedPanel(0.24 * S, 0.18 * S, 0.09 * S, 0.028 * S, 0.055 * S, 0.008 * S),
        matDarkFrame
    );
    towPocket.rotation.y = Math.PI;
    towPocket.position.set(0, L.groundClearance + 0.20 * S, -L.bodyLen * 0.5 - 0.03 * S);
    const towPinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.15 * S], [0.036 * S, 0.155 * S], [0.036 * S, 0.18 * S], [0, 0.18 * S]], 10);
    const towPin = makeMesh('rear_tow_pin', towPinGeo, matChrome);
    towPin.position.set(0, L.groundClearance + 0.11 * S, -L.bodyLen * 0.5 - 0.04 * S);
    towPinGeo.dispose();
    chassisPivot.add(towPocket, towPin);

    // Side Flank Livery Plates + Anti-Slip Entry Steps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `side_skirt_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.28 * S, 0.84 * S, 0.014 * S, 2, 2.5)),
            matBody
        );
        sidePanel.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.groundClearance + 0.28 * S, 0.06 * S);
        chassisPivot.add(sidePanel);
        mountSurfaceDecal(`livery_decal_${tag}`, sidePanel, matSideLivery, [0.74 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
        });

        const stepPad = makeMesh(
            `entry_step_pad_${tag}`,
            makeRoundedBox(0.14 * S, 0.035 * S, 0.42 * S, 0.008 * S, 2, 2.5),
            matRubber
        );
        stepPad.position.set(sgn * (L.bodyW * 0.5 - 0.04 * S), L.floorY + 0.006 * S, 0.12 * S);
        chassisPivot.add(stepPad);
    }

    mountSurfaceDecal('rear_hazard_decal', cwBody, matRearHazard, [0.84 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.18 * S]
    });

    // Front Bumper Apron + Floor Mat
    const floorMat = makeMesh('cabin_floor_mat', makeRoundedBox(L.bodyW * 0.78, 0.024 * S, 0.82 * S, 0.008 * S, 2, 2.5), matRubber);
    floorMat.position.set(0, L.floorY + 0.010 * S, 0.12 * S);
    const engineHood = makeMesh('engine_seat_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.28 * S, 0.66 * S, 0.04 * S, 2, smoothVal)), matDarkFrame);
    engineHood.position.set(0, L.floorY + 0.14 * S, -0.32 * S);
    const frontCowl = makeMesh('front_dash_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.46 * S, 0.36 * S, 0.045 * S, 2, smoothVal)), matDarkFrame);
    frontCowl.position.set(0, L.floorY + 0.24 * S, 0.74 * S);
    chassisPivot.add(floorMat, engineHood, frontCowl);

    // 2. Operator Cockpit: Suspension Seat, Steering Column, 3 Hydraulic Levers, Pedals, Dash Screen
    const seatBase = makeMesh('seat_suspension_base', makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.02 * S, 2, 2.5), matDarkFrame);
    seatBase.position.set(0, L.hoodTopY - 0.14 * S, -0.24 * S);
    const seatCushion = makeMesh('seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.11 * S, 0.48 * S, 0.036 * S, 2, smoothVal)), matSeat);
    seatCushion.position.set(0, L.seatTopY - 0.055 * S, -0.20 * S);
    const seatBack = makeMesh('seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.52 * S, 0.11 * S, 0.036 * S, 2, smoothVal)), matSeat);
    seatBack.position.set(0, L.seatTopY + 0.22 * S, -0.44 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(seatBase, seatCushion, seatBack);

    for (const sgn of [-1, 1]) {
        const bolster = makeMesh(`seat_bolster_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.075 * S, 0.36 * S, 0.14 * S, 0.024 * S, 2, 2.4), matSeat);
        bolster.position.set(sgn * 0.23 * S, L.seatTopY + 0.17 * S, -0.39 * S);
        bolster.rotation.x = -0.14;
        chassisPivot.add(bolster);
    }

    // Steering Column + Wheel + Asymmetric Spinner Knob
    const steerCol = makeStrutBetween('steering_column', [0, L.floorY + 0.16 * S, 0.62 * S], [0, L.beltlineY + 0.36 * S, 0.34 * S], [0.048 * S, 0.038 * S], matDarkFrame, { parent: chassisPivot });
    const steerHubGroup = makeGroup('steering_wheel_hub');
    steerHubGroup.position.set(0, L.beltlineY + 0.38 * S, 0.32 * S);
    steerHubGroup.rotation.x = 0.68;
    const steerRimGeo = new THREE.TorusGeometry(0.18 * S, 0.022 * S, 8, 20);
    const steerRim = makeMesh('steering_wheel_rim', steerRimGeo, matRubber);
    steerRimGeo.dispose();
    const steerHubGeo = makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.02 * S], [0.048 * S, 0.028 * S], [0, 0.028 * S]], 10);
    steerHubGeo.rotateX(Math.PI * 0.5);
    const steerHub = makeMesh('steering_wheel_cap', steerHubGeo, matDarkFrame);
    steerHubGeo.dispose();
    steerHubGroup.add(steerRim, steerHub);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
        makeStrutBetween(`steer_spoke_${i}`, [0, 0, 0], [Math.cos(ang) * 0.17 * S, Math.sin(ang) * 0.17 * S, 0], 0.014 * S, matSteel, { parent: steerHubGroup });
    }
    const spinnerGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.045 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]], 10);
    spinnerGeo.rotateX(Math.PI * 0.5);
    const spinnerKnob = makeMesh('steering_spinner_knob', spinnerGeo, matAccent);
    spinnerKnob.position.set(0.14 * S, 0.11 * S, 0.02 * S);
    spinnerGeo.dispose();
    steerHubGroup.add(spinnerKnob);
    chassisPivot.add(steerHubGroup);

    // Dashboard Console + 512px Telemetry Screen + 3 Hydraulic Control Levers + Pedals
    const dashBezel = makeMesh('dash_gauge_bezel', makeRoundedBox(0.42 * S, 0.16 * S, 0.14 * S, 0.02 * S, 2, 2.5), matDarkFrame);
    dashBezel.position.set(0, L.beltlineY + 0.12 * S, 0.58 * S);
    dashBezel.rotation.x = -0.35;
    chassisPivot.add(dashBezel);
    mountSurfaceDecal('dash_gauge_screen', dashBezel, matDashGauge, [0.34 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const leverBox = makeMesh('hydraulic_lever_console', makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.4), matDarkFrame);
    leverBox.position.set(-0.34 * S, L.beltlineY + 0.06 * S, 0.48 * S);
    chassisPivot.add(leverBox);
    const leverKnobGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (let i = 0; i < 3; i++) {
        const lx = (-0.27 - i * 0.065) * S;
        makeStrutBetween(`hyd_lever_stalk_${i}`, [lx, L.beltlineY + 0.11 * S, 0.48 * S], [lx, L.beltlineY + 0.30 * S, 0.42 * S], 0.009 * S, matChrome, { parent: chassisPivot });
        const knob = makeMesh(`hyd_lever_knob_${i}`, leverKnobGeo, i === 0 ? matAccent : matRubber);
        knob.position.set(lx, L.beltlineY + 0.305 * S, 0.42 * S);
        chassisPivot.add(knob);
    }
    leverKnobGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const pedal = makeMesh(`foot_pedal_${i}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.13 * S, 0.006 * S, 1, 2.4), matRubber);
        pedal.position.set((-0.18 + i * 0.16) * S, L.floorY + 0.075 * S, 0.46 * S);
        pedal.rotation.x = -0.38;
        chassisPivot.add(pedal);
    }

    // 3. 4-Post Heavy ROPS Overhead Guard Cage + Louvered Top Grid + Lights + Asymmetric Accessories
    const pHalfW = L.cageHalfW;
    const roofFrontZ = L.cageFrontZ - 0.18 * S;
    const roofRearZ = L.cageRearZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Front swept A-pillar
        makeStrutBetween(
            `rops_pillar_front_${tag}`,
            [sgn * (pHalfW + 0.04 * S), L.beltlineY - 0.06 * S, L.cageFrontZ + 0.18 * S],
            [sgn * pHalfW, L.roofY, roofFrontZ],
            [0.036 * S, 0.032 * S], matDarkFrame, { parent: chassisPivot }
        );
        // Rear C-pillar
        makeStrutBetween(
            `rops_pillar_rear_${tag}`,
            [sgn * (pHalfW + 0.02 * S), L.beltlineY - 0.04 * S, roofRearZ - 0.12 * S],
            [sgn * pHalfW, L.roofY, roofRearZ],
            [0.038 * S, 0.034 * S], matDarkFrame, { parent: chassisPivot }
        );
        // Longitudinal roof side rail
        makeStrutBetween(
            `rops_roof_rail_${tag}`,
            [sgn * pHalfW, L.roofY, roofFrontZ + 0.02 * S],
            [sgn * pHalfW, L.roofY, roofRearZ - 0.02 * S],
            0.034 * S, matDarkFrame, { parent: chassisPivot }
        );
        // Front A-pillar worklight pod + lens
        const wlPod = makeMesh(`worklight_pod_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.11 * S, 0.02 * S, 2, 2.4), matDarkFrame);
        wlPod.position.set(sgn * (pHalfW + 0.06 * S), L.roofY - 0.18 * S, roofFrontZ + 0.10 * S);
        const wlLens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matWorklight, false);
        wlLens.position.set(sgn * (pHalfW + 0.06 * S), L.roofY - 0.18 * S, roofFrontZ + 0.155 * S);
        chassisPivot.add(wlPod, wlLens);

        // Rear C-pillar brake/reverse light cluster
        const rlPod = makeMesh(`rear_light_pod_${tag}`, makeRoundedBox(0.085 * S, 0.18 * S, 0.08 * S, 0.015 * S, 2, 2.4), matDarkFrame);
        rlPod.position.set(sgn * (pHalfW + 0.055 * S), L.beltlineY + 0.42 * S, roofRearZ - 0.09 * S);
        const rlLens = makeMesh(`rear_light_lens_${tag}`, makeRoundedBox(0.058 * S, 0.14 * S, 0.020 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        rlLens.position.set(sgn * (pHalfW + 0.055 * S), L.beltlineY + 0.42 * S, roofRearZ - 0.132 * S);
        chassisPivot.add(rlPod, rlLens);
    }

    // Roof Front/Rear Crossbeams + 5 Longitudinal Overhead Falling-Object Guard Louvers
    const roofFrontBeam = makeMesh('rops_header_front', makeRoundedBox(pHalfW * 2 + 0.08 * S, 0.068 * S, 0.08 * S, 0.015 * S, 2, 2.5), matDarkFrame);
    roofFrontBeam.position.set(0, L.roofY, roofFrontZ);
    const roofRearBeam = makeMesh('rops_header_rear', makeRoundedBox(pHalfW * 2 + 0.08 * S, 0.068 * S, 0.08 * S, 0.015 * S, 2, 2.5), matDarkFrame);
    roofRearBeam.position.set(0, L.roofY, roofRearZ);
    const roofMidBeam = makeMesh('rops_header_mid', makeRoundedBox(pHalfW * 2 + 0.02 * S, 0.052 * S, 0.06 * S, 0.012 * S, 2, 2.5), matDarkFrame);
    roofMidBeam.position.set(0, L.roofY, (roofFrontZ + roofRearZ) * 0.5);
    chassisPivot.add(roofFrontBeam, roofRearBeam, roofMidBeam);

    const roofSpanZ = Math.abs(roofFrontZ - roofRearZ);
    for (let i = 0; i < 5; i++) {
        const lx = (-0.36 + i * 0.18) * S;
        const slat = makeMesh(`rops_roof_slat_${i}`, makeRoundedBox(0.028 * S, 0.054 * S, roofSpanZ, 0.006 * S, 1, 2.4), matDarkFrame);
        slat.position.set(lx, L.roofY + 0.004 * S, (roofFrontZ + roofRearZ) * 0.5);
        chassisPivot.add(slat);
    }

    // Roof Amber Strobe Warning Beacon (Mounted on Rear Header Bracket)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.045 * S], [0, 0.045 * S]], 12);
    const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matDarkFrame);
    beaconBase.position.set(0, L.roofY + 0.032 * S, roofRearZ + 0.02 * S);
    beaconBaseGeo.dispose();
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.054 * S, 0.085 * S], [0.038 * S, 0.125 * S], [0, 0.135 * S]], 14);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(0, L.roofY + 0.072 * S, roofRearZ + 0.02 * S);
    beaconDomeGeo.dispose();
    chassisPivot.add(beaconBase, beaconDome);

    // Asymmetric Hero Details: Left A-Pillar Blind-Spot Mirror & Entry Grab Handle + Right Rear Fire Extinguisher
    makeStrutBetween('entry_grab_handle_l', [pHalfW + 0.06 * S, L.beltlineY + 0.14 * S, L.cageFrontZ + 0.08 * S], [pHalfW + 0.04 * S, L.beltlineY + 0.56 * S, L.cageFrontZ - 0.02 * S], 0.014 * S, matAccent, { parent: chassisPivot });
    makeStrutBetween('mirror_arm_l', [pHalfW + 0.02 * S, L.roofY - 0.34 * S, roofFrontZ + 0.10 * S], [pHalfW + 0.16 * S, L.roofY - 0.32 * S, roofFrontZ + 0.14 * S], 0.010 * S, matDarkFrame, { parent: chassisPivot });
    const mirrorCase = makeMesh('side_mirror_case_l', makeRoundedBox(0.11 * S, 0.16 * S, 0.045 * S, 0.014 * S, 2, 2.4), matDarkFrame);
    mirrorCase.position.set(pHalfW + 0.17 * S, L.roofY - 0.32 * S, roofFrontZ + 0.14 * S);
    const mirrorGlass = makeMesh('side_mirror_glass_l', makeRoundedBox(0.09 * S, 0.135 * S, 0.012 * S, 0.006 * S, 1, 2.4), matMirrorGlass);
    mirrorGlass.position.set(pHalfW + 0.17 * S, L.roofY - 0.32 * S, roofFrontZ + 0.118 * S);
    chassisPivot.add(mirrorCase, mirrorGlass);

    const extGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.28 * S], [0.036 * S, 0.33 * S], [0.018 * S, 0.35 * S], [0, 0.35 * S]], 12);
    const fireExt = makeMesh('fire_extinguisher_r', extGeo, matFireRed);
    fireExt.position.set(-(pHalfW + 0.075 * S), L.beltlineY + 0.04 * S, roofRearZ - 0.02 * S);
    extGeo.dispose();
    const extBracket = makeMesh('fire_ext_bracket_r', makeRoundedBox(0.12 * S, 0.04 * S, 0.09 * S, 0.008 * S, 1, 2.4), matDarkFrame);
    extBracket.position.set(-(pHalfW + 0.04 * S), L.beltlineY + 0.18 * S, roofRearZ - 0.02 * S);
    chassisPivot.add(fireExt, extBracket);

    // 4. Structure Knob (`hasLpgTank`): Rear LPG Propane Tank + Cinch Straps + Exhaust vs Electric Charging Deck
    if (hasLpgTank) {
        const rTank = 0.155 * S;
        const tankLen = 0.72 * S;
        const tankGeo = makeLatheProfile([
            [0, -tankLen * 0.5],
            [rTank * 0.88, -tankLen * 0.46],
            [rTank, -tankLen * 0.36],
            [rTank, tankLen * 0.36],
            [rTank * 0.88, tankLen * 0.46],
            [0, tankLen * 0.5]
        ], 16);
        tankGeo.rotateZ(-Math.PI * 0.5);
        const lpgTank = markNamedPart(makeMesh('lpg_propane_tank', tankGeo, matTank));
        lpgTank.position.set(0, L.groundClearance + 0.88 * S, -L.bodyLen * 0.5 + 0.24 * S);
        tankGeo.dispose();
        chassisPivot.add(lpgTank);

        const strapGeo = new THREE.TorusGeometry(rTank + 0.008 * S, 0.012 * S, 6, 18);
        strapGeo.rotateY(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cradle = makeMesh(`lpg_cradle_${tag}`, makeRoundedBox(0.06 * S, 0.10 * S, 0.28 * S, 0.012 * S, 2, 2.4), matDarkFrame);
            cradle.position.set(sgn * 0.22 * S, L.groundClearance + 0.75 * S, -L.bodyLen * 0.5 + 0.24 * S);
            const strap = makeMesh(`lpg_strap_${tag}`, strapGeo, matDarkFrame);
            strap.position.set(sgn * 0.22 * S, L.groundClearance + 0.88 * S, -L.bodyLen * 0.5 + 0.24 * S);
            chassisPivot.add(cradle, strap);
        }
        strapGeo.dispose();

        const valveGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.065 * S], [0.044 * S, 0.072 * S], [0.044 * S, 0.092 * S], [0, 0.092 * S]], 10);
        valveGeo.rotateZ(-Math.PI * 0.5);
        const lpgValve = makeMesh('lpg_brass_valve', valveGeo, matBrass);
        lpgValve.position.set(tankLen * 0.5 - 0.01 * S, L.groundClearance + 0.88 * S, -L.bodyLen * 0.5 + 0.24 * S);
        valveGeo.dispose();
        chassisPivot.add(lpgValve);

        const hoseGeo = makeTaperedTube([
            [tankLen * 0.5 + 0.05 * S, L.groundClearance + 0.88 * S, -L.bodyLen * 0.5 + 0.24 * S],
            [tankLen * 0.5 + 0.10 * S, L.groundClearance + 0.78 * S, -L.bodyLen * 0.5 + 0.36 * S],
            [0.34 * S, L.groundClearance + 0.68 * S, -L.bodyLen * 0.5 + 0.48 * S]
        ], 0.014 * S, 12, 8);
        const lpgHose = makeMesh('lpg_fuel_hose', hoseGeo, matRubber);
        hoseGeo.dispose();
        chassisPivot.add(lpgHose);

        const exhaustGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.42 * S], [0.038 * S, 0.46 * S], [0, 0.46 * S]], 10);
        const exhaustStack = makeMesh('rear_exhaust_stack', exhaustGeo, matSteel);
        exhaustStack.position.set(-(pHalfW - 0.08 * S), L.groundClearance + 0.70 * S, -L.bodyLen * 0.5 + 0.08 * S);
        exhaustGeo.dispose();
        chassisPivot.add(exhaustStack);
    } else {
        const battCover = markNamedPart(makeMesh('electric_battery_deck', makeRecessedPanel(L.bodyW * 0.72, 0.08 * S, 0.42 * S, 0.04 * S, 0.035 * S, 0.01 * S, { upAxis: '+y' }), matDarkFrame));
        battCover.position.set(0, L.groundClearance + 0.74 * S, -L.bodyLen * 0.5 + 0.26 * S);
        const chargeBox = makeMesh('ev_charge_port_box', makeRoundedBox(0.18 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4), matAccent);
        chargeBox.position.set(0.38 * S, L.groundClearance + 0.79 * S, -L.bodyLen * 0.5 + 0.26 * S);
        chassisPivot.add(battCover, chargeBox);
    }

    // 5. Articulated Hydraulic Lift Mast (`mast_tilt_pivot`) + Twin Telescoping Tilt Pistons + Prismatic Forks (`fork_carriage_pivot`)
    const mastTiltPivot = markNamedPart(mountPivotAtLocal('mast_tilt_pivot', chassisPivot, [0, L.rFrontWheel + 0.04 * S, L.mastZ], {
        role: 'mast_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-6, 12] }
    }));

    // Outer C-Channel Mast Rails + Crossbars
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerRail = makeMesh(`mast_outer_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.mastH, 0.16 * S, 0.014 * S, 2, 2.5)), matDarkFrame);
        outerRail.position.set(sgn * L.mastRailHalfX, L.mastH * 0.5 - 0.14 * S, 0);
        const innerRail = makeMesh(`mast_inner_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.mastH * 0.92, 0.11 * S, 0.010 * S, 2, 2.5)), matSteel);
        innerRail.position.set(sgn * (L.mastRailHalfX - 0.055 * S), L.mastH * 0.46 - 0.08 * S + L.liftOffsetY * 0.38, 0.02 * S);
        mastTiltPivot.add(outerRail, innerRail);
    }
    const mastTopTie = makeMesh('mast_top_crossbar', makeRoundedBox(L.mastRailHalfX * 2 + 0.08 * S, 0.11 * S, 0.14 * S, 0.014 * S, 2, 2.4), matDarkFrame);
    mastTopTie.position.set(0, L.mastH - 0.18 * S, 0);
    const mastBotTie = makeMesh('mast_bot_crossbar', makeRoundedBox(L.mastRailHalfX * 2 + 0.08 * S, 0.13 * S, 0.16 * S, 0.014 * S, 2, 2.4), matDarkFrame);
    mastBotTie.position.set(0, -0.02 * S, 0);
    mastTiltPivot.add(mastTopTie, mastBotTie);

    // Center Hydraulic Lift Cylinder Barrel + Extending Chrome Ram + Sheave Pulley
    const liftCylH = L.mastH * 0.72;
    const liftCylGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, liftCylH], [0.062 * S, liftCylH], [0.062 * S, liftCylH + 0.04 * S], [0, liftCylH + 0.04 * S]], 14);
    const liftCyl = makeMesh('mast_lift_cylinder', liftCylGeo, matDarkFrame);
    liftCyl.position.set(0, -0.04 * S, -0.01 * S);
    liftCylGeo.dispose();

    const ramH = Math.max(0.28 * S, L.liftOffsetY * 0.75 + 0.24 * S);
    const ramGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, ramH], [0, ramH]], 12);
    const liftRam = makeMesh('mast_lift_ram', ramGeo, matChrome);
    liftRam.position.set(0, liftCylH - 0.06 * S, -0.01 * S);
    ramGeo.dispose();

    const sheaveGeo = makeLatheProfile([[0, -0.032 * S], [0.065 * S, -0.032 * S], [0.065 * S, 0.032 * S], [0, 0.032 * S]], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const chainSheave = makeMesh('mast_chain_sheave', sheaveGeo, matSteel);
    chainSheave.position.set(0, liftCylH + ramH - 0.04 * S, 0.02 * S);
    sheaveGeo.dispose();
    mastTiltPivot.add(liftCyl, liftRam, chainSheave);

    // Twin Coupled Telescoping Tilt Pistons (`look_at_pair`) bridging Chassis -> Mast
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `mast_tilt_piston_${tag}`,
            chassisPivot, [sgn * 0.34 * S, L.rFrontWheel + 0.16 * S, 0.52 * S],
            mastTiltPivot, [sgn * 0.31 * S, 0.18 * S, -0.07 * S],
            [0.032 * S, 0.020 * S],
            { cylinder: matDarkFrame, rod: matChrome },
            { maxStrokeRatio: 1.8 }
        );
    }

    // Prismatic Fork Carriage (`fork_carriage_pivot` + Zeroed Rest Pose Offset)
    const forkCarriagePivot = markNamedPart(mountPivotAtLocal('fork_carriage_pivot', mastTiltPivot, [0, 0, 0.12 * S], {
        role: 'fork_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.maxLiftTravel] }, defaultOpenRatio: forkLift
    }));
    const forkCarriageHost = makeOffsetGroup(forkCarriagePivot, 'fork_carriage_offset', { rot: [0, 0, 0], pos: [0, L.liftOffsetY, 0] });

    // ITA Carriage Plate + Load Backrest Guard Rack
    const carriagePlate = makeMesh('fork_carriage_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.42 * S, 0.065 * S, 0.012 * S, 2, 2.5)), matDarkFrame);
    carriagePlate.position.set(0, 0.04 * S, 0);
    const lbrTopBar = makeMesh('load_backrest_top', makeRoundedBox(0.98 * S, 0.045 * S, 0.045 * S, 0.008 * S, 1, 2.4), matDarkFrame);
    lbrTopBar.position.set(0, 0.68 * S, 0);
    forkCarriageHost.add(carriagePlate, lbrTopBar);

    for (let i = 0; i < 5; i++) {
        const bx = (-0.44 + i * 0.22) * S;
        const bar = makeMesh(`load_backrest_bar_${i}`, makeRoundedBox(0.032 * S, 0.48 * S, 0.032 * S, 0.006 * S, 1, 2.4), matDarkFrame);
        bar.position.set(bx, 0.44 * S, 0);
        forkCarriageHost.add(bar);
    }

    // Twin Sculpted Forged-Steel L-Shaped Forks (`axis: 'x'` maps 2D (u, v) -> 3D (-w, v, u), so u = +Z forward, v = +Y up)
    const forkProfile2D = [
        [0.0, L.forkBaseLocalY],
        [L.forkLen, L.forkBaseLocalY],
        [L.forkLen, L.forkBaseLocalY + L.forkThick * 0.45],
        [0.14 * S, L.forkBaseLocalY + L.forkThick],
        [0.075 * S, L.forkBaseLocalY + L.forkThick * 1.35],
        [0.065 * S, 0.24 * S],
        [0.0, 0.24 * S]
    ];
    const forkGeo = makeBeveledExtrude(forkProfile2D, L.forkW, 0.006 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.012 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkMesh = markNamedPart(makeMesh(`fork_tine_${tag}`, forkGeo, matSteel));
        forkMesh.position.set(sgn * L.forkSpreadX, 0, 0.03 * S);
        const forkTip = makeMesh(`fork_tip_stripe_${tag}`, makeRoundedBox(L.forkW * 1.03, L.forkThick * 0.56, 0.14 * S, 0.004 * S, 1, 2.4), matAccent);
        forkTip.position.set(sgn * L.forkSpreadX, L.forkBaseLocalY + L.forkThick * 0.26, L.forkLen - 0.045 * S);
        forkCarriageHost.add(forkMesh, forkTip);
    }
    forkGeo.dispose();

    // 6. Front Drive Wheels (Large) + Rear Steer Wheels (Compact) + Axle Struts
    makeStrutBetween('axle_shaft_f', [-L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], [L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], 0.055 * S, matDarkFrame, { parent: chassisPivot });
    makeStrutBetween('axle_shaft_r', [-L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], 0.044 * S, matDarkFrame, { parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wFrontPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_f${side}`, wFrontPivot, {
            scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

        const steerRearPivot = mountPivotAtLocal(`steer_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-52, 52] }
        });
        const wRearPivot = mountPivotAtLocal(`wheel_r${side}_pivot`, steerRearPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_r${side}`, wRearPivot, {
            scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY + 0.02 * S, -0.20 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', forkCarriageHost, [0, L.forkBaseLocalY + L.forkThick + 0.005 * S, L.forkLen * 0.54], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('claw_tip', forkCarriageHost, [0, L.forkBaseLocalY + L.forkThick, L.forkLen + 0.03 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_forklift_chassis', type: 'box', parentNode: chassisPivot,
        center: [0, L.roofY * 0.5 + 0.06 * S, -0.02 * S],
        halfExtents: [L.bodyW * 0.52, L.roofY * 0.5, L.bodyLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_forklift_mast', type: 'box', parentNode: mastTiltPivot,
        center: [0, L.mastH * 0.46, 0.02 * S],
        halfExtents: [L.mastRailHalfX + 0.07 * S, L.mastH * 0.5, 0.14 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_forklift_forks', type: 'box', parentNode: forkCarriageHost,
        center: [0, L.forkBaseLocalY + L.forkThick * 0.5, L.forkLen * 0.52],
        halfExtents: [L.forkSpreadX + L.forkW * 0.55, L.forkThick * 0.8, L.forkLen * 0.52],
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
            wheelRadius: Number(L.rFrontWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}