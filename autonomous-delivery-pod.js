// Asset: autonomous_delivery_pod | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Features: 4x4/6x6 wheel-well chassis, openable clamshell cargo bay w/ telescoping gas struts, spinning LiDAR turret, 512px decals

export const meta = {
    id: 'autonomous_delivery_pod',
    name: 'Autonomous Delivery Pod',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['autonomous_vehicle', 'openable_cargo_bay', 'urban_delivery'],
    sceneTags: ['vehicle', 'autonomous', 'delivery', 'pod', 'robot', 'logistics', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_white', options: ['civic_white', 'express_amber', 'eco_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.80, max: 2.40, step: 0.15 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civic 6x6 Courier', values: { colorway: 'civic_white', accentColor: '', chassisLength: 2.10, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4x4 Mini', values: { colorway: 'eco_mint', accentColor: '', chassisLength: 1.80, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand 6x6 Unloading', values: { colorway: 'civic_white', accentColor: '', chassisLength: 2.40, axleCount: '6x6', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift 4x4', values: { colorway: 'civic_white', accentColor: '#00E5FF', chassisLength: 2.10, axleCount: '4x4', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Express Amber Open', values: { colorway: 'express_amber', accentColor: '#FF9E2C', chassisLength: 1.95, axleCount: '6x6', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['delivery_charging_dock', 'parcel_locker_kiosk', 'urban_crosswalk_road', 'courier_drone_carrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_white', 'express_amber', 'eco_mint'], 'civic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 1.80, 2.40, 2.10);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_white: { body: '#EEF5FB', accentShell: '#2F6FD6', trim: '#282E38', rim: '#C2CDD8', caliper: '#00B4D8', light: '#00E5FF', parcel: '#C89B6E' },
        express_amber: { body: '#F4A236', accentShell: '#262C36', trim: '#232730', rim: '#D4A24C', caliper: '#E63946', light: '#FF9E2C', parcel: '#B88758' },
        eco_mint: { body: '#DFF5EA', accentShell: '#2E8B63', trim: '#27302E', rim: '#B8C6CC', caliper: '#56A846', light: '#00E5A0', parcel: '#C69D72' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_white;
    const lightHex = resolveHex(accentColor, pal.light);
    const is6x6 = axleCount === '6x6';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.18 * S,
        groundClearance: 0.14 * S,
        beltlineY: 0.56 * S,
        cargoTopY: 1.02 * S,
        cargoHalfW: 0.52 * S,
        cargoFrontZ: chassisLength * 0.27 * S,
        cargoRearZ: -chassisLength * 0.42 * S,
        wallThick: 0.064 * S,
        rWheel: 0.23 * S,
        tireW: 0.165 * S,
        frontAxleZ: chassisLength * 0.34 * S,
        midAxleZ: 0.0,
        rearAxleZ: -chassisLength * 0.34 * S,
        trackHalfW: 0.53 * S,
        rLidar: 0.095 * S,
        rMast: 0.012 * S,
        rCam: 0.036 * S
    });
    const cargoLen = L.cargoFrontZ - L.cargoRearZ;
    const cargoCenterZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    const archZ = L.cargoFrontZ + 0.12 * S;
    const archTopY = L.cargoTopY + 0.15 * S;

    const matBody = makeMat('mat_pod_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.10,
        hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matShellAccent = makeMat('mat_pod_accent_shell', 'primary_surface', {
        color: pal.accentShell, roughness: 0.32, metalness: 0.12, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_pod_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_pod_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_pod_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_pod_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkGlass = makeMat('mat_pod_visor_glass', 'glass_clear', {
        color: '#1B2838', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.86,
        side: THREE.FrontSide, depthWrite: false
    });
    const matParcel = makeMat('mat_pod_parcel', 'wood_natural', {
        color: pal.parcel, roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matTape = makeMat('mat_pod_tape', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.52, metalness: 0.04
    });
    const matFlag = makeMat('mat_pod_flag', 'cloth_accent', {
        color: '#FF5A36', roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLight = makeMat('mat_pod_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_pod_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmberBeacon = makeMat('mat_pod_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_pod_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accentShell;
        ctx.fillRect(0, h * 0.16, w, h * 0.26);
        ctx.fillStyle = lightHex;
        ctx.fillRect(0, h * 0.44, w, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AUTO-POD 07', 26, h * 0.29, w - 150);
        ctx.fillStyle = '#1F242D';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('EXPRESS AUTONOMOUS', 26, h * 0.72, w - 160);
        ctx.fillStyle = '#1F242D';
        ctx.fillRect(w - 112, h * 0.54, 86, 86);
        ctx.fillStyle = '#FFFFFF';
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                if ((r + c) % 2 === 0 || (r === 0 && c === 0)) {
                    ctx.fillRect(w - 104 + c * 18, h * 0.54 + 8 + r * 18, 14, 14);
                }
            }
        }
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04 });

    const decalTopPad = makeCanvasDecal('decal_pod_top_pad', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAP TO UNLOCK', w * 0.5, h * 0.38, w - 80);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('POD-07  [96% CHG]', w * 0.5, h * 0.68, w - 80);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.08 });

    const decalRearPlate = makeCanvasDecal('decal_pod_rear_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F4B41A';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F4B41A';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AUTONOMOUS', w * 0.5, h * 0.36, w - 70);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('KEEP CLEAR - 07', w * 0.5, h * 0.70, w - 70);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_pod_body) matByName.mat_pod_body.color.set(p.body);
        if (matByName.mat_pod_accent_shell) matByName.mat_pod_accent_shell.color.set(p.accentShell);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_rim) matByName.mat_pod_rim.color.set(p.rim);
        if (matByName.mat_pod_caliper) matByName.mat_pod_caliper.color.set(p.caliper);
        if (matByName.mat_pod_light) {
            matByName.mat_pod_light.color.set(lx);
            setDayEmissive(matByName.mat_pod_light, lx, 0.35);
            setNightEmissive(matByName.mat_pod_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axles = is6x6
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.042 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.07 * S, trunkSlopeDrop: 0.04 * S, hoodLength: 0.30 * S, trunkLength: 0.20 * S,
        axles
    });
    chassisPivot.add(markNamedPart(makeMesh('pod_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.11 * S, 0.16 * S, 0.024 * S, 2, 2.5)), matRubber);
    frontBumper.position.set(0, L.groundClearance + 0.055 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.11 * S, 0.15 * S, 0.024 * S, 2, 2.5)), matRubber);
    rearBumper.position.set(0, L.groundClearance + 0.055 * S, -L.length * 0.5 + 0.01 * S);
    const frontSkid = makeMesh('front_skid_plate', makeRoundedBox(L.width * 0.58, 0.045 * S, 0.14 * S, 0.010 * S, 2, 2.5), matChrome);
    frontSkid.position.set(0, L.groundClearance + 0.02 * S, L.length * 0.5 - 0.03 * S);
    const underBattery = makeMesh('underbody_battery_pack', makeRoundedBox(L.width * 0.62, 0.06 * S, L.length * 0.64, 0.014 * S, 2, 2.5), matTrim);
    underBattery.position.set(0, L.groundClearance + 0.025 * S, 0);
    chassisPivot.add(frontBumper, rearBumper, frontSkid, underBattery);

    const cargoWallH = L.cargoTopY - (L.beltlineY - 0.02 * S);
    const cargoWallMidY = L.beltlineY - 0.02 * S + cargoWallH * 0.5;
    const innerSpanX = L.cargoHalfW * 2 - L.wallThick * 2;
    const innerSpanZ = cargoLen - L.wallThick * 2;

    const cargoFloor = makeMesh('cargo_bay_floor', makeRoundedBox(innerSpanX + 0.02 * S, 0.04 * S, innerSpanZ + 0.02 * S, 0.008 * S, 1, 2.5), matTrim);
    cargoFloor.position.set(0, L.beltlineY + 0.01 * S, cargoCenterZ);
    const cargoDivider = makeMesh('cargo_bay_divider', makeRoundedBox(innerSpanX - 0.02 * S, cargoWallH * 0.62, 0.028 * S, 0.006 * S, 1, 2.5), matTrim);
    cargoDivider.position.set(0, L.beltlineY + 0.02 * S + cargoWallH * 0.31, cargoCenterZ);

    const sideWallL = makeMesh('cargo_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, cargoWallH, cargoLen, 0.016 * S, 2, 2.4)), matBody);
    sideWallL.position.set(L.cargoHalfW - L.wallThick * 0.5, cargoWallMidY, cargoCenterZ);
    const sideWallR = makeMesh('cargo_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, cargoWallH, cargoLen, 0.016 * S, 2, 2.4)), matBody);
    sideWallR.position.set(-(L.cargoHalfW - L.wallThick * 0.5), cargoWallMidY, cargoCenterZ);

    const frontBulkhead = makeMesh('cargo_bulkhead_front', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX + 0.01 * S, cargoWallH - 0.01 * S, L.wallThick, 0.014 * S, 2, 2.4)), matShellAccent);
    frontBulkhead.position.set(0, cargoWallMidY - 0.005 * S, L.cargoFrontZ - L.wallThick * 0.5);
    const rearBulkhead = makeMesh('cargo_bulkhead_rear', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX + 0.01 * S, cargoWallH - 0.01 * S, L.wallThick, 0.014 * S, 2, 2.4)), matBody);
    rearBulkhead.position.set(0, cargoWallMidY - 0.005 * S, L.cargoRearZ + L.wallThick * 0.5);

    chassisPivot.add(cargoFloor, cargoDivider, sideWallL, sideWallR, frontBulkhead, rearBulkhead);

    mountSurfaceDecal('decal_livery_l', sideWallL, decalLivery, [cargoLen * 0.78, cargoWallH * 0.62], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_livery_r', sideWallR, decalLivery, [cargoLen * 0.78, cargoWallH * 0.62], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_rear_caution', rearBulkhead, decalRearPlate, [innerSpanX * 0.68, cargoWallH * 0.44], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.05 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    const parcelSpecs = [
        { name: 'parcel_front', w: 0.54 * S, h: 0.26 * S, d: 0.44 * S, z: cargoCenterZ + innerSpanZ * 0.25, rotY: 0.04 },
        { name: 'parcel_rear', w: 0.48 * S, h: 0.22 * S, d: 0.40 * S, z: cargoCenterZ - innerSpanZ * 0.25, rotY: -0.06 }
    ];
    for (const p of parcelSpecs) {
        const box = makeMesh(p.name, makeRoundedBox(p.w, p.h, p.d, 0.012 * S, 2, 2.5), matParcel);
        box.position.set(0, L.beltlineY + 0.028 * S + p.h * 0.5, p.z);
        box.rotation.y = p.rotY;
        const tape = makeMesh(`${p.name}_tape`, makeRoundedBox(p.w * 0.16, 0.008 * S, p.d + 0.006 * S, 0.002 * S, 1, 2.5), matTape);
        tape.position.set(0, p.h * 0.5 + 0.003 * S, 0);
        box.add(tape);
        chassisPivot.add(box);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.cargoTopY, L.cargoRearZ], {
        role: 'cargo_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidHost = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const lidShell = makeMesh('cargo_lid_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoHalfW * 2 + 0.02 * S, 0.13 * S, cargoLen + 0.02 * S, 0.036 * S, 3, 2.35)), matBody);
    lidShell.position.set(0, 0.062 * S, cargoLen * 0.5);
    const lidAccentBand = makeMesh('cargo_lid_accent_band', makeRoundedBox(L.cargoHalfW * 1.56, 0.024 * S, cargoLen * 0.72, 0.012 * S, 2, 2.5), matShellAccent);
    lidAccentBand.position.set(0, 0.126 * S, cargoLen * 0.5);
    const lidInnerLiner = makeMesh('cargo_lid_liner', makeRoundedBox(innerSpanX - 0.02 * S, 0.028 * S, innerSpanZ - 0.02 * S, 0.008 * S, 1, 2.5), matTrim);
    lidInnerLiner.position.set(0, -0.004 * S, cargoLen * 0.5);
    const lidHandle = makeMesh('cargo_lid_handle', makeRoundedBox(0.24 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, 2.5), matChrome);
    lidHandle.position.set(0, 0.055 * S, cargoLen + 0.016 * S);
    lidHost.add(lidShell, lidAccentBand, lidInnerLiner, lidHandle);

    mountSurfaceDecal('decal_top_unlock_pad', lidAccentBand, decalTopPad, [L.cargoHalfW * 1.05, cargoLen * 0.34], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.04 * S], conformToSurface: 'auto', parent: lidHost
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hinge = makeMesh(`lid_hinge_${tag}`, makeRoundedBox(0.065 * S, 0.052 * S, 0.072 * S, 0.010 * S, 2, 2.5), matChrome);
        hinge.position.set(sgn * (L.cargoHalfW * 0.62), L.cargoTopY - 0.004 * S, L.cargoRearZ - 0.012 * S);
        chassisPivot.add(hinge);

        buildTelescopingPiston(
            `lid_strut_${tag}`,
            chassisPivot, [sgn * (L.cargoHalfW - L.wallThick - 0.024 * S), L.beltlineY + 0.16 * S, L.cargoRearZ + 0.42 * S],
            lidHost, [sgn * (L.cargoHalfW - L.wallThick - 0.024 * S), 0.012 * S, 0.30 * S],
            [0.014 * S, 0.008 * S],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.01 * S, maxStrokeRatio: 2.2 }
        );
    }

    const frontHoodPod = makeMesh('front_sensor_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoHalfW * 1.92, 0.24 * S, 0.34 * S, 0.042 * S, 2, 2.4)), matShellAccent);
    frontHoodPod.position.set(0, L.beltlineY + 0.09 * S, L.cargoFrontZ + 0.15 * S);
    const sensorVisor = makeMesh('front_sensor_visor', makeRoundedBox(L.cargoHalfW * 1.66, 0.15 * S, 0.08 * S, 0.026 * S, 2, 2.4), matDarkGlass, false);
    sensorVisor.position.set(0, L.beltlineY + 0.12 * S, L.cargoFrontZ + 0.31 * S);
    const frontLedBar = makeMesh('front_status_led_bar', makeRoundedBox(L.cargoHalfW * 1.24, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
    frontLedBar.position.set(0, L.beltlineY + 0.15 * S, L.cargoFrontZ + 0.348 * S);
    chassisPivot.add(frontHoodPod, sensorVisor, frontLedBar);

    const camGeo = makeLatheProfile([[0, 0], [L.rCam, 0], [L.rCam, 0.045 * S], [L.rCam * 0.72, 0.056 * S], [0, 0.056 * S]], 12);
    camGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cam = makeMesh(`stereo_camera_${tag}`, camGeo, matChrome);
        cam.position.set(sgn * 0.22 * S, L.beltlineY + 0.095 * S, L.cargoFrontZ + 0.305 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.095 * S, 0.06 * S, 0.016 * S, 0.026 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.37 * S, L.beltlineY - 0.14 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.37 * S, L.beltlineY - 0.14 * S, L.length * 0.5 + 0.014 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.09 * S, 0.06 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.36 * S, L.beltlineY - 0.13 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.048 * S, 0.020 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.36 * S, L.beltlineY - 0.13 * S, -L.length * 0.5 - 0.014 * S);
        chassisPivot.add(cam, hlBezel, hlLens, tlBezel, tlLens);
    }
    camGeo.dispose();

    const rearChargePort = makeMesh('rear_charge_port', makeRecessedPanel(0.24 * S, 0.14 * S, 0.065 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
    rearChargePort.rotation.y = Math.PI;
    rearChargePort.position.set(0, L.beltlineY - 0.13 * S, -L.length * 0.5 + 0.01 * S);
    const chargePinBar = makeMesh('rear_charge_contacts', makeRoundedBox(0.14 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.6), matChrome);
    chargePinBar.position.set(0, L.beltlineY - 0.13 * S, -L.length * 0.5 - 0.004 * S);
    chassisPivot.add(rearChargePort, chargePinBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `sensor_arch_pillar_${tag}`,
            [sgn * (L.cargoHalfW - 0.04 * S), L.beltlineY + 0.18 * S, archZ + 0.02 * S],
            [sgn * (L.cargoHalfW * 0.58), archTopY, archZ],
            [0.034 * S, 0.028 * S], matTrim, { embed: 0.02 * S, parent: chassisPivot }
        );
    }
    const sensorArchBridge = makeMesh('sensor_arch_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoHalfW * 1.24, 0.065 * S, 0.16 * S, 0.020 * S, 2, 2.4)), matShellAccent);
    sensorArchBridge.position.set(0, archTopY, archZ);
    chassisPivot.add(sensorArchBridge);

    const lidarPivot = markNamedPart(mountPivotAtLocal('lidar_pivot', chassisPivot, [0, archTopY + 0.03 * S, archZ], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));
    const lidarBaseGeo = makeLatheProfile([[0, 0], [L.rLidar * 1.05, 0], [L.rLidar * 1.05, 0.028 * S], [L.rLidar * 0.92, 0.042 * S], [0, 0.042 * S]], 16);
    const lidarBase = makeMesh('lidar_base', lidarBaseGeo, matChrome);
    const lidarOpticGeo = makeLatheProfile([[0, 0.036 * S], [L.rLidar * 0.96, 0.036 * S], [L.rLidar * 0.96, 0.115 * S], [0, 0.115 * S]], 16);
    const lidarOptic = makeMesh('lidar_optic_drum', lidarOpticGeo, matDarkGlass, false);
    const lidarCapGeo = makeLatheProfile([[0, 0.110 * S], [L.rLidar * 0.98, 0.110 * S], [L.rLidar * 0.88, 0.145 * S], [0, 0.152 * S]], 16);
    const lidarCap = makeMesh('lidar_top_cap', lidarCapGeo, matBody);
    const lidarGlowGeo = new THREE.TorusGeometry(L.rLidar * 0.94, 0.009 * S, 6, 20);
    lidarGlowGeo.rotateX(Math.PI * 0.5);
    const lidarGlow = makeMesh('lidar_laser_ring', lidarGlowGeo, matLight, false);
    lidarGlow.position.set(0, 0.078 * S, 0);
    lidarPivot.add(lidarBase, lidarOptic, lidarCap, lidarGlow);
    lidarBaseGeo.dispose();
    lidarOpticGeo.dispose();
    lidarCapGeo.dispose();
    lidarGlowGeo.dispose();

    const mastX = L.cargoHalfW - 0.032 * S;
    const mastZ = L.cargoRearZ + 0.05 * S;
    const mastBase = makeMesh('safety_mast_base', makeRoundedBox(0.068 * S, 0.055 * S, 0.068 * S, 0.012 * S, 2, 2.5), matTrim);
    mastBase.position.set(mastX, L.cargoTopY - 0.01 * S, mastZ - 0.04 * S);
    const mastTopY = L.cargoTopY + 0.56 * S;
    makeStrutBetween('safety_mast_rod', [mastX, L.cargoTopY, mastZ - 0.04 * S], [mastX + 0.03 * S, mastTopY, mastZ - 0.08 * S], [L.rMast, L.rMast * 0.72], matChrome, { embed: 0.02 * S, parent: chassisPivot });
    const safetyFlag = makeMesh('safety_pennant_flag', makeRoundedBox(0.014 * S, 0.14 * S, 0.22 * S, 0.005 * S, 2, 2.4), matFlag);
    safetyFlag.position.set(mastX + 0.026 * S, mastTopY - 0.09 * S, mastZ - 0.18 * S);
    const mastBeacon = makeMesh('safety_mast_beacon', makeRoundedBox(0.042 * S, 0.048 * S, 0.042 * S, 0.014 * S, 2, 2.4), matAmberBeacon, false);
    mastBeacon.position.set(mastX + 0.03 * S, mastTopY + 0.018 * S, mastZ - 0.08 * S);
    chassisPivot.add(mastBase, safetyFlag, mastBeacon);

    const nfcPod = makeMesh('side_nfc_scanner_pod', makeRoundedBox(0.045 * S, 0.14 * S, 0.14 * S, 0.012 * S, 2, 2.5), matTrim);
    nfcPod.position.set(-(L.cargoHalfW + 0.012 * S), L.cargoTopY - 0.12 * S, L.cargoFrontZ - 0.16 * S);
    const nfcGlow = makeMesh('side_nfc_status_strip', makeRoundedBox(0.016 * S, 0.085 * S, 0.022 * S, 0.005 * S, 1, 2.5), matLight, false);
    nfcGlow.position.set(-(L.cargoHalfW + 0.032 * S), L.cargoTopY - 0.12 * S, L.cargoFrontZ - 0.16 * S);
    chassisPivot.add(nfcPod, nfcGlow);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.038 * S, 0.026 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleEntries = is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleEntries) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.034 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.cargoTopY + 0.14 * S, cargoCenterZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY + 0.03 * S, cargoCenterZ + innerSpanZ * 0.25], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.beltlineY + 0.03 * S, cargoCenterZ - innerSpanZ * 0.25], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidHost, [0, 0.14 * S, cargoLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_pod_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(lidHost, { name: 'col_pod_lid', type: 'box', parentNode: lidHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}