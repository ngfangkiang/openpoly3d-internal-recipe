// Asset: airport_fuel_truck | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 3-Axle Low-Profile Aviation Tanker
// Features: Openable COE Cab Doors, Elliptical Jet-A1 Tank, Recessed Metering Bay, Articulated Refuel Boom

export const meta = {
    id: 'airport_fuel_truck',
    name: 'Airport Fuel Truck',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'refueling_station', 'deployable_boom'],
    sceneTags: ['vehicle', 'truck', 'airport', 'fuel_tanker', 'ground_support', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_white', options: ['aviation_white', 'tarmac_yellow', 'cargo_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.1, max: 4.1, step: 0.25 },
        hasRefuelBoom: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aviation White Bowser',
            values: { colorway: 'aviation_white', accentColor: '', tankLength: 3.6, hasRefuelBoom: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tarmac Tanker',
            values: { colorway: 'tarmac_yellow', accentColor: '', tankLength: 3.1, hasRefuelBoom: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Refueler Deployed',
            values: { colorway: 'aviation_white', accentColor: '', tankLength: 4.1, hasRefuelBoom: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Ramp Service',
            values: { colorway: 'cargo_navy', accentColor: '#FF9E2C', tankLength: 3.85, hasRefuelBoom: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Yellow Reel-Only Open',
            values: { colorway: 'tarmac_yellow', accentColor: '#FF3B30', tankLength: 3.35, hasRefuelBoom: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_pushback_tug', 'airport_boarding_stairs', 'airport_marshaller_crew'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_white', 'tarmac_yellow', 'cargo_navy'], 'aviation_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankLength = clamp(options.tankLength, 3.1, 4.1, 3.6);
    const hasRefuelBoom = options.hasRefuelBoom !== undefined ? Boolean(options.hasRefuelBoom) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tankLength, hasRefuelBoom, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_white: { cab: '#EEF4FA', tank: '#DCE5EE', stripe: '#D62828', trim: '#28303B', rim: '#C2CDD8', beacon: '#FF9E2C', hazard: '#D62828' },
        tarmac_yellow: { cab: '#EAB308', tank: '#F1F5F9', stripe: '#1E242D', trim: '#222730', rim: '#B8C4D0', beacon: '#FF9E2C', hazard: '#EAB308' },
        cargo_navy: { cab: '#274472', tank: '#CBD5E1', stripe: '#FF9E2C', trim: '#1E232B', rim: '#B8C4D0', beacon: '#FF9E2C', hazard: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headLightHex = '#FFF6E5';

    const cabLen = 1.76 * S;
    const deckGap = 0.20 * S;
    const tankLenS = tankLength * S;
    const rearDeckLen = 0.56 * S;
    const totalLen = cabLen + deckGap + tankLenS + rearDeckLen;
    const halfLen = totalLen * 0.5;
    const cabFrontZ = halfLen;
    const cabRearZ = cabFrontZ - cabLen;
    const tankFrontZ = cabRearZ - deckGap;
    const tankRearZ = tankFrontZ - tankLenS;
    const rWheel = 0.40 * S;
    const frontAxleZ = cabFrontZ - 0.88 * S;
    const rearAxleZ = -halfLen + 0.72 * S;
    const midAxleZ = rearAxleZ + 0.96 * S;
    const doorBotY = rWheel * 2 + 0.07 * S;

    const L = strictLayout({
        S,
        length: totalLen,
        halfLen,
        width: 2.16 * S,
        cabWidth: 2.04 * S,
        groundClearance: 0.28 * S,
        chassisBeltY: 0.90 * S,
        doorBotY,
        cabBeltY: 1.40 * S,
        cabRoofY: 2.18 * S,
        cabLen,
        cabFrontZ,
        cabRearZ,
        doorFrontZ: cabFrontZ - 0.28 * S,
        doorRearZ: cabRearZ + 0.14 * S,
        tankFrontZ,
        tankRearZ,
        tankLen: tankLenS,
        tankHalfW: 0.96 * S,
        tankHalfH: 0.62 * S,
        tankCenterY: 1.58 * S,
        rearDeckLen,
        rWheel,
        tireW: 0.31 * S,
        trackHalfW: 0.90 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        hasRefuelBoom
    });

    const matCab = makeMat('mat_fuel_cab', 'primary_surface', {
        color: pal.cab, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_fuel_tank', 'metal_hardware', {
        color: pal.tank, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_fuel_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.34, metalness: 0.10
    });
    const matTrim = makeMat('mat_fuel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_fuel_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_fuel_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_fuel_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSafetyRed = makeMat('mat_fuel_safety_red', 'primary_surface', {
        color: '#C93B4B', roughness: 0.30, metalness: 0.14
    });
    const matHose = makeMat('mat_fuel_hose', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTire = makeMat('mat_fuel_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fuel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fuel_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_fuel_caliper', 'primary_surface', {
        color: '#C93B4B', roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_fuel_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_fuel_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.04,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_fuel_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.42,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_fuel_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideLiveryDecal = makeCanvasDecal('decal_tank_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.64, w, h * 0.18);
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, h * 0.84, w, h * 0.06);
        ctx.fillStyle = '#18202B';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('JET A-1', 28, h * 0.34, w * 0.56);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('AVIATION FUEL · NO SMOKING', 28, h * 0.73, w * 0.68);
        const cx = w * 0.84, cy = h * 0.46, r = h * 0.34;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#D62828';
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.strokeRect(-r + 7, -r + 7, r * 2 - 14, r * 2 - 14);
        ctx.restore();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1863', cx, cy + 4, r * 1.4);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('FLAMMABLE', cx, cy - 24, r * 1.3);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05 });

    const pumpPanelDecal = makeCanvasDecal('decal_pump_panel', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        for (const [gx, label] of [[w * 0.26, 'PSI'], [w * 0.54, 'BAR']]) {
            ctx.beginPath();
            ctx.arc(gx, h * 0.36, 46, 0, Math.PI * 2);
            ctx.fillStyle = '#EEF5FB';
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#94A3B8';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(gx, h * 0.36);
            ctx.lineTo(gx + 24, h * 0.36 - 22);
            ctx.strokeStyle = '#D62828';
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = '#1E242D';
            ctx.font = 'bold 16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, gx, h * 0.36 + 26, 64);
        }
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(w * 0.14, h * 0.64, w * 0.48, h * 0.20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('04820 L', w * 0.17, h * 0.77, w * 0.42);
        ctx.beginPath();
        ctx.arc(w * 0.82, h * 0.48, 36, 0, Math.PI * 2);
        ctx.fillStyle = '#D62828';
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STOP', w * 0.82, h * 0.50, 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.24, metalness: 0.08, dayEmissive: '#0C2A36', dayEmissiveIntensity: 0.2, nightEmissive: '#00A8CC', nightEmissiveIntensity: 0.55 });

    const rearHazardDecal = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181C22';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 32 + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D62828';
        ctx.fillRect(w * 0.26, h * 0.20, w * 0.48, h * 0.60);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAMMABLE · 1863', w * 0.5, h * 0.50, w * 0.44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.36, metalness: 0.04 });

    const roofCodeDecal = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FUEL 04', w * 0.5, h * 0.5, w * 0.9);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_white;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fuel_cab) matByName.mat_fuel_cab.color.set(p.cab);
        if (matByName.mat_fuel_tank) matByName.mat_fuel_tank.color.set(p.tank);
        if (matByName.mat_fuel_stripe) matByName.mat_fuel_stripe.color.set(p.stripe);
        if (matByName.mat_fuel_rim) matByName.mat_fuel_rim.color.set(p.rim);
        if (matByName.mat_fuel_beacon) {
            matByName.mat_fuel_beacon.color.set(bx);
            setDayEmissive(matByName.mat_fuel_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_fuel_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Lower Chassis with 3-Axle Wheel-Arch Cutouts
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.chassisBeltY,
        hoodSlopeDrop: 0.02 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.25 * S,
        trunkLength: 0.25 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matTrim)));
    chassisGeo.dispose();

    // Heavy Front Bumper, Recessed Grille & Rear Dock Bumper
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.26 * S, 0.028 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.cabFrontZ + 0.04 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.26 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.halfLen - 0.02 * S);
    chassisPivot.add(frontBumper, rearBumper);

    mountSurfaceDecal('rear_bumper_hazard_decal', rearBumper, rearHazardDecal, [L.width * 0.72, 0.18 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Twin Front Tow Hooks
    for (const sgn of [-1, 1]) {
        const hook = makeMesh(`tow_hook_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.11 * S, 0.015 * S, 1, 2.4), matSafetyRed);
        hook.position.set(sgn * 0.52 * S, L.groundClearance + 0.12 * S, L.cabFrontZ + 0.16 * S);
        chassisPivot.add(hook);
    }

    // 2. Cab-Over-Engine (COE) Front Shell, Openable Doors, Mirrors & Interior
    const cabLowerH = L.cabBeltY - L.doorBotY;
    const cabFrontWallLen = Math.max(0.24 * S, L.cabFrontZ - L.doorFrontZ);
    const cabFrontShell = makeMesh('cab_front_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth, cabLowerH + 0.06 * S, cabFrontWallLen + 0.04 * S, 0.045 * S, 2, 2.4)), matCab);
    cabFrontShell.position.set(0, L.doorBotY + cabLowerH * 0.5 - 0.02 * S, L.cabFrontZ - cabFrontWallLen * 0.5);

    const cabRearWallLen = Math.max(0.18 * S, L.doorRearZ - L.cabRearZ);
    const cabRearWall = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth, (L.cabRoofY - L.doorBotY) - 0.06 * S, cabRearWallLen + 0.04 * S, 0.035 * S, 2, 2.5)), matCab);
    cabRearWall.position.set(0, L.doorBotY + (L.cabRoofY - L.doorBotY) * 0.5 - 0.04 * S, L.cabRearZ + cabRearWallLen * 0.5);

    const cabFloorPan = makeMesh('cab_floor_pan', makeRoundedBox(L.cabWidth * 0.94, 0.08 * S, L.cabLen * 0.92, 0.015 * S, 1, 2.6), matTrim);
    cabFloorPan.position.set(0, L.doorBotY - 0.03 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);

    const frontGrille = makeMesh('cab_front_grille', makeRecessedPanel(L.cabWidth * 0.62, 0.34 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.doorBotY + cabLowerH * 0.44, L.cabFrontZ + 0.018 * S);

    const frontAccentBar = makeMesh('cab_front_stripe', makeRoundedBox(L.cabWidth * 0.96, 0.075 * S, 0.04 * S, 0.012 * S, 1, 2.6), matStripe);
    frontAccentBar.position.set(0, L.cabBeltY - 0.065 * S, L.cabFrontZ + 0.024 * S);
    chassisPivot.add(cabFrontShell, cabRearWall, cabFloorPan, frontGrille, frontAccentBar);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.cabBeltY,
        roofY: L.cabRoofY,
        cabinHalfW: L.cabWidth * 0.49,
        roofHalfW: L.cabWidth * 0.43,
        frontBotZ: L.cabFrontZ - 0.04 * S,
        frontTopZ: L.cabFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.cabBeltY, bodyHalfW: L.cabWidth * 0.5, openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });

        // Cab Entry Step Stirrup below door sill
        const stepBar = makeMesh(`cab_step_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.42 * S, 0.010 * S, 1, 2.5), matSteel);
        stepBar.position.set(sgn * (L.cabWidth * 0.5 - 0.01 * S), L.groundClearance + 0.28 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabWidth, groundClearance: L.doorBotY - 0.05 * S,
        beltlineY: L.cabBeltY, doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: beaconHex
    }, { trim: matTrim });

    // Cab Roof Safety Beacon Bar, Twin Air Horns & Roof Unit Number
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(1.06 * S, 0.055 * S, 0.22 * S, 0.014 * S, 1, 2.5), matTrim);
    beaconBase.position.set(0, L.cabRoofY + 0.032 * S, L.cabFrontZ - 0.58 * S);
    const beaconLens = makeMesh('roof_beacon_bar', makeRoundedBox(0.98 * S, 0.095 * S, 0.18 * S, 0.022 * S, 2, 2.4), matBeacon, false);
    beaconLens.position.set(0, L.cabRoofY + 0.092 * S, L.cabFrontZ - 0.58 * S);
    chassisPivot.add(beaconBase, beaconLens);

    const hornGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.14 * S], [0.048 * S, 0.26 * S], [0, 0.26 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`roof_air_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matChrome);
        horn.position.set(sgn * 0.58 * S, L.cabRoofY + 0.048 * S, L.cabFrontZ - 0.52 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    mountSurfaceDecal('cab_roof_unit_decal', gh.roofMesh, roofCodeDecal, [0.95 * S, 0.44 * S], {
        face: '+y', offsetUV: [0, 0.28 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Headlights & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, L.doorBotY + 0.14 * S, L.cabFrontZ + 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.026 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, L.doorBotY + 0.14 * S, L.cabFrontZ + 0.036 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.42 * S, -L.halfLen + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.42 * S, -L.halfLen - 0.014 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // 3. Elliptical Aviation Fuel Tank (Loft + Saddles + Catwalk + Manholes + Guardrails)
    const ellipsePts = [];
    const eSegs = 20;
    for (let i = 0; i < eSegs; i++) {
        const a = (i / eSegs) * Math.PI * 2;
        const cx = Math.cos(a), sy = Math.sin(a);
        const superX = Math.sign(cx) * Math.pow(Math.abs(cx), 0.78);
        const superY = Math.sign(sy) * Math.pow(Math.abs(sy), 0.84);
        ellipsePts.push([superX * L.tankHalfW, superY * L.tankHalfH]);
    }
    const tankPath = [
        [0, L.tankCenterY, L.tankRearZ],
        [0, L.tankCenterY, L.tankRearZ + 0.18 * S],
        [0, L.tankCenterY, (L.tankRearZ + L.tankFrontZ) * 0.5],
        [0, L.tankCenterY, L.tankFrontZ - 0.18 * S],
        [0, L.tankCenterY, L.tankFrontZ]
    ];
    const tankStations = [
        { t: 0.0, profile: ellipsePts, scale: 0.72 },
        { t: 0.06, profile: ellipsePts, scale: 1.0 },
        { t: 0.5, profile: ellipsePts, scale: 1.0 },
        { t: 0.94, profile: ellipsePts, scale: 1.0 },
        { t: 1.0, profile: ellipsePts, scale: 0.72 }
    ];
    const tankGeo = makeLoftSurface(tankPath, tankStations, {
        tubularSeg: 16, radialSeg: eSegs, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const tankMesh = markNamedPart(makeMesh('aviation_fuel_tank', tankGeo, matTank));
    chassisPivot.add(tankMesh);
    tankGeo.dispose();

    // Tank Side Livery Decals (+X and -X)
    const liveryW = Math.min(2.6 * S, L.tankLen * 0.74);
    const liveryH = L.tankHalfH * 1.12;
    mountSurfaceDecal('tank_livery_l', tankMesh, sideLiveryDecal, [liveryW, liveryH], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('tank_livery_r', tankMesh, sideLiveryDecal, [liveryW, liveryH], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    // Tank Mounting Bolster Cradles & Structural Saddle Straps
    const strapFracs = [0.22, 0.50, 0.78];
    const tankTopY = L.tankCenterY + L.tankHalfH;
    for (const [idx, f] of strapFracs.entries()) {
        const zBand = L.tankRearZ + L.tankLen * f;
        const cradle = makeMesh(`tank_cradle_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.36 * S, 0.16 * S, 0.02 * S, 1, 2.5)), matTrim);
        cradle.position.set(0, L.chassisBeltY + 0.12 * S, zBand);
        const bandGeo = makeLoftSurface(
            [[0, L.tankCenterY, zBand - 0.055 * S], [0, L.tankCenterY, zBand + 0.055 * S]],
            [{ t: 0, profile: ellipsePts, scale: 1.025 }, { t: 1, profile: ellipsePts, scale: 1.025 }],
            { tubularSeg: 2, radialSeg: eSegs, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const bandMesh = makeMesh(`tank_strap_${idx + 1}`, bandGeo, matStripe);
        bandGeo.dispose();
        chassisPivot.add(cradle, bandMesh);
    }

    // Tank Top Catwalk, 3 Manhole Hatches & Perimeter Safety Rails
    const catwalk = makeMesh('tank_top_catwalk', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.05 * S, L.tankLen * 0.86, 0.012 * S, 1, 2.5)), matSteel);
    catwalk.position.set(0, tankTopY + 0.015 * S, (L.tankFrontZ + L.tankRearZ) * 0.5);
    chassisPivot.add(catwalk);

    const hatchGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.075 * S], [0.18 * S, 0.11 * S], [0, 0.11 * S]], 12);
    for (const [idx, f] of [0.26, 0.50, 0.74].entries()) {
        const zH = L.tankRearZ + L.tankLen * f;
        const hatch = makeMesh(`tank_manhole_${idx + 1}`, hatchGeo, matBrass);
        hatch.position.set(0, tankTopY + 0.03 * S, zH);
        chassisPivot.add(hatch);
    }
    hatchGeo.dispose();

    const railH = 0.24 * S;
    const railZ0 = L.tankRearZ + 0.24 * S;
    const railZ1 = L.tankFrontZ - 0.24 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * 0.44 * S;
        makeStrutBetween(`top_rail_bar_${tag}`, [rx, tankTopY + railH, railZ0], [rx, tankTopY + railH, railZ1], 0.018 * S, matSteel, { parent: chassisPivot });
        for (const [pIdx, f] of [0, 0.5, 1].entries()) {
            const pz = railZ0 + (railZ1 - railZ0) * f;
            makeStrutBetween(`top_rail_post_${tag}_${pIdx}`, [rx, tankTopY - 0.02 * S, pz], [rx, tankTopY + railH, pz], 0.016 * S, matSteel, { parent: chassisPivot });
        }
    }

    // 4. Asymmetric Equipment: Left (+X) Metering Control Bay + Hose Reel | Right (-X) Ladder + Fire Extinguishers + Exhaust Stack
    const bayZ = (L.frontAxleZ + L.midAxleZ) * 0.5 + 0.04 * S;
    const pumpBay = makeMesh('left_pump_control_bay', makeRecessedPanel(0.32 * S, 0.54 * S, 1.12 * S, 0.036 * S, 0.14 * S, 0.012 * S, { upAxis: '+x' }), matTrim);
    pumpBay.position.set(L.width * 0.5 - 0.08 * S, L.groundClearance + 0.34 * S, bayZ);
    chassisPivot.add(pumpBay);

    mountSurfaceDecal('pump_bay_gauges_decal', pumpBay, pumpPanelDecal, [0.76 * S, 0.36 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.132 * S, surfaceOffset: 0.004, parent: chassisPivot
    });

    // Coiled Hose Reel mounted in front of Left Bay
    const reelZ = bayZ + 0.68 * S;
    const reelGeo = makeLatheProfile([
        [0, -0.16 * S], [0.22 * S, -0.16 * S], [0.22 * S, -0.12 * S],
        [0.18 * S, -0.11 * S], [0.18 * S, 0.11 * S], [0.22 * S, 0.12 * S],
        [0.22 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    reelGeo.rotateZ(Math.PI * 0.5);
    const hoseReel = makeMesh('left_hose_reel', reelGeo, matHose);
    hoseReel.position.set(L.width * 0.5 - 0.06 * S, L.groundClearance + 0.36 * S, reelZ);
    chassisPivot.add(hoseReel);
    reelGeo.dispose();

    // Right Side (-X): Asymmetric Vertical Access Ladder + Dual Red Fire Extinguishers + Vertical Exhaust Stack
    const ladderZ0 = L.tankRearZ + 0.42 * S;
    const ladderZ1 = ladderZ0 + 0.38 * S;
    const ladderX = -(L.tankHalfW + 0.04 * S);
    for (const [rIdx, lz] of [ladderZ0, ladderZ1].entries()) {
        makeStrutBetween(`side_ladder_rail_${rIdx + 1}`, [ladderX, L.groundClearance + 0.12 * S, lz], [ladderX + 0.16 * S, tankTopY + 0.08 * S, lz], 0.018 * S, matSteel, { parent: chassisPivot });
    }
    for (let step = 0; step < 6; step++) {
        const t = (step + 0.5) / 6;
        const sy = L.groundClearance + 0.22 * S + t * (tankTopY - L.groundClearance - 0.20 * S);
        const sx = ladderX + t * 0.15 * S;
        makeStrutBetween(`side_ladder_rung_${step + 1}`, [sx, sy, ladderZ0], [sx, sy, ladderZ1], 0.013 * S, matSteel, { parent: chassisPivot });
    }

    const extGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.40 * S], [0.052 * S, 0.48 * S], [0.025 * S, 0.52 * S], [0, 0.52 * S]], 10);
    for (const [eIdx, ez] of [bayZ - 0.14 * S, bayZ + 0.14 * S].entries()) {
        const ext = makeMesh(`fire_extinguisher_${eIdx + 1}`, extGeo, matSafetyRed);
        ext.position.set(-(L.width * 0.5 - 0.08 * S), L.groundClearance + 0.14 * S, ez);
        chassisPivot.add(ext);
    }
    extGeo.dispose();

    const exhaustStack = makeMesh('cab_exhaust_stack', makeTaperedTube([
        [-0.78 * S, L.chassisBeltY - 0.04 * S, L.cabRearZ - 0.09 * S],
        [-0.78 * S, L.cabRoofY + 0.02 * S, L.cabRearZ - 0.09 * S],
        [-0.86 * S, L.cabRoofY + 0.16 * S, L.cabRearZ - 0.14 * S]
    ], [0.052 * S, 0.048 * S, 0.046 * S], 10, 8), matChrome);
    chassisPivot.add(exhaustStack);

    // 5. Rear Pump Cabinet + Openable Service Hatch
    const rearDeckCenterZ = -L.halfLen + L.rearDeckLen * 0.5;
    const rearCabinet = makeMesh('rear_pump_cabinet', makeRecessedPanel(1.36 * S, 0.58 * S, 0.44 * S, 0.045 * S, 0.16 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    rearCabinet.position.set(0, L.chassisBeltY + 0.30 * S, rearDeckCenterZ + 0.04 * S);
    chassisPivot.add(rearCabinet);

    const hatchPivot = markNamedPart(mountPivotAtLocal('pump_hatch_pivot', chassisPivot, [0, L.chassisBeltY + 0.56 * S, -L.halfLen + 0.04 * S], {
        role: 'service_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'pump_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const hatchLid = makeMesh('rear_pump_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.48 * S, 0.05 * S, 0.014 * S, 1, 2.5)), matCab);
    hatchLid.position.set(0, -0.24 * S, -0.02 * S);
    const hatchHandle = makeMesh('rear_pump_hatch_handle', makeRoundedBox(0.24 * S, 0.04 * S, 0.045 * S, 0.01 * S, 1, 2.4), matChrome);
    hatchHandle.position.set(0, -0.40 * S, -0.055 * S);
    hatchOffset.add(hatchLid, hatchHandle);

    // 6. Structure Knob: Articulated Under-Wing Refueling Boom + Telescoping Hydraulic Piston
    let boomPivot = null;
    let boomOffset = null;
    let boomTelePivot = null;
    let nozzleSocketParent = chassisPivot;
    let nozzleSocketPos = [L.width * 0.5 + 0.06 * S, L.groundClearance + 0.36 * S, reelZ];

    if (hasRefuelBoom) {
        const pedY = L.chassisBeltY + 0.58 * S;
        const pedZ = L.tankRearZ - 0.12 * S;
        const boomPedestal = makeMesh('refuel_boom_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.42 * S, 0.025 * S, 2, 2.5)), matSteel);
        boomPedestal.position.set(0, pedY + 0.18 * S, pedZ);
        chassisPivot.add(boomPedestal);

        boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, pedY + 0.36 * S, pedZ], {
            role: 'refuel_boom_pitch', axes: ['x'], limitsDeg: { x: [-48, 6] }, defaultOpenRatio: openAmount
        }));
        boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.52, 0, 0] });

        const boomLen = 1.48 * S;
        const boomArm = makeMesh('refuel_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, boomLen, 0.024 * S, 2, 2.5)), matStripe);
        boomArm.position.set(0, 0.08 * S, boomLen * 0.44);
        const boomPipe = makeMesh('refuel_boom_pipe', makeTaperedTube([
            [0.14 * S, 0.06 * S, 0.05 * S], [0.14 * S, 0.06 * S, boomLen * 0.88]
        ], 0.042 * S, 8, 8), matChrome);
        boomOffset.add(boomArm, boomPipe);

        // Coupled Hydraulic Actuator (look_at_pair) bridging pedestal to articulated boom
        buildTelescopingPiston(
            'boom_lift_piston',
            chassisPivot, [0, pedY + 0.06 * S, pedZ + 0.28 * S],
            boomOffset, [0, -0.02 * S, 0.72 * S],
            [0.048 * S, 0.028 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );

        boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0.08 * S, boomLen * 0.88], {
            role: 'boom_extension', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, 0.65 * S] }, defaultOpenRatio: openAmount
        }));
        const teleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, openAmount * 0.48 * S] });
        const teleTube = makeMesh('refuel_boom_tele_tube', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.72 * S, 0.018 * S, 1, 2.5)), matSteel);
        teleTube.position.set(0, 0, 0.22 * S);
        const nozzleHead = makeMesh('refuel_nozzle_coupler', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.105 * S, 0.08 * S], [0.082 * S, 0.22 * S], [0.068 * S, 0.26 * S], [0, 0.26 * S]
        ], 12), matBrass);
        nozzleHead.position.set(0, 0.08 * S, 0.56 * S);
        teleOffset.add(teleTube, nozzleHead);

        nozzleSocketParent = boomTelePivot;
        nozzleSocketPos = [0, 0.34 * S, 0.56 * S + openAmount * 0.48 * S];
    } else {
        const rearDeckCap = makeMesh('rear_low_profile_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.16 * S, 0.34 * S, 0.02 * S, 1, 2.5)), matSteel);
        rearDeckCap.position.set(0, L.chassisBeltY + 0.64 * S, L.tankRearZ - 0.14 * S);
        chassisPivot.add(rearDeckCap);
    }

    // 7. Three Axles (Front Steer + Tandem Rear Bogie) & Radial-AO Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleDefs = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleDefs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const wheelHost = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, wheelHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.doorBotY + 0.34 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('fuel_nozzle', nozzleSocketParent, nozzleSocketPos, [0, 0, 0], {
        accepts: ['pipe_port', 'vfx_muzzle']
    });
    addSocket('rear_hose_port', chassisPivot, [0, L.chassisBeltY + 0.28 * S, -L.halfLen - 0.06 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(chassisPivot, { name: 'col_fuel_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (hasRefuelBoom && boomPivot && boomOffset) {
        addAutoCollider(boomOffset, { name: 'col_refuel_boom', type: 'box', parentNode: boomPivot, layer: 'vehicle' });
    }

    const tandemMidZ = (L.midAxleZ + L.rearAxleZ) * 0.5;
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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - tandemMidZ).toFixed(4))
        }
    });
}