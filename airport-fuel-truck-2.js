// Asset: airport_fuel_truck | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Faces +Z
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
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'fuel_dispenser'],
    sceneTags: ['vehicle', 'truck', 'airport', 'fuel_tanker', 'ground_support', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_amber', options: ['aviation_amber', 'jet_white', 'tarmac_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aviation Amber 6x4', values: { colorway: 'aviation_amber', accentColor: '', chassisLength: 5.4, axleCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Apron 4x2', values: { colorway: 'jet_white', accentColor: '', chassisLength: 4.8, axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Refueler Active', values: { colorway: 'aviation_amber', accentColor: '', chassisLength: 6.2, axleCount: 3, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Tarmac Duty', values: { colorway: 'tarmac_red', accentColor: '#FF9E2C', chassisLength: 5.2, axleCount: 3, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jet White Service', values: { colorway: 'jet_white', accentColor: '#00E5FF', chassisLength: 5.0, axleCount: 2, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_pushback_tug', 'airport_boarding_stairs', 'airport_runway_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_amber', 'jet_white', 'tarmac_red'], 'aviation_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.2, 5.4);
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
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
        aviation_amber: { cab: '#E5A122', tank: '#DDE4EC', stripe: '#D93B3B', trim: '#282E38', rim: '#B8C4D0', caliper: '#D93B3B', beacon: '#FF9E2C' },
        jet_white: { cab: '#EEF5FB', tank: '#E2E9F0', stripe: '#2F6FD6', trim: '#242A34', rim: '#C2CDD8', caliper: '#2F6FD6', beacon: '#FF9E2C' },
        tarmac_red: { cab: '#C93B4B', tank: '#D8E0E8', stripe: '#E5A122', trim: '#232832', rim: '#B8C4D0', caliper: '#E5A122', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = chassisLength * S;
    const halfLen = len * 0.5;
    const rWheel = 0.44 * S;
    const cabFrontZ = halfLen;
    const cabRearZ = cabFrontZ - 1.54 * S;
    const pumpRearZ = cabRearZ - 0.62 * S;
    const tankFrontZ = pumpRearZ - 0.04 * S;
    const tankRearZ = -halfLen + 0.24 * S;
    const frontAxleZ = cabFrontZ - 1.00 * S;
    const rearAxle1Z = axleCount === 3 ? -halfLen + 1.92 * S : -halfLen + 1.24 * S;
    const rearAxle2Z = axleCount === 3 ? -halfLen + 0.86 * S : rearAxle1Z;

    const L = strictLayout({
        S, length: len, halfLen, width: 2.18 * S, groundClearance: 0.30 * S,
        deckY: 1.04 * S, doorBotY: rWheel * 2 + 0.08 * S, beltlineY: 1.48 * S, roofY: 2.26 * S,
        rWheel, tireW: 0.30 * S, trackHalfW: 0.92 * S,
        cabFrontZ, cabRearZ, doorFrontZ: cabFrontZ - 0.16 * S, doorRearZ: cabRearZ + 0.14 * S,
        pumpRearZ, tankFrontZ, tankRearZ, tankLen: tankFrontZ - tankRearZ,
        tankRx: 0.86 * S, tankRy: 0.64 * S, tankCenterY: 1.04 * S + 0.64 * S + 0.12 * S,
        frontAxleZ, rearAxle1Z, rearAxle2Z, axleCount
    });

    const matCab = makeMat('mat_truck_cab', 'primary_surface', {
        color: pal.cab, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.72, weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_truck_tank', 'metal_hardware', {
        color: pal.tank, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.88, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_truck_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.34, metalness: 0.08
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#8E99A8', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matHose = makeMat('mat_truck_hose', 'secondary_trim', {
        color: '#22262E', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.42, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalTankSide = makeCanvasDecal('decal_jet_a1_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(10, h * 0.16, w - 20, h * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(10, h * 0.22, w - 20, h * 0.56);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('JET A-1', 36, h * 0.46, w * 0.56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AVIATION FUEL', 38, h * 0.70, w * 0.56);
        ctx.save();
        ctx.translate(w * 0.82, h * 0.50);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#D93B3B';
        ctx.fillRect(-44, -44, 88, 88);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.strokeRect(-38, -38, 76, 76);
        ctx.restore();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1863', w * 0.82, h * 0.52, 74);
    }, { width: 512, height: 256, roughness: 0.36 });

    const decalHazardRear = makeCanvasDecal('decal_hazard_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5A122';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i + 32 - h * 0.6, h);
            ctx.lineTo(i - h * 0.6, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx.fillStyle = '#D93B3B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO SMOKING', w * 0.5, h * 0.42, w * 0.50);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FLAMMABLE 1863', w * 0.5, h * 0.70, w * 0.50);
    }, { width: 512, height: 192, roughness: 0.42 });

    const decalFrontUnit = makeCanvasDecal('decal_front_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#E5A122';
        ctx.lineWidth = 8;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AVFUEL  07', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 128, roughness: 0.38 });

    const decalRoofNum = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 256, roughness: 0.42 });

    const decalGauge = makeCanvasDecal('decal_pump_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F4F7FA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.strokeStyle = i >= 8 ? '#D93B3B' : '#1E242E';
            ctx.lineWidth = 6;
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.46, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.cab);
        if (matByName.mat_truck_tank) matByName.mat_truck_tank.color.set(p.tank);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesSpec = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
        { z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
    ];
    if (L.axleCount === 3) {
        axlesSpec.push({ z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW });
    }

    const frameGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.deckY,
        hoodSlopeDrop: 0, trunkSlopeDrop: 0, hoodLength: 0.2 * S, trunkLength: 0.2 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesSpec
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', frameGeo, matTrim)));
    frameGeo.dispose();

    const cabLowerH = L.beltlineY - L.doorBotY;
    const cabLowerY = L.doorBotY + cabLowerH * 0.5;
    const cabCore = makeMesh('cab_lower_core', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.34 * S, cabLowerH, L.cabFrontZ - L.cabRearZ - 0.04 * S, 0.02 * S, 2, 2.4)), matCab);
    cabCore.position.set(0, cabLowerY, (L.cabFrontZ + L.cabRearZ) * 0.5);
    const cabNoseH = L.beltlineY - L.groundClearance - 0.14 * S;
    const cabNose = makeMesh('cab_front_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.width, cabNoseH, 0.22 * S, 0.032 * S, 2, 2.4)), matCab);
    cabNose.position.set(0, L.groundClearance + 0.14 * S + cabNoseH * 0.5, L.cabFrontZ - 0.11 * S);
    const cabRearWall = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width, cabLowerH, 0.18 * S, 0.024 * S, 2, 2.4)), matCab);
    cabRearWall.position.set(0, cabLowerY, L.cabRearZ + 0.09 * S);
    chassisPivot.add(cabCore, cabNose, cabRearWall);

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.26 * S, 0.024 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.cabFrontZ + 0.04 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.66, 0.36 * S, 0.08 * S, 0.028 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.58 * S, L.cabFrontZ - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.22 * S, 0.020 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.halfLen - 0.03 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    mountSurfaceDecal('decal_front_badge', cabNose, decalFrontUnit, [0.96 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0.30 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_rear_chevron', rearBumper, decalHazardRear, [L.width * 0.86, 0.20 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.48, roofHalfW: L.width * 0.43,
        frontBotZ: L.cabFrontZ - 0.04 * S, frontTopZ: L.cabFrontZ - 0.26 * S,
        rearBotZ: L.cabRearZ + 0.02 * S, rearTopZ: L.cabRearZ + 0.08 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });

        const step = makeMesh(`cab_step_${side}`, makeRoundedBox(0.14 * S, 0.05 * S, 0.42 * S, 0.01 * S, 1, 2.4), matSteel);
        step.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.20 * S, L.cabFrontZ - 0.34 * S);
        chassisPivot.add(step);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.94, groundClearance: L.doorBotY - 0.12 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ - 0.10 * S, hudColor: beaconHex
    }, { trim: matTrim });

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.92 * S, 0.055 * S, 0.24 * S, 0.012 * S, 2, 2.4), matTrim);
    beaconBase.position.set(0, L.roofY + 0.032 * S, L.cabFrontZ - 0.54 * S);
    const beaconBar = makeMesh('roof_beacon_bar', makeRoundedBox(0.84 * S, 0.11 * S, 0.19 * S, 0.024 * S, 2, 2.4), matBeacon, false);
    beaconBar.position.set(0, L.roofY + 0.105 * S, L.cabFrontZ - 0.54 * S);
    const acPod = makeMesh('cab_roof_ac_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 0.48 * S, 0.026 * S, 2, 2.4)), matTank);
    acPod.position.set(0.18 * S, L.roofY + 0.055 * S, L.cabRearZ + 0.38 * S);
    chassisPivot.add(beaconBase, beaconBar, acPod);

    mountSurfaceDecal('decal_roof_07', gh.roofMesh, decalRoofNum, [0.44 * S, 0.44 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [-0.36 * S, 0.20 * S], conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, L.cabFrontZ + 0.004 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, L.cabFrontZ + 0.024 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.42 * S, -L.halfLen + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.42 * S, -L.halfLen - 0.016 * S);
        const workLight = makeMesh(`cab_worklight_${tag}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.06 * S, 0.012 * S, 1, 2.4), matHeadlight, false);
        workLight.position.set(sgn * 0.66 * S, L.roofY - 0.06 * S, L.cabRearZ - 0.02 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, workLight);
    }

    const pumpCenterZ = (L.cabRearZ - 0.04 * S + L.pumpRearZ) * 0.5;
    const pumpH = 0.86 * S;
    const pumpBox = makeMesh('pump_cabinet_body', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, pumpH, 0.56 * S, 0.024 * S, 2, 2.4)), matCab);
    pumpBox.position.set(0, L.deckY + pumpH * 0.5 - 0.02 * S, pumpCenterZ);
    const pumpBayL = makeMesh('pump_bay_l', makeRecessedPanel(0.12 * S, 0.58 * S, 0.42 * S, 0.03 * S, 0.06 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    pumpBayL.position.set(L.width * 0.44, L.deckY + pumpH * 0.48, pumpCenterZ);
    const pumpBayR = makeMesh('pump_bay_r', makeRecessedPanel(0.12 * S, 0.58 * S, 0.42 * S, 0.03 * S, 0.06 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    pumpBayR.position.set(-L.width * 0.44, L.deckY + pumpH * 0.48, pumpCenterZ);
    chassisPivot.add(pumpBox, pumpBayL, pumpBayR);

    const gaugeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0, 0.045 * S]], 16);
    gaugeGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = makeMesh('pump_pressure_gauge', gaugeGeo, matBrass);
    gaugeBody.position.set(L.width * 0.44 + 0.02 * S, L.deckY + pumpH * 0.62, pumpCenterZ + 0.08 * S);
    chassisPivot.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('decal_gauge_face', gaugeBody, decalGauge, [0.16 * S, 0.16 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004
    });

    for (let i = 0; i < 2; i++) {
        const valveZ = pumpCenterZ - 0.10 * S + i * 0.16 * S;
        const pipe = makeStrutBetween(`manifold_pipe_${i}`, [L.width * 0.36, L.deckY + 0.24 * S, valveZ], [L.width * 0.51, L.deckY + 0.24 * S, valveZ], 0.032 * S, matBrass, { parent: chassisPivot });
        const wheelValve = makeMesh(`manifold_valve_${i}`, new THREE.TorusGeometry(0.055 * S, 0.012 * S, 6, 12), matStripe);
        wheelValve.rotation.y = Math.PI * 0.5;
        wheelValve.position.set(L.width * 0.52, L.deckY + 0.24 * S, valveZ);
        chassisPivot.add(pipe, wheelValve);
    }

    const reelGeo = makeLatheProfile([[0, -0.11 * S], [0.24 * S, -0.11 * S], [0.24 * S, -0.08 * S], [0.18 * S, -0.08 * S], [0.18 * S, 0.08 * S], [0.24 * S, 0.08 * S], [0.24 * S, 0.11 * S], [0, 0.11 * S]], 16);
    reelGeo.rotateZ(Math.PI * 0.5);
    const hoseReel = makeMesh('side_hose_reel', reelGeo, matHose);
    hoseReel.position.set(-L.width * 0.48, L.deckY + 0.42 * S, pumpCenterZ);
    chassisPivot.add(hoseReel);
    reelGeo.dispose();

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.deckY + pumpH - 0.04 * S, pumpCenterZ], {
        role: 'refuel_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }, defaultOpenRatio: openAmount
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.72, 0, 0] });
    const boomBase = makeMesh('boom_swivel_base', makeRoundedBox(0.32 * S, 0.16 * S, 0.28 * S, 0.02 * S, 2, 2.4), matSteel);
    boomBase.position.set(0, 0.04 * S, 0);
    const boomArm = makeMesh('refuel_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 1.18 * S, 0.02 * S, 2, 2.4)), matCab);
    boomArm.position.set(0, 0.10 * S, -0.52 * S);
    const nozzleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.16 * S], [0.036 * S, 0.22 * S], [0.036 * S, 0.34 * S], [0, 0.34 * S]], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const boomNozzle = makeMesh('refuel_nozzle', nozzleGeo, matBrass);
    boomNozzle.position.set(0, 0.10 * S, -1.08 * S);
    boomOffset.add(boomBase, boomArm, boomNozzle);
    nozzleGeo.dispose();

    buildTelescopingPiston(
        'boom_lift_piston',
        chassisPivot, [0.22 * S, L.deckY + 0.32 * S, pumpCenterZ - 0.14 * S],
        boomOffset, [0.22 * S, 0.08 * S, -0.44 * S],
        [0.032 * S, 0.020 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const halfTank = L.tankLen * 0.5;
    const tankProfile = [
        [0, -halfTank],
        [L.tankRx * 0.58, -halfTank + 0.04 * S],
        [L.tankRx * 0.90, -halfTank + 0.14 * S],
        [L.tankRx, -halfTank + 0.28 * S],
        [L.tankRx, halfTank - 0.28 * S],
        [L.tankRx * 0.90, halfTank - 0.14 * S],
        [L.tankRx * 0.58, halfTank - 0.04 * S],
        [0, halfTank]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 24, [1, 1, L.tankRy / L.tankRx], 45);
    tankGeo.rotateX(Math.PI * 0.5);
    const tankCenterZ = (L.tankFrontZ + L.tankRearZ) * 0.5;
    const tankMesh = markNamedPart(makeMesh('fuel_tank_vessel', tankGeo, matTank));
    tankMesh.position.set(0, L.tankCenterY, tankCenterZ);
    chassisPivot.add(tankMesh);
    tankGeo.dispose();

    const liveryW = Math.min(L.tankLen * 0.68, 2.05 * S);
    const liveryH = L.tankRy * 0.82;
    mountSurfaceDecal('decal_tank_l', tankMesh, decalTankSide, [liveryW, liveryH], {
        face: '+x', surfaceOffset: 0.006, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_tank_r', tankMesh, decalTankSide, [liveryW, liveryH], {
        face: '-x', surfaceOffset: 0.006, conformToSurface: 'auto'
    });

    const ringGeo = makeLatheProfile([
        [L.tankRx - 0.01 * S, -0.04 * S],
        [L.tankRx + 0.024 * S, -0.032 * S],
        [L.tankRx + 0.024 * S, 0.032 * S],
        [L.tankRx - 0.01 * S, 0.04 * S]
    ], 24, [1, 1, L.tankRy / L.tankRx]);
    ringGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zFrac] of [-0.30, 0.0, 0.30].entries()) {
        const zPos = tankCenterZ + zFrac * L.tankLen;
        const ring = makeMesh(`tank_baffle_ring_${idx}`, ringGeo, matStripe);
        ring.position.set(0, L.tankCenterY, zPos);
        const cradle = makeMesh(`tank_cradle_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.tankRx * 1.62, 0.32 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matTrim);
        cradle.position.set(0, L.deckY + 0.14 * S, zPos);
        chassisPivot.add(ring, cradle);
    }
    ringGeo.dispose();

    const catwalkY = L.tankCenterY + L.tankRy + 0.02 * S;
    const catwalkLen = L.tankLen * 0.78;
    const catwalk = makeMesh('tank_top_catwalk', makeRoundedBox(0.84 * S, 0.045 * S, catwalkLen, 0.01 * S, 1, 2.4), matSteel);
    catwalk.position.set(0, catwalkY, tankCenterZ);
    chassisPivot.add(catwalk);

    const hatchGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.065 * S], [0.18 * S, 0.095 * S], [0, 0.095 * S]], 14);
    for (const [idx, zFrac] of [-0.28, 0.0, 0.28].entries()) {
        const hatch = makeMesh(`tank_manhole_${idx}`, hatchGeo, matChrome);
        hatch.position.set(0, catwalkY + 0.015 * S, tankCenterZ + zFrac * L.tankLen);
        chassisPivot.add(hatch);
    }
    hatchGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * 0.44 * S;
        const railTopY = catwalkY + 0.24 * S;
        makeStrutBetween(`catwalk_rail_${tag}`, [rx, railTopY, tankCenterZ - catwalkLen * 0.46], [rx, railTopY, tankCenterZ + catwalkLen * 0.46], 0.018 * S, matCab, { parent: chassisPivot });
        for (const [pIdx, pFrac] of [-0.46, 0.0, 0.46].entries()) {
            const pz = tankCenterZ + pFrac * catwalkLen;
            makeStrutBetween(`catwalk_post_${tag}_${pIdx}`, [rx, catwalkY - 0.02 * S, pz], [rx, railTopY, pz], 0.016 * S, matCab, { parent: chassisPivot });
        }
    }

    const ladderZ = L.tankRearZ - 0.08 * S;
    const ladderX0 = -0.58 * S;
    const ladderX1 = -0.22 * S;
    makeStrutBetween('rear_ladder_rail_l', [ladderX0, L.groundClearance + 0.22 * S, ladderZ], [ladderX0, catwalkY + 0.14 * S, ladderZ + 0.12 * S], 0.018 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rear_ladder_rail_r', [ladderX1, L.groundClearance + 0.22 * S, ladderZ], [ladderX1, catwalkY + 0.14 * S, ladderZ + 0.12 * S], 0.018 * S, matSteel, { parent: chassisPivot });
    for (let r = 0; r < 6; r++) {
        const t = r / 5;
        const ry = L.groundClearance + 0.36 * S + t * (catwalkY - L.groundClearance - 0.36 * S);
        const rz = ladderZ + t * 0.11 * S;
        makeStrutBetween(`rear_ladder_rung_${r}`, [ladderX0, ry, rz], [ladderX1, ry, rz], 0.013 * S, matSteel, { parent: chassisPivot });
    }

    const groundReel = makeMesh('rear_grounding_reel', makeRoundedBox(0.24 * S, 0.24 * S, 0.18 * S, 0.02 * S, 1, 2.4), matCab);
    groundReel.position.set(0.68 * S, L.deckY - 0.16 * S, -L.halfLen + 0.10 * S);
    chassisPivot.add(groundReel);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleRows = [
        ['f', L.frontAxleZ, true],
        ['r1', L.rearAxle1Z, false]
    ];
    if (L.axleCount === 3) {
        axleRows.push(['r2', L.rearAxle2Z, false]);
    }
    for (const [axleTag, zPos, canSteer] of axleRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.doorBotY + 0.14 * S, L.cabFrontZ - 0.78 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', boomOffset, [0, 0.10 * S, -1.42 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port', 'vfx_muzzle']
    });

    addAutoCollider(chassisPivot, { name: 'col_fuel_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    const effectiveRearZ = L.axleCount === 3 ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - effectiveRearZ).toFixed(4))
        }
    });
}