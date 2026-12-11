// Asset: hydraulic_pallet_jack | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial 2500kg Hydraulic Pallet Jack with Articulated Steer Yoke, Lifting Forks & Pump Tiller
// Rig: wheeled_vehicle (chassis_pivot -> steer_pivot -> wheel_rl/rr_pivot & tiller_pivot; forks_lift_pivot; wheel_fl/fr_pivot)

export const meta = {
    id: 'hydraulic_pallet_jack',
    name: 'Hydraulic Pallet Jack',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hydraulic_lift', 'warehouse_cargo'],
    sceneTags: ['pallet_jack', 'hydraulic', 'warehouse', 'industrial', 'construction', 'material_handling'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'industrial_red', 'steel_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.10 },
        hasBackrestGuard: { type: 'boolean', group: 'structure', default: true },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Yellow Standard',
            values: { colorway: 'safety_yellow', accentColor: '', forkLength: 1.15, hasBackrestGuard: true, liftAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Red Low-Profile',
            values: { colorway: 'industrial_red', accentColor: '', forkLength: 0.95, hasBackrestGuard: false, liftAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Long-Fork Heavy Raised',
            values: { colorway: 'safety_yellow', accentColor: '', forkLength: 1.35, hasBackrestGuard: true, liftAmount: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Steel Blue',
            values: { colorway: 'steel_blue', accentColor: '#00E5FF', forkLength: 1.15, hasBackrestGuard: true, liftAmount: 0.25, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Mast Extended',
            values: { colorway: 'industrial_red', accentColor: '#FF9E2C', forkLength: 1.25, hasBackrestGuard: false, liftAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_euro_pallet', 'electric_forklift_truck', 'warehouse_pallet_rack', 'industrial_scissor_lift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'industrial_red', 'steel_blue'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkLength = clamp(options.forkLength, 0.95, 1.35, 1.15);
    const hasBackrestGuard = options.hasBackrestGuard !== undefined ? Boolean(options.hasBackrestGuard) : true;
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, forkLength, hasBackrestGuard, liftAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_yellow: { paint: '#E8A81E', trim: '#282E36', wheel: '#D85A2A', lever: '#C93B4B', glow: '#FF9E2C' },
        industrial_red: { paint: '#C93B4B', trim: '#252A32', wheel: '#E09F24', lever: '#282E36', glow: '#FF9E2C' },
        steel_blue: { paint: '#2F6FD6', trim: '#232933', wheel: '#D85A2A', lever: '#E8A81E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const forkRearZ = -0.32 * S;
    const forkFrontZ = forkRearZ + forkLength * S;
    const L = strictLayout({
        S,
        forkRearZ,
        forkFrontZ,
        forkLen: forkLength * S,
        forkOuterHalfW: 0.342 * S,
        forkTineW: 0.16 * S,
        forkCenterX: 0.262 * S,
        forkBotY: 0.032 * S,
        forkTopY: 0.088 * S,
        liftStroke: 0.115 * S,
        liftY: liftAmount * 0.115 * S,
        rearAxleZ: -0.50 * S,
        frontAxleZ: forkFrontZ - 0.18 * S,
        rSteerWheel: 0.095 * S,
        steerTireW: 0.052 * S,
        steerTrackX: 0.072 * S,
        rLoadRoller: 0.042 * S,
        loadRollerW: 0.074 * S,
        rEntryRoller: 0.022 * S,
        pumpBaseY: 0.215 * S,
        pumpTopY: 0.335 * S,
        cylTopY: 0.625 * S,
        ramCapY: 0.685 * S,
        rCyl: 0.056 * S,
        rRam: 0.032 * S,
        tillerPivotY: 0.325 * S,
        tillerPivotZ: -0.065 * S,
        tillerLen: 0.84 * S,
        rShaft: 0.022 * S,
        rGrip: 0.018 * S
    });

    const matPaint = makeMat('mat_pj_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.30, metalness: 0.16, hdrClearcoat: 0.45, weathering: 'subtle'
    });
    const matCastIron = makeMat('mat_pj_iron', 'metal_hardware', {
        color: pal.trim, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matChrome = makeMat('mat_pj_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_pj_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPolyWheel = makeMat('mat_pj_poly_wheel', 'secondary_trim', {
        color: pal.wheel, roughness: 0.62, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_pj_wheel_hub', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matLever = makeMat('mat_pj_lever', 'cloth_accent', {
        color: pal.lever, roughness: 0.42, metalness: 0.12
    });
    const matBrass = makeMat('mat_pj_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_pj_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pj_paint) matByName.mat_pj_paint.color.set(p.paint);
        if (matByName.mat_pj_iron) matByName.mat_pj_iron.color.set(p.trim);
        if (matByName.mat_pj_poly_wheel) matByName.mat_pj_poly_wheel.color.set(p.wheel);
        if (matByName.mat_pj_lever) matByName.mat_pj_lever.color.set(p.lever);
        if (matByName.mat_pj_beacon) {
            matByName.mat_pj_beacon.color.set(gx);
            setDayEmissive(matByName.mat_pj_beacon, gx, 0.28);
            setNightEmissive(matByName.mat_pj_beacon, gx, 1.55);
        }
    });

    // 1. Primary Chassis Root
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 2. Stationary Hydraulic Pump Manifold & Undercarriage Push-Rods
    const pumpManifold = markNamedPart(makeMesh(
        'pump_base_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.135 * S, 0.22 * S, 0.018 * S, 2, 2.5)),
        matCastIron
    ));
    pumpManifold.position.set(0, (L.pumpBaseY + L.pumpTopY) * 0.5, L.rearAxleZ);
    chassisPivot.add(pumpManifold);

    const thrustCollarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.056 * S, 0.026 * S],
        [0.056 * S, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const thrustCollar = makeMesh('steer_thrust_collar', thrustCollarGeo, matBrass);
    thrustCollar.position.set(0, L.pumpBaseY - 0.042 * S, L.rearAxleZ);
    chassisPivot.add(thrustCollar);
    thrustCollarGeo.dispose();

    const outerCylGeo = makeLatheProfile([
        [0, 0], [L.rCyl * 1.18, 0], [L.rCyl * 1.18, 0.028 * S], [L.rCyl, 0.036 * S],
        [L.rCyl, L.cylTopY - L.pumpTopY + 0.02 * S], [L.rCyl * 1.12, L.cylTopY - L.pumpTopY + 0.02 * S],
        [L.rCyl * 1.12, L.cylTopY - L.pumpTopY + 0.046 * S], [0, L.cylTopY - L.pumpTopY + 0.046 * S]
    ], 16);
    const hydOuterCyl = markNamedPart(makeMesh('hyd_outer_cylinder', outerCylGeo, matCastIron));
    hydOuterCyl.position.set(0, L.pumpTopY - 0.02 * S, L.rearAxleZ);
    chassisPivot.add(hydOuterCyl);
    outerCylGeo.dispose();

    const cylCollarGeo = makeLatheProfile([
        [0, 0], [L.rRam + 0.018 * S, 0], [L.rRam + 0.018 * S, 0.022 * S], [L.rRam + 0.01 * S, 0.03 * S], [0, 0.03 * S]
    ], 14);
    const cylCollar = makeMesh('hyd_cylinder_collar', cylCollarGeo, matBrass);
    cylCollar.position.set(0, L.cylTopY + 0.022 * S, L.rearAxleZ);
    chassisPivot.add(cylCollar);
    cylCollarGeo.dispose();

    // Macro Asymmetry: Side Hydraulic Oil Reservoir (+X) & Foot Release Pedal (-X)
    const oilResGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.016 * S], [0.048 * S, 0.19 * S],
        [0.040 * S, 0.21 * S], [0, 0.21 * S]
    ], 14);
    const oilReservoir = markNamedPart(makeMesh('hyd_oil_reservoir', oilResGeo, matCastIron));
    oilReservoir.position.set(0.095 * S, L.pumpTopY - 0.015 * S, L.rearAxleZ + 0.01 * S);
    chassisPivot.add(oilReservoir);
    oilResGeo.dispose();

    const oilCapGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const oilCap = makeMesh('hyd_reservoir_cap', oilCapGeo, matBrass);
    oilCap.position.set(0.095 * S, L.pumpTopY + 0.19 * S, L.rearAxleZ + 0.01 * S);
    chassisPivot.add(oilCap);
    oilCapGeo.dispose();

    const footPedalArm = makeStrutBetween(
        'foot_pedal_arm',
        [-0.09 * S, L.pumpBaseY + 0.04 * S, L.rearAxleZ],
        [-0.185 * S, L.pumpBaseY + 0.03 * S, L.rearAxleZ - 0.075 * S],
        0.012 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot }
    );
    const footPedal = markNamedPart(makeMesh(
        'foot_release_pedal',
        makeRoundedBox(0.068 * S, 0.022 * S, 0.092 * S, 0.006 * S, 1, 2.5),
        matRubber
    ));
    footPedal.position.set(-0.195 * S, L.pumpBaseY + 0.032 * S, L.rearAxleZ - 0.092 * S);
    chassisPivot.add(footPedal);

    // Secondary Pump Plunger & Return Spring (aft of main cylinder)
    const plungerGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.14 * S], [0.030 * S, 0.145 * S], [0.030 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const pumpPlunger = makeMesh('pump_plunger_sleeve', plungerGeo, matChrome);
    pumpPlunger.position.set(0, L.pumpTopY - 0.01 * S, L.rearAxleZ - 0.072 * S);
    chassisPivot.add(pumpPlunger);
    plungerGeo.dispose();

    const springPts = [];
    for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const ang = t * Math.PI * 2 * 4.5;
        springPts.push([
            Math.cos(ang) * 0.030 * S,
            L.pumpTopY + 0.01 * S + t * 0.125 * S,
            L.rearAxleZ - 0.072 * S + Math.sin(ang) * 0.030 * S
        ]);
    }
    const pumpSpring = makeMesh('pump_return_spring', makeTaperedTube(springPts, 0.0065 * S, 24, 6, { capEnds: true }), matCastIron);
    chassisPivot.add(pumpSpring);

    // Lower Transverse Bridge & Push-Rods to Front Load Rollers
    const rearBridge = makeMesh(
        'undercarriage_rear_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.forkCenterX * 2 + 0.09 * S, 0.055 * S, 0.075 * S, 0.010 * S, 1, 2.5)),
        matCastIron
    );
    rearBridge.position.set(0, L.pumpBaseY + 0.02 * S, L.forkRearZ - 0.03 * S);
    chassisPivot.add(rearBridge);

    makeStrutBetween('pump_to_bridge_l', [-0.07 * S, L.pumpBaseY + 0.04 * S, L.rearAxleZ + 0.04 * S], [-0.14 * S, L.pumpBaseY + 0.02 * S, L.forkRearZ - 0.03 * S], 0.022 * S, matCastIron, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('pump_to_bridge_r', [0.07 * S, L.pumpBaseY + 0.04 * S, L.rearAxleZ + 0.04 * S], [0.14 * S, L.pumpBaseY + 0.02 * S, L.forkRearZ - 0.03 * S], 0.022 * S, matCastIron, { embed: 0.02 * S, parent: chassisPivot });

    // Front Load Rollers (wheel_fl_pivot / wheel_fr_pivot)
    const loadRollerTireGeo = makeLatheProfile([
        [0, -L.loadRollerW * 0.5], [L.rLoadRoller * 0.85, -L.loadRollerW * 0.5],
        [L.rLoadRoller, -L.loadRollerW * 0.42], [L.rLoadRoller, L.loadRollerW * 0.42],
        [L.rLoadRoller * 0.85, L.loadRollerW * 0.5], [0, L.loadRollerW * 0.5]
    ], 16);
    loadRollerTireGeo.rotateZ(Math.PI * 0.5);

    const loadRollerHubGeo = makeLatheProfile([
        [0, -L.loadRollerW * 0.54], [L.rLoadRoller * 0.48, -L.loadRollerW * 0.54],
        [L.rLoadRoller * 0.48, L.loadRollerW * 0.54], [0, L.loadRollerW * 0.54]
    ], 12);
    loadRollerHubGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fx = sgn * L.forkCenterX;

        makeStrutBetween(`pushrod_${side}`, [fx, L.forkBotY + 0.012 * S, L.forkRearZ - 0.02 * S], [fx, L.rLoadRoller + 0.012 * S, L.frontAxleZ - 0.04 * S], 0.014 * S, matCastIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`lift_drop_strut_${side}`, [fx, L.pumpBaseY + 0.02 * S, L.forkRearZ - 0.03 * S], [fx, L.forkBotY + 0.012 * S, L.forkRearZ - 0.02 * S], 0.018 * S, matCastIron, { embed: 0.018 * S, parent: chassisPivot });

        const bogie = makeMesh(`bogie_bracket_${side}`, makeRoundedBox(L.loadRollerW + 0.044 * S, 0.036 * S, 0.115 * S, 0.008 * S, 1, 2.5), matCastIron);
        bogie.position.set(fx, L.rLoadRoller + 0.024 * S, L.frontAxleZ);
        chassisPivot.add(bogie);

        makeStrutBetween(`roller_axle_${side}`, [fx - L.loadRollerW * 0.65, L.rLoadRoller, L.frontAxleZ], [fx + L.loadRollerW * 0.65, L.rLoadRoller, L.frontAxleZ], 0.011 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [fx, L.rLoadRoller, L.frontAxleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(
            makeMesh(`wheel_f${side}_roller`, loadRollerTireGeo, matPolyWheel),
            makeMesh(`wheel_f${side}_hub`, loadRollerHubGeo, matWheelHub)
        );
    }
    loadRollerTireGeo.dispose();
    loadRollerHubGeo.dispose();

    // 3. Rear Steer Yoke, Twin Steer Wheels & Articulated Pump Tiller
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_pivot', chassisPivot, [0, 0, L.rearAxleZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
    }));

    const yokeHub = makeMesh('steer_yoke_hub', makeRoundedBox(0.11 * S, 0.068 * S, 0.11 * S, 0.014 * S, 1, 2.5), matCastIron);
    yokeHub.position.set(0, L.rSteerWheel + 0.065 * S, 0);
    steerPivot.add(yokeHub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeMesh(`steer_yoke_arm_${tag}`, makeRoundedBox(0.024 * S, 0.092 * S, 0.062 * S, 0.006 * S, 1, 2.5), matCastIron);
        arm.position.set(sgn * 0.032 * S, L.rSteerWheel + 0.032 * S, 0);
        steerPivot.add(arm);
    }
    makeStrutBetween('steer_axle_shaft', [-L.steerTrackX - L.steerTireW * 0.52, L.rSteerWheel, 0], [L.steerTrackX + L.steerTireW * 0.52, L.rSteerWheel, 0], 0.016 * S, matChrome, { embed: 0.008 * S, parent: steerPivot });

    const steerTireGeo = makeLatheProfile([
        [0, -L.steerTireW * 0.5], [L.rSteerWheel * 0.88, -L.steerTireW * 0.5],
        [L.rSteerWheel, -L.steerTireW * 0.36], [L.rSteerWheel, L.steerTireW * 0.36],
        [L.rSteerWheel * 0.88, L.steerTireW * 0.5], [0, L.steerTireW * 0.5]
    ], 18);
    steerTireGeo.rotateZ(Math.PI * 0.5);

    const steerHubGeo = makeLatheProfile([
        [0, -L.steerTireW * 0.54], [L.rSteerWheel * 0.56, -L.steerTireW * 0.54],
        [L.rSteerWheel * 0.56, L.steerTireW * 0.54], [0, L.steerTireW * 0.54]
    ], 14);
    steerHubGeo.rotateZ(Math.PI * 0.5);

    const steerCapGeo = makeLatheProfile([
        [0, -L.steerTireW * 0.60], [L.rSteerWheel * 0.26, -L.steerTireW * 0.60],
        [L.rSteerWheel * 0.26, L.steerTireW * 0.60], [0, L.steerTireW * 0.60]
    ], 10);
    steerCapGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, steerPivot, [sgn * L.steerTrackX, L.rSteerWheel, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(
            makeMesh(`wheel_r${side}_tire`, steerTireGeo, matPolyWheel),
            makeMesh(`wheel_r${side}_hub`, steerHubGeo, matWheelHub),
            makeMesh(`wheel_r${side}_cap`, steerCapGeo, matChrome)
        );
    }
    steerTireGeo.dispose();
    steerHubGeo.dispose();
    steerCapGeo.dispose();

    // Articulated Pump Tiller / Drawbar Handle (mounted on steerPivot)
    const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', steerPivot, [0, L.tillerPivotY, L.tillerPivotZ], {
        role: 'pump_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
    }));
    const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_offset', { rot: [-0.28, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ear = makeMesh(`tiller_clevis_${tag}`, makeRoundedBox(0.022 * S, 0.088 * S, 0.068 * S, 0.006 * S, 1, 2.5), matCastIron);
        ear.position.set(sgn * 0.044 * S, 0.022 * S, 0);
        tillerOffset.add(ear);
    }
    makeStrutBetween('tiller_hinge_pin', [-0.068 * S, 0, 0], [0.068 * S, 0, 0], 0.013 * S, matChrome, { embed: 0.005 * S, parent: tillerOffset });

    const tillerBaseBlock = makeMesh('tiller_socket_block', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.085 * S, 0.072 * S, 0.012 * S, 2, 2.5)), matPaint);
    tillerBaseBlock.position.set(0, 0.085 * S, 0);
    tillerOffset.add(tillerBaseBlock);

    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.25, 0], [L.rShaft * 1.25, 0.04 * S],
        [L.rShaft * 1.08, 0.14 * S], [L.rShaft * 0.90, L.tillerLen - 0.12 * S],
        [L.rShaft * 1.15, L.tillerLen - 0.09 * S], [L.rShaft * 1.15, L.tillerLen - 0.04 * S], [0, L.tillerLen - 0.04 * S]
    ], 14);
    const tillerShaft = markNamedPart(makeMesh('tiller_shaft', shaftGeo, matPaint));
    tillerShaft.position.set(0, 0.11 * S, 0);
    tillerOffset.add(tillerShaft);
    shaftGeo.dispose();

    // Ergonomic D-Loop Handle & Control Trigger
    const handleBaseY = 0.11 * S + L.tillerLen - 0.055 * S;
    const handleBase = makeMesh('tiller_handle_base', makeRoundedBox(0.11 * S, 0.048 * S, 0.052 * S, 0.010 * S, 1, 2.5), matCastIron);
    handleBase.position.set(0, handleBaseY, 0);
    tillerOffset.add(handleBase);

    const loopPts = [
        [-0.042 * S, handleBaseY, 0],
        [-0.125 * S, handleBaseY + 0.032 * S, 0],
        [-0.148 * S, handleBaseY + 0.115 * S, 0],
        [-0.112 * S, handleBaseY + 0.168 * S, 0],
        [0, handleBaseY + 0.175 * S, 0],
        [0.112 * S, handleBaseY + 0.168 * S, 0],
        [0.148 * S, handleBaseY + 0.115 * S, 0],
        [0.125 * S, handleBaseY + 0.032 * S, 0],
        [0.042 * S, handleBaseY, 0]
    ];
    const tillerLoop = markNamedPart(makeMesh('tiller_loop_handle', makeTaperedTube(loopPts, L.rGrip, 24, 10, { capEnds: true }), matRubber));
    tillerOffset.add(tillerLoop);

    const triggerLever = markNamedPart(makeMesh('tiller_release_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.030 * S, 0.006 * S, 1, 2.5)), matLever));
    triggerLever.position.set(0, handleBaseY + 0.122 * S, 0);
    tillerOffset.add(triggerLever);

    makeStrutBetween('tiller_trigger_stem', [0, handleBaseY + 0.015 * S, 0], [0, handleBaseY + 0.118 * S, 0], 0.008 * S, matChrome, { embed: 0.01 * S, parent: tillerOffset });
    makeStrutBetween('tiller_control_rod', [0, 0.12 * S, -0.028 * S], [0, handleBaseY, -0.024 * S], 0.0055 * S, matChrome, { embed: 0.01 * S, parent: tillerOffset });

    // 4. Lifting Fork Carriage (prismatic_slide Y)
    const forksLiftPivot = markNamedPart(mountPivotAtLocal('forks_lift_pivot', chassisPivot, [0, 0, 0], {
        role: 'hydraulic_forks', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftAmount
    }));
    const forksLiftOffset = makeOffsetGroup(forksLiftPivot, 'forks_lift_offset', { pos: [0, L.liftY, 0] });

    // Telescoping Chrome Hydraulic Ram (always stays deep inside outer cylinder even at liftAmount = 1.0)
    const ramGeo = makeLatheProfile([
        [0, 0], [L.rRam, 0], [L.rRam, L.ramCapY - 0.36 * S], [0, L.ramCapY - 0.36 * S]
    ], 14);
    const hydChromeRam = markNamedPart(makeMesh('hyd_chrome_ram', ramGeo, matChrome));
    hydChromeRam.position.set(0, 0.36 * S, L.rearAxleZ);
    forksLiftOffset.add(hydChromeRam);
    ramGeo.dispose();

    const ramCapGeo = makeLatheProfile([
        [0, 0], [L.rRam * 1.48, 0], [L.rRam * 1.48, 0.036 * S], [L.rRam * 1.15, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const ramCap = makeMesh('hyd_ram_cap', ramCapGeo, matCastIron);
    ramCap.position.set(0, L.ramCapY - 0.012 * S, L.rearAxleZ);
    forksLiftOffset.add(ramCap);
    ramCapGeo.dispose();

    // Curved Steel Spine Linking Ram Cap to Fork Shoulder Bulkhead
    const ramSpine = makeMesh(
        'hyd_ram_crosshead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.22 * S, 0.014 * S, 2, 2.5)),
        matPaint
    );
    ramSpine.position.set(0, L.ramCapY - 0.042 * S, (L.rearAxleZ + L.forkRearZ) * 0.5);
    forksLiftOffset.add(ramSpine);

    // Transverse Fork Shoulder Bulkhead
    const shoulderH = 0.42 * S;
    const shoulderY = L.forkTopY + shoulderH * 0.5 - 0.025 * S;
    const shoulderHead = markNamedPart(makeMesh(
        'fork_shoulder_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.forkOuterHalfW * 2, shoulderH, 0.088 * S, 0.016 * S, 2, 2.5)),
        matPaint
    ));
    shoulderHead.position.set(0, shoulderY, L.forkRearZ - 0.012 * S);
    forksLiftOffset.add(shoulderHead);

    // Shoulder Side Reinforcing Gussets
    const gussetPts = [
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.035 * S], [0.032 * S, 0.24 * S], [0, 0.24 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gusset = makeMesh(`fork_shoulder_gusset_${tag}`, gussetGeo, matPaint);
        gusset.position.set(sgn * (L.forkOuterHalfW - 0.024 * S), L.forkTopY - 0.008 * S, L.forkRearZ + 0.02 * S);
        forksLiftOffset.add(gusset);
    }
    gussetGeo.dispose();

    // Sculpted Tapered Steel Fork Tines (axis: 'x' maps 2D (u, v) -> 3D (z, y))
    const forkProfile = [
        [L.forkRearZ - 0.02 * S, L.forkBotY],
        [L.forkFrontZ - 0.085 * S, L.forkBotY],
        [L.forkFrontZ, L.forkBotY + 0.016 * S],
        [L.forkFrontZ, L.forkTopY - 0.018 * S],
        [L.forkFrontZ - 0.11 * S, L.forkTopY],
        [L.forkRearZ - 0.02 * S, L.forkTopY]
    ];
    const forkTineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkProfile, L.forkTineW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }));

    const entryRollerGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rEntryRoller, -0.024 * S], [L.rEntryRoller, 0.024 * S], [0, 0.024 * S]
    ], 10);
    entryRollerGeo.rotateZ(Math.PI * 0.5);

    const matHazardDecal = makeCanvasDecal('mat_pj_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h, 0);
            ctx2d.lineTo(x + h, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = 'rgba(20,24,30,0.92)';
        ctx2d.fillRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('2500 KG', w * 0.5, h * 0.52, w * 0.28);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fx = sgn * L.forkCenterX;

        const forkMesh = markNamedPart(makeMesh(`fork_tine_${side}`, forkTineGeo, matPaint));
        forkMesh.position.set(fx, 0, 0);
        forksLiftOffset.add(forkMesh);

        // Non-slip rubber tread strip on top of each fork
        const gripStrip = makeMesh(
            `fork_grip_strip_${side}`,
            makeRoundedBox(L.forkTineW * 0.58, 0.008 * S, L.forkLen * 0.68, 0.002 * S, 1, 2.5),
            matRubber
        );
        gripStrip.position.set(fx, L.forkTopY + 0.003 * S, L.forkRearZ + L.forkLen * 0.48);
        forksLiftOffset.add(gripStrip);

        // Nylon entry roller at tapered fork tip
        const entryRoller = makeMesh(`entry_roller_${side}`, entryRollerGeo, matRubber);
        entryRoller.position.set(fx, L.forkBotY + 0.006 * S, L.forkFrontZ - 0.052 * S);
        forksLiftOffset.add(entryRoller);

        // Side hazard chevron decal on outer fork face
        mountSurfaceDecal(`fork_hazard_decal_${side}`, forkMesh, matHazardDecal, [0.44 * S, 0.036 * S], {
            face: sgn > 0 ? '+x' : '-x',
            offsetUV: [0, 0],
            surfaceOffset: 0.0045 * S,
            parent: forksLiftOffset
        });
    }
    forkTineGeo.dispose();
    entryRollerGeo.dispose();

    // Rear Operator Spec Plate Decal on Back of Shoulder Bulkhead (-Z)
    const matSpecPlate = makeCanvasDecal('mat_pj_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1F28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A81E';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8A81E';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYD-2500 PRO', w * 0.5, 76, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('MAX LOAD 2500 KG / 5500 LB', w * 0.5, 146, w - 48);
        ctx2d.fillStyle = '#9BA6B5';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('LIFT 85-200MM · HYDRAULIC', w * 0.5, 204, w - 48);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('shoulder_spec_plate', shoulderHead, matSpecPlate, [0.24 * S, 0.12 * S], {
        face: '-z', offsetUV: [0.18 * S, 0.06 * S], surfaceOffset: 0.0045 * S, parent: forksLiftOffset
    });

    // Circular Hydraulic Pressure Gauge on Left Shoulder (+X, -Z facing operator)
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.028 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]
    ], 16);
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('mast_gauge_housing', gaugeHousingGeo, matCastIron);
    gaugeHousing.position.set(-0.22 * S, shoulderY + 0.10 * S, L.forkRearZ - 0.048 * S);
    forksLiftOffset.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeFace = makeCanvasDecal('mat_pj_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E63946';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('mast_gauge_face', gaugeHousing, matGaugeFace, [0.072 * S, 0.072 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: forksLiftOffset
    });

    // Mast Safety LED Beacon (Top-Right Shoulder, Macro Asymmetry + Night Accent)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.028 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const beaconBase = makeMesh('mast_beacon_base', beaconBaseGeo, matCastIron);
    beaconBase.position.set(0.24 * S, shoulderY + shoulderH * 0.5 - 0.006 * S, L.forkRearZ - 0.012 * S);
    forksLiftOffset.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.032 * S], [0.018 * S, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const safetyBeacon = markNamedPart(makeMesh('mast_safety_beacon', beaconDomeGeo, matBeacon, false));
    safetyBeacon.position.set(0.24 * S, shoulderY + shoulderH * 0.5 + 0.020 * S, L.forkRearZ - 0.012 * S);
    forksLiftOffset.add(safetyBeacon);
    beaconDomeGeo.dispose();

    // Optional Structure Knob: Tubular Steel Load Backrest Guard
    if (hasBackrestGuard) {
        const guardBaseY = shoulderY + shoulderH * 0.5 - 0.015 * S;
        const guardTopY = guardBaseY + 0.44 * S;
        const guardZ = L.forkRearZ + 0.008 * S;
        const guardHalfW = L.forkOuterHalfW - 0.025 * S;

        const archPts = [
            [-guardHalfW, guardBaseY, guardZ],
            [-guardHalfW, guardTopY - 0.06 * S, guardZ],
            [-guardHalfW + 0.05 * S, guardTopY, guardZ],
            [guardHalfW - 0.05 * S, guardTopY, guardZ],
            [guardHalfW, guardTopY - 0.06 * S, guardZ],
            [guardHalfW, guardBaseY, guardZ]
        ];
        const guardFrame = markNamedPart(makeMesh(
            'backrest_guard_frame',
            makeTaperedTube(archPts, 0.016 * S, 22, 8, { capEnds: true }),
            matCastIron
        ));
        forksLiftOffset.add(guardFrame);

        for (let i = 0; i < 2; i++) {
            const slatY = guardBaseY + (0.14 + i * 0.14) * S;
            const slat = makeMesh(
                `backrest_slat_${i + 1}`,
                makeRoundedBox(guardHalfW * 2 - 0.01 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.5),
                matCastIron
            );
            slat.position.set(0, slatY, guardZ);
            forksLiftOffset.add(slat);
        }

        for (const sgn of [-1, 1]) {
            const bar = makeMesh(
                `backrest_rib_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.018 * S, 0.41 * S, 0.016 * S, 0.004 * S, 1, 2.5),
                matCastIron
            );
            bar.position.set(sgn * 0.125 * S, (guardBaseY + guardTopY) * 0.5, guardZ);
            forksLiftOffset.add(bar);
        }

        const placard = makeMesh(
            'backrest_center_placard',
            makeRecessedPanel(0.20 * S, 0.12 * S, 0.026 * S, 0.014 * S, 0.008 * S, 0.004 * S),
            matPaint
        );
        placard.position.set(0, guardBaseY + 0.21 * S, guardZ);
        forksLiftOffset.add(placard);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, 0, L.rearAxleZ - 0.56 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', forksLiftOffset, [0, L.forkTopY + 0.008 * S, (L.forkRearZ + L.forkFrontZ) * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_pallet_jack_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(forksLiftOffset, { name: 'col_pallet_jack_forks', type: 'box', parentNode: forksLiftOffset, layer: 'vehicle' });
    addAutoCollider(tillerOffset, { name: 'col_pallet_jack_tiller', type: 'box', parentNode: tillerOffset, layer: 'vehicle' });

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
            wheelRadius: Number(L.rSteerWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}