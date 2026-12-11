// Asset: city_box_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Cab-over-engine commercial delivery box truck with openable cab doors, twin rear barn doors,
// ladder frame chassis, side fuel tank & vertical exhaust asymmetry, and 512px logistics livery.

export const meta = {
    id: 'city_box_truck',
    name: 'City Box Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_transport'],
    sceneTags: ['vehicle', 'truck', 'box_truck', 'delivery', 'logistics', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_white', options: ['express_white', 'cobalt_freight', 'amber_courier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        hasWindDeflector: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Express White', values: { colorway: 'express_white', accentColor: '', cargoLength: 3.6, hasWindDeflector: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Van', values: { colorway: 'amber_courier', accentColor: '', cargoLength: 3.0, hasWindDeflector: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long Haul Open', values: { colorway: 'cobalt_freight', accentColor: '', cargoLength: 4.2, hasWindDeflector: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Freight', values: { colorway: 'cobalt_freight', accentColor: '#FF9E2C', cargoLength: 3.6, hasWindDeflector: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Flat-Roof Courier', values: { colorway: 'amber_courier', accentColor: '#00E5FF', cargoLength: 3.9, hasWindDeflector: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['delivery_pallet_jack', 'warehouse_loading_dock', 'city_asphalt_road', 'cargo_shipping_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_white', 'cobalt_freight', 'amber_courier'], 'express_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoLength = clamp(options.cargoLength, 3.0, 4.2, 3.6);
    const hasWindDeflector = options.hasWindDeflector !== undefined ? Boolean(options.hasWindDeflector) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoLength, hasWindDeflector, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_white: { cab: '#EEF5FB', box: '#F4F7FA', stripe: '#2F6FD6', trim: '#2A303A', rail: '#B8C4D0', rim: '#C2CDD8', caliper: '#C93B4B', accent: '#FF9E2C', label: 'EXPRESS 04' },
        cobalt_freight: { cab: '#2F6FD6', box: '#E8EFF7', stripe: '#1E3A68', trim: '#232832', rail: '#B8C4D0', rim: '#B8C4D0', caliper: '#FF9E2C', accent: '#00E5FF', label: 'FREIGHT 12' },
        amber_courier: { cab: '#D9822B', box: '#F5EFE2', stripe: '#3A414A', trim: '#262B34', rail: '#C5CED8', rim: '#BCC6D1', caliper: '#C93B4B', accent: '#FF9E2C', label: 'COURIER 07' }
    };
    const pal = PALETTES[colorway] || PALETTES.express_white;
    const accentHex = resolveHex(accentColor, pal.accent);

    const cabLenVal = 1.66 * S;
    const cabBoxGapVal = 0.14 * S;
    const boxLenVal = cargoLength * S;
    const totalLenVal = cabLenVal + cabBoxGapVal + boxLenVal;
    const halfLVal = totalLenVal * 0.5;
    const cabFrontZVal = halfLVal;
    const cabRearZVal = cabFrontZVal - cabLenVal;
    const boxFrontZVal = cabRearZVal - cabBoxGapVal;
    const boxRearZVal = -halfLVal;

    const L = strictLayout({
        S,
        totalLength: totalLenVal,
        halfL: halfLVal,
        cabLen: cabLenVal,
        cabW: 2.02 * S,
        cabFrontZ: cabFrontZVal,
        cabRearZ: cabRearZVal,
        cabCenterZ: (cabFrontZVal + cabRearZVal) * 0.5,
        boxLen: boxLenVal,
        boxW: 2.16 * S,
        boxFrontZ: boxFrontZVal,
        boxRearZ: boxRearZVal,
        boxCenterZ: (boxFrontZVal + boxRearZVal) * 0.5,
        groundClearance: 0.32 * S,
        rWheel: 0.42 * S,
        tireW: 0.30 * S,
        rearTireW: 0.36 * S,
        doorBotY: 0.92 * S,
        beltlineY: 1.38 * S,
        cabRoofY: 2.18 * S,
        boxFloorY: 0.98 * S,
        boxRoofY: 2.86 * S,
        boxWallThick: 0.08 * S,
        frameY: 0.76 * S,
        frameHalfW: 0.44 * S,
        frontAxleZ: cabFrontZVal - 0.86 * S,
        rearAxleZ: boxRearZVal + 1.06 * S,
        frontTrackHalfW: 0.88 * S,
        rearTrackHalfW: 0.86 * S,
        doorFrontZ: cabFrontZVal - 0.24 * S,
        doorRearZ: cabRearZVal + 0.14 * S,
        rTank: 0.21 * S,
        rExhaust: 0.052 * S
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matCab = makeMat('mat_truck_cab', 'primary_surface', { color: pal.cab, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.72, microKind: 'panel_lines' });
    const matBox = makeMat('mat_truck_box', 'primary_surface', { color: pal.box, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'rubber' });
    const matFrame = makeMat('mat_truck_frame', 'secondary_trim', { color: '#343B46', roughness: 0.68, metalness: 0.24, microKind: 'metal' });
    const matWoodFloor = makeMat('mat_cargo_floor', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matAluminum = makeMat('mat_truck_aluminum', 'metal_hardware', { color: pal.rail, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matMarker = makeMat('mat_truck_marker', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.26,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.26, nightEmissive: accentHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matLiveryDecal = makeCanvasDecal('mat_truck_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.58, w, h * 0.20);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.52, w, h * 0.055);
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.44);
        ctx.lineTo(w * 0.22, h * 0.22);
        ctx.lineTo(w * 0.30, h * 0.22);
        ctx.lineTo(w * 0.18, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.34, h * 0.34, w * 0.60);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('LOGISTICS · CITY DELIVERY', w * 0.08, h * 0.68, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05, alphaTest: 0.2 });

    const matRearChevron = makeCanvasDecal('mat_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#E8EEF4';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        const stripeW = w * 0.14;
        for (let i = -2; i < 10; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW, h);
            ctx.lineTo((i + 1) * stripeW, h);
            ctx.lineTo((i + 2.2) * stripeW, 0);
            ctx.lineTo((i + 1.2) * stripeW, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

    const matPlateDecal = makeCanvasDecal('mat_truck_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 10;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(10, 10, w - 20, h * 0.26);
        ctx.fillStyle = '#1E242D';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPD-408', w * 0.5, h * 0.64, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_white;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.cab);
        if (matByName.mat_truck_box) matByName.mat_truck_box.color.set(p.box);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_marker) {
            matByName.mat_truck_marker.color.set(ax);
            setDayEmissive(matByName.mat_truck_marker, ax, 0.26);
            setNightEmissive(matByName.mat_truck_marker, ax, 1.40);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 1. Ladder Frame Chassis, Crossmembers & Suspension ----
    const frameLen = L.totalLength - 0.38 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_frame_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, frameLen, 0.016 * S, 2, smoothVal)), matFrame);
        rail.position.set(sgn * L.frameHalfW, L.frameY, -0.04 * S);
        chassisPivot.add(rail);
    }
    const crossZs = [L.frontAxleZ + 0.32 * S, L.cabRearZ - 0.08 * S, L.boxCenterZ, L.rearAxleZ, L.boxRearZ + 0.24 * S];
    for (let i = 0; i < crossZs.length; i++) {
        const cross = makeMesh(`chassis_crossmember_${i + 1}`, makeRoundedBox(L.frameHalfW * 2.02, 0.12 * S, 0.12 * S, 0.014 * S, 1, 2.4), matFrame);
        cross.position.set(0, L.frameY, crossZs[i]);
        chassisPivot.add(cross);
    }
    makeStrutBetween('driveshaft_main', [0, L.frameY - 0.08 * S, L.frontAxleZ - 0.28 * S], [0, L.rWheel + 0.02 * S, L.rearAxleZ], 0.055 * S, matFrame, { parent: chassisPivot });
    const diffHousing = makeMesh('rear_diff_housing', makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.09 * S, 2, 2.4), matFrame);
    diffHousing.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const springPack = makeMesh(`rear_leaf_spring_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.96 * S, 0.016 * S, 1, 2.4), matFrame);
        springPack.position.set(sgn * (L.frameHalfW + 0.06 * S), L.rWheel + 0.16 * S, L.rearAxleZ);
        chassisPivot.add(springPack);
    }

    // ---- 2. Cab-Over Lower Chassis (Wheel-Well Cutout + Recessed Door Aperture) ----
    const cabChassisGeo = makeWheelWellChassis({
        length: L.cabLen,
        width: L.cabW,
        groundClearance: L.groundClearance + 0.08 * S,
        beltlineY: L.beltlineY,
        hoodLength: 0.14 * S,
        hoodSlopeDrop: 0.05 * S,
        trunkLength: 0.06 * S,
        trunkSlopeDrop: 0.01 * S,
        doorCutout: {
            zRear: L.doorRearZ - L.cabCenterZ,
            zFront: L.doorFrontZ - L.cabCenterZ,
            botY: L.doorBotY
        },
        axles: [
            { z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const cabLower = markNamedPart(makeMesh('cab_lower_chassis', cabChassisGeo, matCab));
    cabLower.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabLower);
    cabChassisGeo.dispose();

    // Front Bumper, Grille, Headlights, Sun Visor & Cab Steps
    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.04, 0.24 * S, 0.26 * S, 0.032 * S, 2, smoothVal)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.cabFrontZ + 0.04 * S);
    chassisPivot.add(frontBumper);
    mountSurfaceDecal('front_license_plate', frontBumper, matPlateDecal, [0.42 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.005 });

    const frontGrille = markNamedPart(makeMesh('front_grille', makeRecessedPanel(L.cabW * 0.62, 0.34 * S, 0.08 * S, 0.026 * S, 0.045 * S, 0.008 * S), matTrim));
    frontGrille.position.set(0, L.groundClearance + 0.62 * S, L.cabFrontZ - 0.005 * S);
    chassisPivot.add(frontGrille);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.cabW * 0.56, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.52 + i * 0.095) * S, L.cabFrontZ + 0.02 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.58 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.22 * S, 0.07 * S, 0.022 * S, 0.035 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, hlY, L.cabFrontZ - 0.005 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, hlY - 0.02 * S, L.cabFrontZ + 0.022 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.21 * S, 0.048 * S, 0.028 * S, 0.008 * S, 1, 2.6), matMarker, false);
        turnLens.position.set(sgn * 0.74 * S, hlY + 0.064 * S, L.cabFrontZ + 0.022 * S);
        const fogLamp = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.03 * S, 0.01 * S, 1, 2.4), matHeadlight, false);
        fogLamp.position.set(sgn * 0.74 * S, L.groundClearance + 0.16 * S, L.cabFrontZ + 0.165 * S);
        const stepBar = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.16 * S, 0.05 * S, 0.34 * S, 0.012 * S, 1, 2.4), matAluminum);
        stepBar.position.set(sgn * (L.cabW * 0.46), L.groundClearance + 0.20 * S, L.cabRearZ + 0.22 * S);
        chassisPivot.add(hlBezel, hlLens, turnLens, fogLamp, stepBar);
    }

    // ---- 3. Cab Greenhouse, Openable Doors, Side Mirrors & Interior ----
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.cabW * 0.48,
        roofHalfW: L.cabW * 0.43,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.cabFrontZ - 0.44 * S,
        rearBotZ: L.cabRearZ + 0.06 * S,
        rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.cabW * 0.5,
            openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass, accent: matChrome });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.cabW,
        groundClearance: L.groundClearance + 0.48 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.cabCenterZ - 0.08 * S,
        hudColor: accentHex
    }, { trim: matTrim });

    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.88, 0.06 * S, 0.24 * S, 0.014 * S, 2, 2.4)), matTrim);
    sunVisor.position.set(0, L.cabRoofY - 0.01 * S, L.cabFrontZ - 0.36 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    for (const sgn of [-1, 1]) {
        const wiper = makeMesh(`windshield_wiper_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.46 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.2), matTrim);
        wiper.position.set(sgn * 0.34 * S, L.beltlineY + 0.08 * S, L.doorFrontZ - 0.02 * S);
        wiper.rotation.z = 0.14;
        chassisPivot.add(wiper);
    }

    // ---- 4. Optional Roof Wind Deflector & Roof Clearance Lights ----
    if (hasWindDeflector) {
        const deflectorPts = [
            [0, L.cabRoofY + 0.02 * S, L.cabFrontZ - 0.48 * S],
            [0, L.cabRoofY + 0.34 * S, L.cabCenterZ - 0.06 * S],
            [0, L.boxRoofY - 0.05 * S, L.cabRearZ + 0.08 * S]
        ];
        const deflectorGeo = makeLoftSurface(deflectorPts, [
            { t: 0, profile: 'd_trim', scaleX: 0.07 * S, scaleY: L.cabW * 0.42 },
            { t: 0.5, profile: 'd_trim', scaleX: 0.14 * S, scaleY: L.cabW * 0.45 },
            { t: 1, profile: 'd_trim', scaleX: 0.18 * S, scaleY: L.cabW * 0.46 }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        const deflector = markNamedPart(makeMesh('roof_wind_deflector', bakeConvexEdgeHighlight(deflectorGeo), matCab));
        chassisPivot.add(deflector);
        deflectorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sideStrake = makeMesh(`deflector_strake_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.48 * S, 0.72 * S, 0.014 * S, 2, 2.4), matTrim);
            sideStrake.position.set(sgn * (L.cabW * 0.42), L.cabRoofY + 0.28 * S, L.cabRearZ + 0.44 * S);
            chassisPivot.add(sideStrake);
        }
        for (let i = -1; i <= 1; i++) {
            const marker = makeMesh(`roof_marker_${i + 2}`, makeRoundedBox(0.11 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.4), matMarker, false);
            marker.position.set(i * 0.34 * S, L.cabRoofY + 0.28 * S, L.cabCenterZ + 0.12 * S);
            chassisPivot.add(marker);
        }
    } else {
        for (let i = -1; i <= 1; i++) {
            const marker = makeMesh(`cab_roof_marker_${i + 2}`, makeRoundedBox(0.10 * S, 0.045 * S, 0.075 * S, 0.01 * S, 1, 2.4), matMarker, false);
            marker.position.set(i * 0.34 * S, L.cabRoofY + 0.04 * S, L.cabFrontZ - 0.52 * S);
            chassisPivot.add(marker);
        }
    }

    // ---- 5. Under-Body Asymmetric Hardware (Left Diesel Tank / Right Battery Box + Exhaust Stack) ----
    const tankLen = Math.min(0.92 * S, (L.frontAxleZ - L.rearAxleZ) * 0.36);
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.92, 0.02 * S], [L.rTank, 0.07 * S],
        [L.rTank, tankLen - 0.07 * S], [L.rTank * 0.92, tankLen - 0.02 * S], [0, tankLen]
    ], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = markNamedPart(makeMesh('side_fuel_tank_l', tankGeo, matAluminum));
    fuelTank.position.set(L.frameHalfW + 0.30 * S, L.frameY - 0.14 * S, L.boxCenterZ + 0.32 * S - tankLen * 0.5);
    chassisPivot.add(fuelTank);
    tankGeo.dispose();
    for (const dz of [-0.24 * S, 0.24 * S]) {
        const strap = makeMesh(`fuel_tank_strap_${dz > 0 ? 'f' : 'r'}`, makeRoundedBox(L.rTank * 2.12, L.rTank * 2.12, 0.045 * S, 0.02 * S, 1, 2.4), matTrim);
        strap.position.set(L.frameHalfW + 0.30 * S, L.frameY - 0.14 * S, L.boxCenterZ + 0.32 * S + dz);
        chassisPivot.add(strap);
    }

    const batteryBox = markNamedPart(makeMesh('side_tool_locker_r', makeRecessedPanel(0.32 * S, 0.34 * S, 0.72 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matTrim));
    batteryBox.position.set(-(L.frameHalfW + 0.28 * S), L.frameY - 0.12 * S, L.boxCenterZ + 0.34 * S);
    chassisPivot.add(batteryBox);

    const exhaustH = 1.62 * S;
    const exhaustGeo = makeLatheProfile([
        [0, 0], [L.rExhaust, 0.02 * S], [L.rExhaust, exhaustH - 0.10 * S],
        [L.rExhaust * 1.15, exhaustH - 0.04 * S], [L.rExhaust * 0.92, exhaustH], [0, exhaustH]
    ], 10);
    const exhaustStack = markNamedPart(makeMesh('vertical_exhaust_stack_r', exhaustGeo, matChrome));
    exhaustStack.position.set(-(L.cabW * 0.44), L.frameY + 0.06 * S, L.cabRearZ - 0.07 * S);
    chassisPivot.add(exhaustStack);
    exhaustGeo.dispose();

    const heatShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.14 * S, 0.88 * S, 0.14 * S, 0.045 * S, 2, 2.4), matAluminum);
    heatShield.position.set(-(L.cabW * 0.44), L.frameY + 0.78 * S, L.cabRearZ - 0.07 * S);
    chassisPivot.add(heatShield);

    // ---- 6. Hollow Cargo Box Superstructure + Exterior Trim + 512px Livery ----
    const boxH = L.boxRoofY - L.boxFloorY;
    const boxMidY = (L.boxRoofY + L.boxFloorY) * 0.5;
    const innerW = L.boxW - L.boxWallThick * 2;
    const innerH = boxH - L.boxWallThick * 2;

    const cargoFloor = markNamedPart(makeMesh('cargo_box_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxWallThick * 1.4, L.boxLen, 0.018 * S, 2, smoothVal)), matWoodFloor));
    cargoFloor.position.set(0, L.boxFloorY + L.boxWallThick * 0.5, L.boxCenterZ);

    const cargoRoof = markNamedPart(makeMesh('cargo_box_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxWallThick * 1.2, L.boxLen, 0.024 * S, 2, smoothVal)), matBox));
    cargoRoof.position.set(0, L.boxRoofY - L.boxWallThick * 0.5, L.boxCenterZ);

    const cargoFrontWall = markNamedPart(makeMesh('cargo_box_front', bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.02 * S, innerH + 0.02 * S, L.boxWallThick, 0.016 * S, 2, smoothVal)), matBox));
    cargoFrontWall.position.set(0, boxMidY, L.boxFrontZ - L.boxWallThick * 0.5);

    const cargoWallL = markNamedPart(makeMesh('cargo_box_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallThick, innerH + 0.04 * S, L.boxLen - 0.02 * S, 0.016 * S, 2, smoothVal)), matBox));
    cargoWallL.position.set(L.boxW * 0.5 - L.boxWallThick * 0.5, boxMidY, L.boxCenterZ);

    const cargoWallR = markNamedPart(makeMesh('cargo_box_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallThick, innerH + 0.04 * S, L.boxLen - 0.02 * S, 0.016 * S, 2, smoothVal)), matBox));
    cargoWallR.position.set(-(L.boxW * 0.5 - L.boxWallThick * 0.5), boxMidY, L.boxCenterZ);
    chassisPivot.add(cargoFloor, cargoRoof, cargoFrontWall, cargoWallL, cargoWallR);

    // 512px Side Livery Decals on Left & Right Cargo Walls
    const decalW = Math.min(L.boxLen * 0.78, 2.75 * S);
    const decalH = innerH * 0.72;
    mountSurfaceDecal('cargo_livery_l', cargoWallL, matLiveryDecal, [decalW, decalH], { face: '+x', surfaceOffset: 0.005 });
    mountSurfaceDecal('cargo_livery_r', cargoWallR, matLiveryDecal, [decalW, decalH], { face: '-x', surfaceOffset: 0.005 });

    // Cargo Box Aluminum Perimeter Rails, Roof Ribs & Side Clearance Markers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topRail = makeMesh(`box_top_rail_${tag}`, makeRoundedBox(0.065 * S, 0.085 * S, L.boxLen + 0.02 * S, 0.016 * S, 2, 2.4), matAluminum);
        topRail.position.set(sgn * (L.boxW * 0.5 + 0.01 * S), L.boxRoofY - 0.02 * S, L.boxCenterZ);
        const botRail = makeMesh(`box_bot_rail_${tag}`, makeRoundedBox(0.065 * S, 0.095 * S, L.boxLen + 0.02 * S, 0.016 * S, 2, 2.4), matAluminum);
        botRail.position.set(sgn * (L.boxW * 0.5 + 0.01 * S), L.boxFloorY + 0.03 * S, L.boxCenterZ);
        const postF = makeMesh(`box_corner_post_f_${tag}`, makeRoundedBox(0.08 * S, boxH + 0.02 * S, 0.08 * S, 0.022 * S, 2, 2.4), matAluminum);
        postF.position.set(sgn * (L.boxW * 0.5 + 0.008 * S), boxMidY, L.boxFrontZ + 0.006 * S);
        const postR = makeMesh(`box_corner_post_r_${tag}`, makeRoundedBox(0.08 * S, boxH + 0.02 * S, 0.08 * S, 0.022 * S, 2, 2.4), matAluminum);
        postR.position.set(sgn * (L.boxW * 0.5 + 0.008 * S), boxMidY, L.boxRearZ - 0.006 * S);
        const sideMarker = makeMesh(`box_side_marker_${tag}`, makeRoundedBox(0.035 * S, 0.05 * S, 0.12 * S, 0.008 * S, 1, 2.4), matMarker, false);
        sideMarker.position.set(sgn * (L.boxW * 0.5 + 0.042 * S), L.boxRoofY - 0.02 * S, L.boxFrontZ - 0.24 * S);
        const innerTieRail = makeMesh(`cargo_tie_rail_${tag}`, makeRoundedBox(0.03 * S, 0.07 * S, L.boxLen - 0.24 * S, 0.006 * S, 1, 2.2), matAluminum);
        innerTieRail.position.set(sgn * (innerW * 0.5 - 0.015 * S), L.boxFloorY + 0.72 * S, L.boxCenterZ);
        chassisPivot.add(topRail, botRail, postF, postR, sideMarker, innerTieRail);
    }

    // Top-Down Roof Structural Ribs
    const ribCount = 4;
    for (let i = 0; i < ribCount; i++) {
        const u = (i + 0.5) / ribCount;
        const zRib = L.boxRearZ + 0.22 * S + u * (L.boxLen - 0.44 * S);
        const roofRib = makeMesh(`box_roof_rib_${i + 1}`, makeRoundedBox(L.boxW * 0.92, 0.035 * S, 0.07 * S, 0.01 * S, 1, 2.4), matAluminum);
        roofRib.position.set(0, L.boxRoofY + 0.022 * S, zRib);
        chassisPivot.add(roofRib);
    }

    // Rear Upper Header & Marker Strip
    const rearHeader = makeMesh('cargo_rear_header', makeRoundedBox(L.boxW + 0.02 * S, 0.11 * S, 0.09 * S, 0.016 * S, 2, 2.4), matAluminum);
    rearHeader.position.set(0, L.boxRoofY - 0.02 * S, L.boxRearZ - 0.006 * S);
    chassisPivot.add(rearHeader);
    for (let i = -1; i <= 1; i++) {
        const rMarker = makeMesh(`rear_top_marker_${i + 2}`, makeRoundedBox(0.11 * S, 0.045 * S, 0.032 * S, 0.008 * S, 1, 2.4), matTailLight, false);
        rMarker.position.set(i * 0.24 * S, L.boxRoofY - 0.02 * S, L.boxRearZ - 0.056 * S);
        chassisPivot.add(rMarker);
    }

    // ---- 7. Twin Articulated Rear Cargo Barn Doors (Open Outward Toward -Z) ----
    const leafW = innerW * 0.5 - 0.012 * S;
    const leafH = innerH - 0.02 * S;
    const rearOpenRad = openAmount * 1.48;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.boxW * 0.5 - 0.04 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`cargo_door_${side}_pivot`, chassisPivot, [hingeX, boxMidY, L.boxRearZ - 0.01 * S], {
            role: 'cargo_door', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-115, 0] : [0, 115] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `cargo_door_${side}_offset`, {
            rot: [0, side === 'l' ? -rearOpenRad : rearOpenRad, 0]
        });

        const leafPanel = makeMesh(`cargo_door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.065 * S, 0.014 * S, 2, smoothVal)), matBox);
        leafPanel.position.set(-sgn * (leafW * 0.5 + 0.01 * S), 0, 0);
        doorHost.add(leafPanel);
        mountSurfaceDecal(`cargo_door_chevron_${side}`, leafPanel, matRearChevron, [leafW * 0.78, 0.26 * S], { face: '-z', surfaceOffset: 0.005, offsetUV: [0, -leafH * 0.30] });

        const lockRod = makeMesh(`cargo_door_rod_${side}`, makeRoundedBox(0.026 * S, leafH * 0.88, 0.028 * S, 0.008 * S, 1, 2.2), matChrome);
        lockRod.position.set(-sgn * (leafW * 0.78), 0, -0.048 * S);
        const handle = makeMesh(`cargo_door_handle_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.2), matTrim);
        handle.position.set(-sgn * (leafW * 0.72), -0.18 * S, -0.064 * S);
        doorHost.add(lockRod, handle);

        for (const hy of [-0.52 * S, 0.52 * S]) {
            const hinge = makeMesh(`cargo_door_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.12 * S, 0.075 * S, 0.045 * S, 0.01 * S, 1, 2.2), matAluminum);
            hinge.position.set(-sgn * 0.04 * S, hy, -0.042 * S);
            doorHost.add(hinge);
        }
    }

    // ---- 8. Rear Step Bumper, Taillights, Dock Bumpers & Mudflaps ----
    const rearBumper = markNamedPart(makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.98, 0.16 * S, 0.24 * S, 0.02 * S, 2, smoothVal)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.26 * S, L.boxRearZ - 0.06 * S);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('rear_license_plate', rearBumper, matPlateDecal, [0.40 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.005 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.boxFloorY - 0.12 * S, L.boxRearZ + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.4), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.boxFloorY - 0.12 * S, L.boxRearZ - 0.018 * S);
        const dockPad = makeMesh(`rear_dock_pad_${tag}`, makeRoundedBox(0.11 * S, 0.18 * S, 0.09 * S, 0.016 * S, 1, 2.4), matTire);
        dockPad.position.set(sgn * (L.boxW * 0.44), L.boxFloorY - 0.02 * S, L.boxRearZ - 0.05 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.38 * S, 0.42 * S, 0.03 * S, 0.008 * S, 1, 2.2), matTire);
        mudflap.position.set(sgn * L.rearTrackHalfW, L.rWheel - 0.04 * S, L.rearAxleZ - L.rWheel - 0.14 * S);
        chassisPivot.add(tlBezel, tlLens, dockPad, mudflap);
    }

    // ---- 9. Front Steered Axle & Heavy Rear Axle Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleConfigs = [
        { tag: 'f', z: L.frontAxleZ, trackW: L.frontTrackHalfW, tireW: L.tireW, canSteer: true, flareX: L.cabW * 0.5 + 0.01 * S },
        { tag: 'r', z: L.rearAxleZ, trackW: L.rearTrackHalfW, tireW: L.rearTireW, canSteer: false, flareX: L.rearTrackHalfW + 0.18 * S }
    ];
    for (const ax of axleConfigs) {
        makeStrutBetween(`axle_shaft_${ax.tag}`, [-ax.trackW, L.rWheel, ax.z], [ax.trackW, L.rWheel, ax.z], 0.055 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${ax.tag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * ax.flareX, L.rWheel, ax.z);
            chassisPivot.add(flare);

            const host = ax.canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${ax.tag}${side}_pivot`, chassisPivot, [sgn * ax.trackW, L.rWheel, ax.z], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${ax.tag}${side}_pivot`, host, ax.canSteer ? [0, 0, 0] : [sgn * ax.trackW, L.rWheel, ax.z], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${ax.tag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: ax.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.72 * S, L.cabCenterZ - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.boxFloorY + L.boxWallThick * 1.2, L.boxCenterZ + L.boxLen * 0.22], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cargo_slot_2', chassisPivot, [0, L.boxFloorY + L.boxWallThick * 1.2, L.boxCenterZ - L.boxLen * 0.22], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_truck_cab',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.cabRoofY + L.groundClearance) * 0.5, L.cabCenterZ],
        halfExtents: [L.cabW * 0.52, (L.cabRoofY - L.groundClearance) * 0.5 + 0.14 * S, L.cabLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_truck_cargo_box',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.boxRoofY + L.groundClearance) * 0.5, L.boxCenterZ],
        halfExtents: [L.boxW * 0.52, (L.boxRoofY - L.groundClearance) * 0.5 + 0.14 * S, L.boxLen * 0.52],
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}