// Asset: arena_monster_truck | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Lifted 4x4 Arena Monster Truck

export const meta = {
    id: 'arena_monster_truck',
    name: 'Arena Monster Truck',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'truck', 'monster_truck', 'offroad', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blaze_crimson', options: ['blaze_crimson', 'toxic_volt', 'midnight_crush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.96, min: 0.80, max: 1.12, step: 0.08 },
        hasRollbarRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blaze Arena Hero', values: { colorway: 'blaze_crimson', accentColor: '', liftHeight: 0.96, hasRollbarRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Brawler Low', values: { colorway: 'toxic_volt', accentColor: '', liftHeight: 0.80, hasRollbarRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Sky-High Stunt Open', values: { colorway: 'blaze_crimson', accentColor: '', liftHeight: 1.12, hasRollbarRack: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stadium Crusher', values: { colorway: 'midnight_crush', accentColor: '#00E5FF', liftHeight: 0.96, hasRollbarRack: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Mud Runner', values: { colorway: 'toxic_volt', accentColor: '#FF9E2C', liftHeight: 1.04, hasRollbarRack: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_dirt_jump_ramp', 'racing_pit_tool_cart', 'stadium_floodlight_tower', 'stunt_driver_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blaze_crimson', 'toxic_volt', 'midnight_crush'], 'blaze_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.80, 1.12, 0.96);
    const hasRollbarRack = options.hasRollbarRack !== undefined ? Boolean(options.hasRollbarRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, hasRollbarRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blaze_crimson: { body: '#C93B4B', trim: '#252A34', frame: '#3A414A', rim: '#D4A24C', coil: '#FF9E2C', light: '#FFF2CC', stripe: '#FF9E2C' },
        toxic_volt: { body: '#3B8C5A', trim: '#1F242C', frame: '#343B44', rim: '#B8C4D0', coil: '#A8FF3E', light: '#00E5FF', stripe: '#D4A24C' },
        midnight_crush: { body: '#2F4670', trim: '#191D24', frame: '#2E3440', rim: '#C2CDD8', coil: '#FF3B6B', light: '#00E5FF', stripe: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.blaze_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const coilHex = resolveHex(accentColor, pal.coil);

    const L = strictLayout({
        S,
        length: 4.30 * S,
        width: 2.00 * S,
        groundClearance: liftHeight * S,
        beltlineY: (liftHeight + 0.72) * S,
        roofY: (liftHeight + 1.48) * S,
        rWheel: 0.70 * S,
        tireW: 0.54 * S,
        frontAxleZ: 1.38 * S,
        rearAxleZ: -1.36 * S,
        trackHalfW: 1.24 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.34 * S,
        cabRearZ: -0.52 * S,
        bedFloorY: (liftHeight + 0.34) * S,
        frameY: (liftHeight - 0.10) * S,
        rAxleTube: 0.085 * S,
        rShock: 0.048 * S,
        hasRollbarRack
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.16,
        hdrClearcoat: 0.78, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_truck_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: roleProfile.roughnessLadder.chromePiston || 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCoil = makeMat('mat_truck_coil', 'cloth_accent', {
        color: coilHex, roughness: 0.34, metalness: 0.22
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: roleProfile.roughnessLadder.rubberTire || 0.88, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: coilHex, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: roleProfile.roughnessLadder.glassCanopy || 0.08, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBedLiner = makeMat('mat_truck_bedliner', 'secondary_trim', {
        color: '#232730', roughness: 0.88, metalness: 0.04, microKind: 'knurled_grip'
    });

    const matHoodDecal = makeCanvasDecal('mat_truck_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.08);
        ctx.lineTo(w * 0.42, h * 0.08);
        ctx.lineTo(w * 0.34, h * 0.92);
        ctx.lineTo(w * 0.08, h * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.58, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.08);
        ctx.lineTo(w * 0.92, h * 0.92);
        ctx.lineTo(w * 0.66, h * 0.92);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#181C24';
        ctx.fillRect(w * 0.36, h * 0.28, w * 0.28, h * 0.44);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.36, h * 0.28, w * 0.28, h * 0.44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('88', w * 0.50, h * 0.52, w * 0.24);
    }, { width: 512, height: 512, roughness: 0.35, metalness: 0.05 });

    const matTailDecal = makeCanvasDecal('mat_truck_tail_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX CRUSH', w * 0.50, h * 0.52, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blaze_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const cx = rHex(applied.accentColor, p.coil);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_frame) matByName.mat_truck_frame.color.set(p.frame);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_coil) matByName.mat_truck_coil.color.set(cx);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(cx);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.30);
            setNightEmissive(matByName.mat_truck_light, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Tree ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // ---- 2. Sculpted Arch-Cutout Pickup Chassis ----
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 1.48 * S,
        trunkLength: 1.45 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.08 * S, axleY: L.rWheel, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.08 * S, axleY: L.rWheel, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Pickup bed recessed liner, bed side rails & tailgate trim
    const bedLen = Math.abs(L.cabRearZ - (-L.length * 0.5 + 0.10 * S));
    const bedCenterZ = (L.cabRearZ + (-L.length * 0.5 + 0.10 * S)) * 0.5;
    const bedTray = makeMesh('pickup_bed_tray', makeRecessedPanel(L.width * 0.86, 0.22 * S, bedLen, 0.08 * S, 0.14 * S, 0.014 * S, { upAxis: '+y' }), matBedLiner);
    bedTray.position.set(0, L.beltlineY - 0.06 * S, bedCenterZ);
    chassisPivot.add(bedTray);

    const tailgatePanel = makeMesh('rear_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.52 * S, 0.09 * S, 0.018 * S, 2, 2.4)), matBody);
    tailgatePanel.position.set(0, L.groundClearance + 0.38 * S, -L.length * 0.5 + 0.01 * S);
    const tailgateHandle = makeMesh('tailgate_handle', makeRoundedBox(0.28 * S, 0.07 * S, 0.045 * S, 0.012 * S, 1, 2.5), matTrim);
    tailgateHandle.position.set(0, L.beltlineY - 0.12 * S, -L.length * 0.5 - 0.045 * S);
    chassisPivot.add(tailgatePanel, tailgateHandle);

    // ---- 3. Front Bull Bar, Recessed Grille, V8 Supercharger & Rear Bumper ----
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.20 * S, 0.26 * S, 0.025 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.06 * S);
    const bullBarPts = [
        [-0.58 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.14 * S],
        [-0.50 * S, L.groundClearance + 0.56 * S, L.length * 0.5 + 0.22 * S],
        [0.50 * S, L.groundClearance + 0.56 * S, L.length * 0.5 + 0.22 * S],
        [0.58 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.14 * S]
    ];
    const bullBar = markNamedPart(makeMesh('front_bull_bar', makeTaperedTube(bullBarPts, 0.036 * S, 18, 8), matChrome));
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.045 * S, 0.44 * S, 0.010 * S, 1, 2.4)), matFrame);
    skidPlate.position.set(0, L.groundClearance - 0.08 * S, L.length * 0.5 - 0.06 * S);
    skidPlate.rotation.x = -0.36;
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.30 * S, 0.09 * S, 0.028 * S, 0.050 * S, 0.010 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.38 * S, L.length * 0.5 + 0.005 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(frontBumper, bullBar, skidPlate, grille, rearBumper);

    // Exposed V8 Supercharger Blower Scoop on Hood
    const blowerZ = 1.24 * S;
    const blowerBase = makeMesh('v8_blower_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.52 * S, 0.024 * S, 2, 2.4)), matChrome);
    blowerBase.position.set(0, L.beltlineY + 0.06 * S, blowerZ);
    const blowerScoop = makeMesh('v8_blower_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.16 * S, 0.58 * S, 0.028 * S, 2, 2.3, 0.88)), matChrome);
    blowerScoop.position.set(0, L.beltlineY + 0.22 * S, blowerZ + 0.04 * S);
    const scoopInlet = makeMesh('v8_scoop_inlet', makeRecessedPanel(0.34 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.036 * S, 0.006 * S), matCoil);
    scoopInlet.position.set(0, L.beltlineY + 0.22 * S, blowerZ + 0.31 * S);
    chassisPivot.add(blowerBase, blowerScoop, scoopInlet);

    // Dual Side-Step Rocker Bars
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepBar = makeMesh(`rocker_step_${tag}`, makeRoundedBox(0.14 * S, 0.07 * S, 0.96 * S, 0.016 * S, 1, 2.4), matFrame);
        stepBar.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance - 0.04 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
    }

    // ---- 4. Greenhouse, Articulated Doors, Mirrors & LHD Interior ----
    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.26 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.08 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: 0.04 * S, hudColor: lightHex
    }, { trim: matTrim });

    // ---- 5. Headlights & Taillights ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.002 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.028 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.024 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.28 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 + 0.005 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.21 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.84 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 - 0.022 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // ---- 6. Conditional Structure: Bed Rollbar + 4-Pod Arena Floodlight Rack ----
    if (L.hasRollbarRack) {
        const rollZ = L.cabRearZ - 0.18 * S;
        const rollTopY = L.roofY + 0.16 * S;
        const rollPts = [
            [-0.78 * S, L.beltlineY - 0.08 * S, rollZ],
            [-0.72 * S, rollTopY, rollZ],
            [0.72 * S, rollTopY, rollZ],
            [0.78 * S, L.beltlineY - 0.08 * S, rollZ]
        ];
        const rollArch = markNamedPart(makeMesh('bed_rollbar_arch', makeTaperedTube(rollPts, 0.044 * S, 20, 8), matFrame));
        chassisPivot.add(rollArch);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rollbar_kicker_${tag}`, [sgn * 0.72 * S, rollTopY - 0.04 * S, rollZ], [sgn * 0.78 * S, L.beltlineY - 0.06 * S, -1.58 * S], 0.036 * S, matFrame, { parent: chassisPivot, embed: 0.03 * S });
        }

        const podGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.085 * S, 0.05 * S], [0.085 * S, 0.11 * S], [0, 0.11 * S]], 10);
        podGeo.rotateX(Math.PI * 0.5);
        const lensGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.022 * S], [0, 0.028 * S]], 10);
        lensGeo.rotateX(Math.PI * 0.5);
        for (const [idx, px] of [-0.48 * S, -0.16 * S, 0.16 * S, 0.48 * S].entries()) {
            const pod = makeMesh(`roof_flood_pod_${idx}`, podGeo, matTrim);
            pod.position.set(px, rollTopY + 0.085 * S, rollZ - 0.03 * S);
            const podLens = makeMesh(`roof_flood_lens_${idx}`, lensGeo, matLight, false);
            podLens.position.set(px, rollTopY + 0.085 * S, rollZ + 0.078 * S);
            chassisPivot.add(pod, podLens);
        }
        podGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 7. Hero Asymmetry: Left CB Whip Antenna & Right Bed Nitrous Tank ----
    makeStrutBetween('cb_whip_antenna', [0.76 * S, L.beltlineY - 0.04 * S, L.cabRearZ - 0.24 * S], [0.82 * S, L.roofY + 0.62 * S, L.cabRearZ - 0.34 * S], [0.014 * S, 0.006 * S], matChrome, { parent: chassisPivot, embed: 0.02 * S });

    const tankGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.11 * S, 0.56 * S], [0.045 * S, 0.64 * S], [0, 0.64 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const nitroTank = makeMesh('bed_nitrous_tank', tankGeo, matCoil);
    nitroTank.position.set(-0.50 * S, L.beltlineY - 0.02 * S, -1.48 * S);
    nitroTank.rotation.y = 0.08;
    chassisPivot.add(nitroTank);
    tankGeo.dispose();

    // Dual Up-Swept Chrome Exhaust Stacks behind cab
    const stackGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.58 * S], [0.062 * S, 0.64 * S], [0, 0.64 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stack = makeMesh(`exhaust_stack_${tag}`, stackGeo, matChrome);
        stack.position.set(sgn * 0.88 * S, L.groundClearance + 0.10 * S, L.cabRearZ - 0.14 * S);
        stack.rotation.z = -sgn * 0.10;
        chassisPivot.add(stack);
    }
    stackGeo.dispose();

    // ---- 8. Heavy Tubular Monster Suspension, Solid Axles, 4-Links & Coilovers ----
    const cradleY = L.frameY - 0.24 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`ladder_rail_${tag}`, makeRoundedBox(0.11 * S, 0.14 * S, L.length * 0.82, 0.016 * S, 1, 2.4), matFrame);
        rail.position.set(sgn * 0.44 * S, L.frameY, 0);
        chassisPivot.add(rail);
    }
    const transferCase = markNamedPart(makeMesh('transfer_case_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.28 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matFrame));
    transferCase.position.set(0, cradleY + 0.08 * S, 0.02 * S);
    chassisPivot.add(transferCase);

    // Rear Wheelie Bar
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`wheelie_bar_strut_${tag}`, [sgn * 0.34 * S, L.frameY - 0.04 * S, -L.length * 0.42], [sgn * 0.26 * S, L.rWheel * 0.44, -L.length * 0.5 - 0.52 * S], 0.028 * S, matFrame, { parent: chassisPivot, embed: 0.03 * S });
    }
    makeStrutBetween('wheelie_bar_axle', [-0.30 * S, L.rWheel * 0.44, -L.length * 0.5 - 0.52 * S], [0.30 * S, L.rWheel * 0.44, -L.length * 0.5 - 0.52 * S], 0.024 * S, matChrome, { parent: chassisPivot });
    const rollerGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const wheelieRoller = makeMesh('wheelie_bar_roller', rollerGeo, matTire);
    wheelieRoller.position.set(0, L.rWheel * 0.44, -L.length * 0.5 - 0.52 * S);
    chassisPivot.add(wheelieRoller);
    rollerGeo.dispose();

    // ---- 9. Axles, Steering Knuckles, Giant Mud-Lug Wheels & Fender Flares ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.07 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const lugGeo = makeRoundedBox(L.tireW * 0.88, 0.065 * S, 0.14 * S, 0.014 * S, 1, 2.2);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        // Solid Axle Tube & Differential Pumpkin
        makeStrutBetween(`solid_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], L.rAxleTube, matFrame, { parent: chassisPivot });
        const diff = makeMesh(`diff_housing_${axleTag}`, makeRoundedBox(0.32 * S, 0.30 * S, 0.32 * S, 0.07 * S, 2, 2.2), matFrame);
        diff.position.set(0.08 * S, L.rWheel, zPos);
        chassisPivot.add(diff);

        // Driveshaft from Transfer Case to Differential
        makeStrutBetween(`driveshaft_${axleTag}`, [0.06 * S, cradleY + 0.04 * S, zPos > 0 ? 0.24 * S : -0.24 * S], [0.08 * S, L.rWheel + 0.02 * S, zPos], 0.036 * S, matChrome, { parent: chassisPivot, embed: 0.04 * S });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;

            // 4-Link Suspension Bars (Upper + Lower)
            makeStrutBetween(`link_lower_${axleTag}${side}`, [sgn * 0.30 * S, cradleY, zPos > 0 ? 0.22 * S : -0.22 * S], [sgn * 0.62 * S, L.rWheel - 0.08 * S, zPos], 0.028 * S, matCoil, { parent: chassisPivot, embed: 0.03 * S });
            makeStrutBetween(`link_upper_${axleTag}${side}`, [sgn * 0.38 * S, L.frameY - 0.04 * S, zPos > 0 ? 0.30 * S : -0.30 * S], [sgn * 0.46 * S, L.rWheel + 0.12 * S, zPos], 0.024 * S, matFrame, { parent: chassisPivot, embed: 0.03 * S });

            // Dual Nitrogen Coilover Shocks (Shock Tower -> Axle Bracket)
            const shockTop = [sgn * 0.56 * S, L.groundClearance + 0.08 * S, zPos];
            const shockBot = [sgn * 0.78 * S, L.rWheel + 0.06 * S, zPos];
            makeStrutBetween(`coilover_body_${axleTag}${side}`, shockTop, shockBot, L.rShock, matCoil, { parent: chassisPivot, embed: 0.04 * S });
            makeStrutBetween(`coilover_rod_${axleTag}${side}`, [sgn * 0.56 * S, L.groundClearance + 0.04 * S, zPos + (zPos > 0 ? -0.11 * S : 0.11 * S)], [sgn * 0.78 * S, L.rWheel + 0.04 * S, zPos + (zPos > 0 ? -0.11 * S : 0.11 * S)], 0.026 * S, matChrome, { parent: chassisPivot, embed: 0.04 * S });

            // Sculpted Wheel Arch Flare
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            // Steering Pivot (Front) & Wheel Roll Pivot (All 4)
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            // Chunky Off-Road Mud-Lug Tread Blocks (radial_x AO safe)
            const lugCount = 10;
            for (let i = 0; i < lugCount; i++) {
                const ang = (i / lugCount) * Math.PI * 2;
                const lug = makeMesh(`tire_lug_${axleTag}${side}_${i}`, lugGeo, matTire, false);
                lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.015 * S), Math.sin(ang) * (L.rWheel - 0.015 * S));
                lug.rotation.x = ang;
                wPivot.add(lug);
            }
        }
    }
    flareGeo.dispose();
    lugGeo.dispose();

    // ---- 10. 512px Racing Liveries ----
    mountSurfaceDecal('decal_hood_livery', lowerChassis, matHoodDecal, [1.22 * S, 0.86 * S], {
        face: '+y', offsetUV: [0, -1.28 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_tailgate_livery', tailgatePanel, matTailDecal, [1.32 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.38 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0.22 * S, L.beltlineY - 0.14 * S, bedCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_front_axle', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheel, L.frontAxleZ], halfExtents: [L.trackHalfW + L.tireW * 0.5, L.rWheel, L.rWheel], layer: 'vehicle'
    });
    addCollider({
        name: 'col_rear_axle', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheel, L.rearAxleZ], halfExtents: [L.trackHalfW + L.tireW * 0.5, L.rWheel, L.rWheel], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}