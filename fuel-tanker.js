// Asset: fuel_tanker | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Heavy cab-over-engine pressurized fuel tanker with articulated doors, valve bay, and 2/3-axle tandem chassis.

export const meta = {
    id: 'fuel_tanker',
    name: 'Heavy Fuel Tanker',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'fuel_supply'],
    sceneTags: ['vehicle', 'truck', 'tanker', 'fuel', 'industrial', 'heavy_transport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'petro_crimson', options: ['petro_crimson', 'aviation_amber', 'industrial_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.2, step: 0.4 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Petro Crimson 6x4', values: { colorway: 'petro_crimson', accentColor: '', chassisLength: 6.4, axleCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4x2 Refueler', values: { colorway: 'aviation_amber', accentColor: '', chassisLength: 5.6, axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tanker Open', values: { colorway: 'petro_crimson', accentColor: '', chassisLength: 7.2, axleCount: 3, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Depot Hauler', values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', chassisLength: 6.8, axleCount: 3, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Airport Bowser Open', values: { colorway: 'aviation_amber', accentColor: '#00E5FF', chassisLength: 6.0, axleCount: 2, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cargo_flatbed_truck', 'highway_fuel_station', 'hazard_oil_drum_pallet', 'port_forklift_loader'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['petro_crimson', 'aviation_amber', 'industrial_steel'], 'petro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.6, 7.2, 6.4);
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        petro_crimson: { cab: '#C93B4B', tank: '#DDE5EC', stripe: '#C93B4B', trim: '#2B313B', rim: '#C4CFD9', caliper: '#D4A24C', beacon: '#FF9E2C' },
        aviation_amber: { cab: '#E09F24', tank: '#EEF3F7', stripe: '#253142', rim: '#B8C4D0', caliper: '#C93B4B', beacon: '#FF9E2C' },
        industrial_steel: { cab: '#3A4656', tank: '#B8C4D0', stripe: '#E07A22', rim: '#9BA6B2', caliper: '#FF9E2C', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.petro_crimson;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const lenScaled = chassisLength * S;
    const cabFrontZVal = lenScaled * 0.5 - 0.04 * S;
    const cabLenVal = 1.78 * S;
    const cabRearZVal = cabFrontZVal - cabLenVal;
    const rearAxleZVal = -lenScaled * 0.5 + 0.98 * S;
    const tankRearZVal = -lenScaled * 0.5 + 0.24 * S;
    const tankFrontZVal = cabRearZVal - 0.26 * S;
    const frameTopYVal = 0.96 * S;
    const rTankYVal = 0.84 * S;

    const L = strictLayout({
        S,
        length: lenScaled,
        width: 2.28 * S,
        cabWidth: 2.18 * S,
        groundClearance: 0.38 * S,
        frameTopY: frameTopYVal,
        doorBotY: 1.06 * S,
        beltlineY: 1.72 * S,
        roofY: 2.52 * S,
        rWheel: 0.48 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ: lenScaled * 0.5 - 1.18 * S,
        midAxleZ: rearAxleZVal + 1.14 * S,
        rearAxleZ: rearAxleZVal,
        cabFrontZ: cabFrontZVal,
        cabRearZ: cabRearZVal,
        doorFrontZ: cabFrontZVal - 0.24 * S,
        doorRearZ: cabRearZVal + 0.28 * S,
        tankFrontZ: tankFrontZVal,
        tankRearZ: tankRearZVal,
        tankLen: tankFrontZVal - tankRearZVal,
        tankCenterZ: (tankFrontZVal + tankRearZVal) * 0.5,
        rTankX: 1.04 * S,
        rTankY: rTankYVal,
        tankCenterY: frameTopYVal + 0.16 * S + rTankYVal,
        axleCount
    });

    const matCab = makeMat('mat_tanker_cab', 'primary_surface', {
        color: pal.cab, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72, weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_tanker_barrel', 'metal_hardware', {
        color: pal.tank, roughness: 0.22, metalness: 0.52, hdrMetalness: 0.88, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_tanker_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.32, metalness: 0.12
    });
    const matTrim = makeMat('mat_tanker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'metal'
    });
    const matChrome = makeMat('mat_tanker_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_tanker_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_tanker_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tanker_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tanker_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tanker_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tanker_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tanker_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tanker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tanker_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_tanker_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.22, w, h * 0.56);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.14, w, h * 0.06);
        ctx.fillRect(0, h * 0.80, w, h * 0.06);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLAMMABLE FUEL', 28, h * 0.50, w * 0.62);
        const cx = w * 0.84;
        const cy = h * 0.50;
        const dr = h * 0.36;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#E63946';
        ctx.fillRect(-dr * 0.72, -dr * 0.72, dr * 1.44, dr * 1.44);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.strokeRect(-dr * 0.64, -dr * 0.64, dr * 1.28, dr * 1.28);
        ctx.restore();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1203', cx, cy + 4, dr * 1.1);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.06 });

    const matHazmatRear = makeCanvasDecal('mat_tanker_hazmat_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.34;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#D92B3A';
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.strokeRect(-r * 0.88, -r * 0.88, r * 1.76, r * 1.76);
        ctx.restore();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1203', cx, cy - 8, w * 0.52);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CLASS 3', cx, cy + 44, w * 0.44);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.04 });

    const matChevron = makeCanvasDecal('mat_tanker_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D92B3A';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 32, 0);
            ctx.lineTo(x + 32 + h * 0.6, h);
            ctx.lineTo(x + h * 0.6, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 64, roughness: 0.42, metalness: 0.04, transparent: false });

    const matGauge = makeCanvasDecal('mat_tanker_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F4F7FA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313B';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#D92B3A' : '#2B313B';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.65, cy + Math.sin(ang) * r * 0.65);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D92B3A';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.46, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#2B313B';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.petro_crimson;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tanker_cab) matByName.mat_tanker_cab.color.set(p.cab);
        if (matByName.mat_tanker_barrel) matByName.mat_tanker_barrel.color.set(p.tank);
        if (matByName.mat_tanker_stripe) matByName.mat_tanker_stripe.color.set(p.stripe);
        if (matByName.mat_tanker_trim) matByName.mat_tanker_trim.color.set(p.trim);
        if (matByName.mat_tanker_rim) matByName.mat_tanker_rim.color.set(p.rim);
        if (matByName.mat_tanker_caliper) matByName.mat_tanker_caliper.color.set(p.caliper);
        if (matByName.mat_tanker_beacon) {
            matByName.mat_tanker_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tanker_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_tanker_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
    ];
    if (L.axleCount === 3) {
        axleSpecs.splice(1, 0, { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW });
    }

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width * 0.94,
        groundClearance: L.groundClearance,
        beltlineY: L.frameTopY,
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.0,
        axles: axleSpecs
    });
    chassisPivot.add(markNamedPart(makeMesh('tanker_lower_frame', chassisGeo, matTrim)));
    chassisGeo.dispose();

    const cabFloor = makeMesh('cab_floor_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 0.96, 0.14 * S, L.cabFrontZ - L.cabRearZ, 0.02 * S, 2, 2.4)), matTrim);
    cabFloor.position.set(0, L.frameTopY + 0.05 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    const cabFrontBlockLen = L.cabFrontZ - L.doorFrontZ;
    const cabFrontLower = makeMesh('cab_front_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth, L.beltlineY - L.doorBotY + 0.06 * S, cabFrontBlockLen + 0.06 * S, 0.04 * S, 2, 2.3)), matCab);
    cabFrontLower.position.set(0, (L.beltlineY + L.doorBotY) * 0.5, L.doorFrontZ + cabFrontBlockLen * 0.5 - 0.02 * S);
    const cabRearBlockLen = L.doorRearZ - L.cabRearZ;
    const cabRearBulkhead = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth, L.beltlineY - L.doorBotY + 0.06 * S, cabRearBlockLen + 0.04 * S, 0.035 * S, 2, 2.3)), matCab);
    cabRearBulkhead.position.set(0, (L.beltlineY + L.doorBotY) * 0.5, L.cabRearZ + cabRearBlockLen * 0.5);
    chassisPivot.add(cabFloor, cabFrontLower, cabRearBulkhead);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabWidth * 0.48,
        roofHalfW: L.cabWidth * 0.43,
        frontBotZ: L.cabFrontZ - 0.04 * S,
        frontTopZ: L.cabFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh,
            doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY,
            bodyHalfW: L.cabWidth * 0.5, recessDepth: 0.16 * S, openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabWidth, groundClearance: L.frameTopY + 0.04 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.12 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.04 * S);
    const radGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.cabWidth * 0.62, 0.44 * S, 0.08 * S, 0.03 * S, 0.045 * S, 0.01 * S), matTrim);
    radGrille.position.set(0, L.doorBotY + 0.32 * S, L.cabFrontZ + 0.01 * S);
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 0.90, 0.08 * S, 0.24 * S, 0.016 * S, 2, 2.4)), matTrim);
    sunVisor.position.set(0, L.roofY - 0.04 * S, L.cabFrontZ - 0.12 * S);
    sunVisor.rotation.x = 0.16;
    chassisPivot.add(frontBumper, radGrille, sunVisor);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.cabWidth * 0.54, 0.032 * S, 0.03 * S, 0.008 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.doorBotY + (0.20 + i * 0.12) * S, L.cabFrontZ + 0.025 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.frameTopY + 0.18 * S, L.cabFrontZ + 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.024 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.frameTopY + 0.18 * S, L.cabFrontZ + 0.034 * S);
        const marker = makeMesh(`cab_marker_${tag}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBeacon, false);
        marker.position.set(sgn * 0.68 * S, L.roofY + 0.04 * S, L.cabFrontZ - 0.24 * S);
        const stepBox = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.16 * S, 0.05 * S, 0.42 * S, 0.01 * S, 1, 2.4), matChrome);
        stepBox.position.set(sgn * (L.width * 0.49), L.groundClearance + 0.12 * S, L.cabRearZ + 0.18 * S);
        chassisPivot.add(hlBezel, hlLens, marker, stepBox);
    }

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0.48 * S, L.roofY + 0.03 * S, L.cabRearZ + 0.62 * S], {
        role: 'vfx_spinner', axes: ['y'], idleMotion: { spinRpm: 90, spinAxis: 'y' }
    }));
    const beaconBase = makeMesh('beacon_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.09 * S, 0.05 * S], [0, 0.05 * S]], 12), matTrim);
    const beaconDome = makeMesh('beacon_dome', makeLatheProfile([[0, 0.045 * S], [0.075 * S, 0.045 * S], [0.072 * S, 0.14 * S], [0.048 * S, 0.18 * S], [0, 0.19 * S]], 12), matBeacon, false);
    beaconPivot.add(beaconBase, beaconDome);

    const hornGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.24 * S], [0.068 * S, 0.36 * S], [0.056 * S, 0.36 * S], [0, 0.26 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const horn = makeMesh(`air_horn_${i}`, hornGeo, matChrome);
        horn.position.set((-0.42 - i * 0.15) * S, L.roofY + 0.075 * S, L.cabRearZ + 0.56 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    const domeCapLen = 0.34 * S;
    const halfTank = L.tankLen * 0.5;
    const barrelHalf = Math.max(0.4 * S, halfTank - domeCapLen);
    const tankProfile = [
        [0, -halfTank],
        [0.42, -halfTank + domeCapLen * 0.14],
        [0.78, -halfTank + domeCapLen * 0.44],
        [0.96, -halfTank + domeCapLen * 0.78],
        [1.0, -barrelHalf],
        [1.0, barrelHalf],
        [0.96, halfTank - domeCapLen * 0.78],
        [0.78, halfTank - domeCapLen * 0.44],
        [0.42, halfTank - domeCapLen * 0.14],
        [0, halfTank]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 28, [L.rTankX, 1.0, L.rTankY]);
    tankGeo.rotateX(Math.PI * 0.5);
    const tankBarrel = markNamedPart(makeMesh('fuel_tank_barrel', tankGeo, matTank));
    tankBarrel.position.set(0, L.tankCenterY, L.tankCenterZ);
    chassisPivot.add(tankBarrel);
    tankGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0.99, -0.055 * S], [1.022, -0.048 * S], [1.022, 0.048 * S], [0.99, 0.055 * S]
    ], 24, [L.rTankX, 1.0, L.rTankY]);
    bandGeo.rotateX(Math.PI * 0.5);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.32 * S, 0.24 * S, 0.025 * S, 2, 2.4));
    const bolsterCount = L.axleCount === 3 ? 4 : 3;
    for (let i = 0; i < bolsterCount; i++) {
        const u = bolsterCount > 1 ? i / (bolsterCount - 1) : 0.5;
        const bz = L.tankRearZ + domeCapLen + 0.18 * S + u * (L.tankLen - (domeCapLen + 0.18 * S) * 2);
        const band = makeMesh(`tank_stiffener_ring_${i}`, bandGeo, matStripe);
        band.position.set(0, L.tankCenterY, bz);
        const saddle = makeMesh(`tank_bolster_saddle_${i}`, saddleGeo, matTrim);
        saddle.position.set(0, L.frameTopY + 0.12 * S, bz);
        chassisPivot.add(band, saddle);
    }
    bandGeo.dispose();
    saddleGeo.dispose();

    const liveryLen = Math.min(L.tankLen * 0.62, 2.6 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plaque = makeMesh(`tank_livery_plaque_${tag}`, makeRoundedBox(0.036 * S, 0.56 * S, liveryLen, 0.01 * S, 1, 2.4), matTank);
        plaque.position.set(sgn * (L.rTankX + 0.008 * S), L.tankCenterY, L.tankCenterZ);
        chassisPivot.add(plaque);
        mountSurfaceDecal(`tank_livery_decal_${tag}`, plaque, matSideLivery, [liveryLen * 0.94, 0.50 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S
        });
    }

    const rearPlacardPlate = makeMesh('rear_hazmat_plate', makeRoundedBox(0.56 * S, 0.56 * S, 0.04 * S, 0.012 * S, 1, 2.4), matTank);
    rearPlacardPlate.position.set(-0.24 * S, L.tankCenterY - 0.04 * S, L.tankRearZ + 0.02 * S);
    chassisPivot.add(rearPlacardPlate);
    mountSurfaceDecal('rear_hazmat_decal', rearPlacardPlate, matHazmatRear, [0.48 * S, 0.48 * S], {
        face: '-z', surfaceOffset: 0.005 * S
    });

    const tankTopY = L.tankCenterY + L.rTankY;
    const catwalkLen = L.tankLen - domeCapLen * 1.6;
    const catwalk = makeMesh('tank_top_catwalk', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.055 * S, catwalkLen, 0.012 * S, 2, 2.4)), matTrim);
    catwalk.position.set(0, tankTopY + 0.015 * S, L.tankCenterZ);
    chassisPivot.add(catwalk);

    const hatchGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.11 * S], [0.18 * S, 0.15 * S], [0, 0.16 * S]], 14);
    for (let i = 0; i < 3; i++) {
        const hz = L.tankCenterZ + (i - 1) * (catwalkLen * 0.30);
        const hatch = makeMesh(`tank_manhole_hatch_${i}`, hatchGeo, matChrome);
        hatch.position.set(0, tankTopY + 0.02 * S, hz);
        const capClamp = makeMesh(`tank_hatch_clamp_${i}`, makeRoundedBox(0.36 * S, 0.036 * S, 0.06 * S, 0.01 * S, 1, 2.4), matBrass);
        capClamp.position.set(0, tankTopY + 0.175 * S, hz);
        chassisPivot.add(hatch, capClamp);
    }
    hatchGeo.dispose();

    const railH = 0.24 * S;
    const railHalfZ = catwalkLen * 0.46;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * 0.35 * S;
        makeStrutBetween(`catwalk_rail_top_${tag}`, [rx, tankTopY + railH, L.tankCenterZ - railHalfZ], [rx, tankTopY + railH, L.tankCenterZ + railHalfZ], 0.018 * S, matChrome, { parent: chassisPivot });
        for (let p = 0; p < 4; p++) {
            const pz = L.tankCenterZ - railHalfZ + (p / 3) * (railHalfZ * 2);
            makeStrutBetween(`catwalk_post_${tag}_${p}`, [rx, tankTopY + 0.02 * S, pz], [rx, tankTopY + railH, pz], 0.015 * S, matChrome, { parent: chassisPivot });
        }
    }

    const ladderX = 0.46 * S;
    const ladderZ = L.tankRearZ - 0.06 * S;
    const ladderBotY = L.frameTopY + 0.06 * S;
    const ladderTopY = tankTopY + 0.22 * S;
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, ladderBotY, ladderZ], [ladderX + dx, ladderTopY, ladderZ + 0.14 * S], 0.018 * S, matChrome, { parent: chassisPivot });
    }
    for (let r = 0; r < 6; r++) {
        const t = (r + 0.5) / 6;
        const ry = ladderBotY + t * (ladderTopY - ladderBotY);
        const rz = ladderZ + t * 0.14 * S;
        makeStrutBetween(`rear_ladder_rung_${r}`, [ladderX - 0.16 * S, ry, rz], [ladderX + 0.16 * S, ry, rz], 0.013 * S, matChrome, { parent: chassisPivot });
    }

    const stackX = -(L.cabWidth * 0.5 + 0.07 * S);
    const stackZ = L.cabRearZ - 0.12 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 1.56 * S], [0.082 * S, 1.78 * S], [0.052 * S, 1.78 * S], [0, 1.56 * S]
    ], 12);
    const exhaustStack = makeMesh('exhaust_vertical_stack', stackGeo, matChrome);
    exhaustStack.position.set(stackX, L.frameTopY - 0.04 * S, stackZ);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.16 * S, 0.96 * S, 0.16 * S, 0.03 * S, 2, 2.4), matTrim);
    heatShield.position.set(stackX - 0.01 * S, L.frameTopY + 0.68 * S, stackZ);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    const bayZ = (L.frontAxleZ + (L.axleCount === 3 ? L.midAxleZ : L.rearAxleZ)) * 0.5;
    const bayW = 0.44 * S;
    const bayH = 0.52 * S;
    const bayL = 1.06 * S;
    const bayY = L.groundClearance + 0.30 * S;
    const bayX = -(L.width * 0.5 - bayW * 0.5 + 0.02 * S);
    const valveBayBox = makeMesh('valve_manifold_cabinet', makeRecessedPanel(bayW, bayH, bayL, 0.035 * S, 0.24 * S, 0.012 * S, { upAxis: '-x' }), matTrim);
    valveBayBox.position.set(bayX, bayY, bayZ);
    chassisPivot.add(valveBayBox);

    for (let v = 0; v < 3; v++) {
        const vz = bayZ + (v - 1) * 0.26 * S;
        const valveBody = makeMesh(`discharge_valve_${v}`, makeLatheProfile([[0, 0], [0.048 * S, 0], [0.056 * S, 0.12 * S], [0.038 * S, 0.16 * S], [0, 0.16 * S]], 10), matBrass);
        valveBody.rotation.z = Math.PI * 0.5;
        valveBody.position.set(bayX + 0.08 * S, bayY - 0.04 * S, vz);
        chassisPivot.add(valveBody);
    }

    const rGauge = 0.085 * S;
    const gaugeBody = makeMesh('manifold_pressure_gauge', makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.05 * S], [0, 0.05 * S]], 14), matChrome);
    gaugeBody.rotation.z = Math.PI * 0.5;
    gaugeBody.position.set(bayX - 0.02 * S, bayY + 0.12 * S, bayZ + 0.30 * S);
    chassisPivot.add(gaugeBody);
    mountSurfaceDecal('manifold_gauge_dial', gaugeBody, matGauge, [rGauge * 1.72, rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const valveBayPivot = markNamedPart(mountPivotAtLocal('valve_bay_pivot', chassisPivot, [bayX - bayW * 0.5 - 0.01 * S, bayY + bayH * 0.46, bayZ], {
        role: 'door_hinge', axes: ['z'], limitsDeg: { z: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const valveBayOffset = makeOffsetGroup(valveBayPivot, 'valve_bay_offset', { rot: [0, 0, -openAmount * 1.65] });
    const bayDoorMesh = makeMesh('valve_bay_door', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, bayH * 0.92, bayL * 0.92, 0.01 * S, 1, 2.5)), matCab);
    bayDoorMesh.position.set(0, -bayH * 0.46, 0);
    const bayHandle = makeMesh('valve_bay_handle', makeRoundedBox(0.032 * S, 0.04 * S, 0.18 * S, 0.008 * S, 1, 2.4), matChrome);
    bayHandle.position.set(-0.024 * S, -bayH * 0.78, 0);
    valveBayOffset.add(bayDoorMesh, bayHandle);

    const rHose = 0.11 * S;
    const hoseTubeLen = L.tankLen * 0.72;
    const hoseTubeGeo = makeLatheProfile([[0, -hoseTubeLen * 0.5], [rHose, -hoseTubeLen * 0.5], [rHose, hoseTubeLen * 0.5], [0, hoseTubeLen * 0.5]], 12);
    hoseTubeGeo.rotateX(Math.PI * 0.5);
    const hoseCarrier = makeMesh('side_hose_carrier_l', hoseTubeGeo, matChrome);
    hoseCarrier.position.set(L.width * 0.46, L.frameTopY + 0.18 * S, L.tankCenterZ);
    const extCanister = makeMesh('fire_extinguisher_l', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.38 * S], [0.045 * S, 0.44 * S], [0, 0.46 * S]], 10), matStripe);
    extCanister.position.set(L.width * 0.44, L.groundClearance + 0.16 * S, bayZ);
    chassisPivot.add(hoseCarrier, extCanister);
    hoseTubeGeo.dispose();

    const rearBumper = makeMesh('rear_underride_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.24 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('rear_chevron_strip', rearBumper, matChevron, [L.width * 0.88, 0.14 * S], {
        face: '-z', surfaceOffset: 0.005 * S
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.frameTopY - 0.14 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTaillight, false);
        tlLens.position.set(sgn * 0.78 * S, L.frameTopY - 0.14 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    const axleList = [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];
    if (L.axleCount === 3) axleList.splice(1, 0, ['m', L.midAxleZ, false]);

    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.042 * S, 6, 14, Math.PI);
    fenderGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fender = makeMesh(`wheel_fender_${axleTag}${side}`, fenderGeo, matTrim);
            fender.position.set(sgn * (L.width * 0.48), L.rWheel, zPos);
            chassisPivot.add(fender);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    fenderGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.frameTopY + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('fuel_port_r', chassisPivot, [bayX - bayW * 0.5 - 0.04 * S, bayY - 0.04 * S, bayZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('beacon_fx', beaconPivot, [0, 0.20 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_tanker_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tank_barrel', type: 'box', parentNode: chassisPivot,
        center: [0, L.tankCenterY, L.tankCenterZ],
        halfExtents: [L.rTankX * 1.02, L.rTankY * 1.04, L.tankLen * 0.5],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}