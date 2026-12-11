// Asset: urban_dump_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Over-Engine Urban Dump Truck
// Articulated doors, tipping dump bed, gravity-swing tailgate, coupled hydraulic hoists, tandem rear axles.

export const meta = {
    id: 'urban_dump_truck',
    name: 'Urban Dump Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tipping_bed', 'cargo_carrier'],
    sceneTags: ['vehicle', 'truck', 'dump_truck', 'urban', 'construction', 'municipal', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_yellow', options: ['municipal_yellow', 'civic_orange', 'metro_teal'] },
        bedLength: { type: 'number', group: 'proportion', default: 2.95, min: 2.55, max: 3.45, step: 0.15 },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        hasRoofBeacon: { type: 'boolean', group: 'structure', default: true },
        dumpTilt: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Municipal Tandem',
            values: { colorway: 'municipal_yellow', bedLength: 2.95, axleCount: '3_axle', hasRoofBeacon: true, dumpTilt: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Axle',
            values: { colorway: 'civic_orange', bedLength: 2.55, axleCount: '2_axle', hasRoofBeacon: false, dumpTilt: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Hauler Dumping',
            values: { colorway: 'municipal_yellow', bedLength: 3.45, axleCount: '3_axle', hasRoofBeacon: true, dumpTilt: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Road Crew',
            values: { colorway: 'civic_orange', bedLength: 3.10, axleCount: '3_axle', hasRoofBeacon: true, dumpTilt: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Metro Utility 2-Axle',
            values: { colorway: 'metro_teal', bedLength: 2.70, axleCount: '2_axle', hasRoofBeacon: true, dumpTilt: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['urban_excavator_loader', 'asphalt_road_work_zone', 'concrete_mixer_truck', 'construction_site_barrier_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_yellow', 'civic_orange', 'metro_teal'], 'municipal_yellow');
    const bedLength = clamp(options.bedLength, 2.55, 3.45, 2.95);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const hasRoofBeacon = options.hasRoofBeacon !== undefined ? Boolean(options.hasRoofBeacon) : true;
    const dumpTilt = clamp(options.dumpTilt, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, bedLength, axleCount, hasRoofBeacon, dumpTilt, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        municipal_yellow: { cab: '#E5A823', bed: '#D99B1C', trim: '#282D35', rim: '#B8C2CC', caliper: '#D9483B', beacon: '#FF9E2C', fleetId: 'DPW-04' },
        civic_orange: { cab: '#DF6426', bed: '#4B525E', trim: '#22262E', rim: '#BCC6D0', caliper: '#F0A830', beacon: '#FF9E2C', fleetId: 'CIV-12' },
        metro_teal: { cab: '#2C7F8A', bed: '#C8D0D8', trim: '#252B33', rim: '#C2CCD6', caliper: '#38B6FF', beacon: '#00E5FF', fleetId: 'MTR-08' }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_yellow;
    const is3Axle = axleCount === '3_axle';

    const cabLenVal = 1.66 * S;
    const gapVal = 0.16 * S;
    const bedLVal = bedLength * S;
    const totalLVal = cabLenVal + gapVal + bedLVal + 0.16 * S;
    const frontZVal = totalLVal * 0.5;
    const rearZVal = -totalLVal * 0.5;
    const cabFrontZVal = frontZVal - 0.10 * S;
    const cabRearZVal = cabFrontZVal - cabLenVal;
    const cabCenterZVal = (cabFrontZVal + cabRearZVal) * 0.5;
    const bedFrontZVal = cabRearZVal - gapVal;
    const bedRearZVal = bedFrontZVal - bedLVal;
    const rWheelVal = 0.45 * S;
    const rearAxle2ZVal = bedRearZVal + 0.52 * S;
    const rearAxle1ZVal = is3Axle ? rearAxle2ZVal + 1.06 * S : bedRearZVal + 0.92 * S;

    const L = strictLayout({
        S,
        is3Axle,
        hasRoofBeacon,
        totalLen: totalLVal,
        frontZ: frontZVal,
        rearZ: rearZVal,
        cabLen: cabLenVal,
        cabWidth: 2.08 * S,
        cabFrontZ: cabFrontZVal,
        cabRearZ: cabRearZVal,
        cabCenterZ: cabCenterZVal,
        bedL: bedLVal,
        bedW: 2.16 * S,
        bedWallH: 0.98 * S,
        bedFrontZ: bedFrontZVal,
        bedRearZ: bedRearZVal,
        bedHingeZ: bedRearZVal + 0.14 * S,
        groundClearance: 0.34 * S,
        frameTopY: 0.88 * S,
        cabFloorY: 0.96 * S,
        doorBotY: 0.98 * S,
        beltlineY: 1.56 * S,
        roofY: 2.40 * S,
        rWheel: rWheelVal,
        tireW: 0.32 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: cabFrontZVal - 0.74 * S,
        rearAxle1Z: rearAxle1ZVal,
        rearAxle2Z: rearAxle2ZVal,
        doorFrontZ: cabFrontZVal - 0.24 * S,
        doorRearZ: cabRearZVal + 0.20 * S
    });

    const matCab = makeMat('mat_truck_cab', 'primary_surface', { color: pal.cab, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.65, weathering: 'subtle' });
    const matBed = makeMat('mat_truck_bed', 'primary_surface', { color: pal.bed, roughness: 0.38, metalness: 0.20, microKind: 'panel_lines', weathering: 'subtle' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'rubber' });
    const matFrame = makeMat('mat_truck_frame', 'metal_hardware', { color: '#343B44', roughness: 0.50, metalness: 0.48, hdrMetalness: 0.78 });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', { color: '#BCC6D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#68707C', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matGravel = makeMat('mat_truck_gravel', 'stone_mineral', { color: '#787E88', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E0', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.40, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('decal_bed_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, h * 0.66, w, h * 0.26);
        ctx.fillStyle = '#F2B705';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.66);
            ctx.lineTo(x + stripeW, h * 0.66);
            ctx.lineTo(x + stripeW - 28, h * 0.92);
            ctx.lineTo(x - 28, h * 0.92);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(w * 0.05, h * 0.14, w * 0.90, h * 0.40);
        ctx.strokeStyle = '#EEF4FA';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.06, h * 0.16, w * 0.88, h * 0.36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`CITY WORKS · ${pal.fleetId}`, w * 0.5, h * 0.35, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.05 });

    const matRearChevron = makeCanvasDecal('decal_rear_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        const step = 44;
        for (let i = 0; i < 8; i++) {
            const ox = i * step;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 - ox, 0);
            ctx.lineTo(w * 0.5 - ox - step * 0.5, 0);
            ctx.lineTo(w * 0.5 - ox - step * 0.5 - h * 0.6, h);
            ctx.lineTo(w * 0.5 - ox - h * 0.6, h);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + ox, 0);
            ctx.lineTo(w * 0.5 + ox + step * 0.5, 0);
            ctx.lineTo(w * 0.5 + ox + step * 0.5 + h * 0.6, h);
            ctx.lineTo(w * 0.5 + ox + h * 0.6, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#14181F';
        ctx.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · DUMP', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

    const matGauge = makeCanvasDecal('decal_hyd_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#EEF3F7';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#252B33';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, -Math.PI * 0.25, Math.PI * 0.2);
        ctx.stroke();
        ctx.strokeStyle = '#1E232B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#1E232B';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.45, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_yellow;
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.cab);
        if (matByName.mat_truck_bed) matByName.mat_truck_bed.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_truck_beacon, p.beacon, 0.40);
            setNightEmissive(matByName.mat_truck_beacon, p.beacon, 1.65);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 2. Heavy Steel Ladder Frame & Crossmembers ----
    const frameLen = L.cabFrontZ - L.bedRearZ - 0.14 * S;
    const frameCenterZ = (L.cabFrontZ - 0.10 * S + L.bedRearZ + 0.04 * S) * 0.5;
    const frameRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, frameLen, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`frame_rail_${sgn > 0 ? 'l' : 'r'}`, frameRailGeo, matFrame);
        rail.position.set(sgn * 0.46 * S, L.frameTopY - 0.11 * S, frameCenterZ);
        chassisPivot.add(rail);
    }
    frameRailGeo.dispose();

    const crossGeo = makeRoundedBox(0.84 * S, 0.14 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    const crossZs = [L.cabRearZ + 0.04 * S, L.bedFrontZ - 0.34 * S, L.rearAxle1Z, L.bedRearZ + 0.14 * S];
    crossZs.forEach((cz, idx) => {
        const xm = makeMesh(`frame_crossmember_${idx}`, crossGeo, matFrame);
        xm.position.set(0, L.frameTopY - 0.12 * S, cz);
        chassisPivot.add(xm);
    });
    crossGeo.dispose();

    // ---- 3. Cab-Over-Engine Lower Chassis (Wheel-Well Cutout + High Door Sill) ----
    const cabChassisGeo = makeWheelWellChassis({
        length: L.cabLen,
        width: L.cabWidth,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S,
        hoodLength: 0.16 * S,
        trunkSlopeDrop: 0.0,
        trunkLength: 0.08 * S,
        doorCutout: {
            zRear: L.doorRearZ - L.cabCenterZ,
            zFront: L.doorFrontZ - L.cabCenterZ,
            botY: L.doorBotY
        },
        axles: [{
            z: L.frontAxleZ - L.cabCenterZ,
            wheelRadius: L.rWheel,
            clearance: 0.06 * S,
            tireWidth: L.tireW
        }]
    });
    const cabChassisMesh = markNamedPart(makeMesh('cab_lower_chassis', cabChassisGeo, matCab));
    cabChassisMesh.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabChassisMesh);
    cabChassisGeo.dispose();

    // Front Bumper, Radiator Grille, Tow Shackles & Headlights
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 1.02, 0.28 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.cabFrontZ + 0.06 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.cabWidth * 0.68, 0.44 * S, 0.08 * S, 0.028 * S, 0.046 * S, 0.010 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.72 * S, L.cabFrontZ - 0.01 * S);
    chassisPivot.add(frontBumper, grille);

    const slatGeo = makeRoundedBox(L.cabWidth * 0.58, 0.032 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, slatGeo, matSteel);
        slat.position.set(0, L.groundClearance + (0.58 + i * 0.095) * S, L.cabFrontZ + 0.018 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.24 * S, L.cabFrontZ + 0.14 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.24 * S, L.cabFrontZ + 0.17 * S);
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.12 * S, 0.014 * S, 1, 2.4), matCaliper);
        towHook.position.set(sgn * 0.44 * S, L.groundClearance + 0.10 * S, L.cabFrontZ + 0.18 * S);
        const stepBox = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.05 * S, 0.34 * S, 0.010 * S, 1, 2.4), matSteel);
        stepBox.position.set(sgn * (L.cabWidth * 0.5 + 0.02 * S), L.groundClearance + 0.28 * S, L.cabRearZ + 0.30 * S);
        chassisPivot.add(hlBezel, hlLens, towHook, stepBox);
    }

    // ---- 4. Cab Greenhouse, Articulated Doors, Mirrors & Interior ----
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabWidth * 0.47,
        roofHalfW: L.cabWidth * 0.43,
        frontBotZ: L.cabFrontZ - 0.04 * S,
        frontTopZ: L.cabFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.08 * S,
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
            bodyHalfW: L.cabWidth * 0.5,
            openAmount: 0.0
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.cabWidth,
        groundClearance: L.cabFloorY,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.cabCenterZ - 0.08 * S,
        hudColor: pal.beacon
    }, { trim: matTrim });

    // Roof Sun Visor & Optional Hazard Beacon Bar + Asymmetric Air Horns
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 0.88, 0.09 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matTrim);
    sunVisor.position.set(0, L.roofY - 0.02 * S, L.cabFrontZ - 0.14 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    if (L.hasRoofBeacon) {
        const beaconBase = makeMesh('roof_beacon_base', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.06 * S, 0.22 * S, 0.012 * S, 1, 2.5)), matTrim);
        beaconBase.position.set(0, L.roofY + 0.05 * S, L.cabCenterZ + 0.18 * S);
        const beaconBar = makeMesh('roof_beacon_lens', makeRoundedBox(1.06 * S, 0.095 * S, 0.16 * S, 0.022 * S, 2, 2.4), matBeacon, false);
        beaconBar.position.set(0, L.roofY + 0.115 * S, L.cabCenterZ + 0.18 * S);
        chassisPivot.add(beaconBase, beaconBar);

        const hornGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.18 * S], [0.052 * S, 0.34 * S], [0.044 * S, 0.34 * S], [0, 0.30 * S]], 10);
        hornGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 2; i++) {
            const horn = makeMesh(`roof_air_horn_${i}`, hornGeo, matChrome);
            horn.position.set((0.46 + i * 0.14) * S, L.roofY + 0.065 * S, L.cabCenterZ + 0.22 * S);
            chassisPivot.add(horn);
        }
        hornGeo.dispose();
    }

    // ---- 5. Hero Asymmetry: Fuel Tank (+X), Air Tanks, Hydraulic Reservoir & Vertical Exhaust (-X) ----
    const sidePackZ = L.cabRearZ - 0.44 * S;
    const fuelTankGeo = makeLatheProfile([
        [0, -0.34 * S], [0.22 * S, -0.34 * S], [0.24 * S, -0.30 * S],
        [0.24 * S, 0.30 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('diesel_fuel_tank_l', fuelTankGeo, matSteel);
    fuelTank.position.set(0.74 * S, L.frameTopY - 0.22 * S, sidePackZ);
    chassisPivot.add(fuelTank);
    fuelTankGeo.dispose();

    const strapGeo = makeRoundedBox(0.50 * S, 0.50 * S, 0.045 * S, 0.012 * S, 1, 2.4);
    for (const dz of [-0.18 * S, 0.18 * S]) {
        const strap = makeMesh(`fuel_strap_${dz > 0 ? 'f' : 'r'}`, strapGeo, matTrim);
        strap.position.set(0.74 * S, L.frameTopY - 0.22 * S, sidePackZ + dz);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    const hydTank = makeMesh('hydraulic_reservoir_r', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.44 * S, 0.54 * S, 0.022 * S, 2, 2.5)), matFrame);
    hydTank.position.set(-0.74 * S, L.frameTopY - 0.20 * S, sidePackZ);
    chassisPivot.add(hydTank);
    mountSurfaceDecal('hyd_pressure_gauge', hydTank, matGauge, [0.16 * S, 0.16 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0.08 * S, 0.06 * S] });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 1.38 * S], [0.064 * S, 1.56 * S], [0.048 * S, 1.56 * S], [0, 1.50 * S]
    ], 12);
    const exhaustStack = makeMesh('exhaust_stack_r', exhaustGeo, matChrome);
    exhaustStack.position.set(-0.92 * S, L.frameTopY + 0.04 * S, L.cabRearZ - 0.06 * S);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.16 * S, 0.86 * S, 0.16 * S, 0.028 * S, 1, 2.4), matSteel);
    heatShield.position.set(-0.92 * S, L.frameTopY + 0.62 * S, L.cabRearZ - 0.06 * S);
    chassisPivot.add(exhaustStack, heatShield);
    exhaustGeo.dispose();

    // ---- 6. Articulated Dump Bed (`bed_pivot`), Cab Guard, Gravel Load & Tailgate (`tailgate_pivot`) ----
    const bedPivot = markNamedPart(mountPivotAtLocal('bed_pivot', chassisPivot, [0, L.frameTopY + 0.06 * S, L.bedHingeZ], {
        role: 'dump_bed_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-46, 0] }
    }));
    const bedTiltRad = -dumpTilt * (42 * Math.PI / 180);
    const bedHost = makeOffsetGroup(bedPivot, 'bed_offset', { rot: [bedTiltRad, 0, 0] });

    const bedLocalCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5 - L.bedHingeZ;
    const bedLocalFrontZ = L.bedFrontZ - L.bedHingeZ;
    const bedLocalRearZ = L.bedRearZ - L.bedHingeZ;
    const wallThick = 0.10 * S;

    const bedFloor = markNamedPart(makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.14 * S, L.bedL, 0.018 * S, 2, 2.5)), matBed));
    bedFloor.position.set(0, 0.07 * S, bedLocalCenterZ);
    bedHost.add(bedFloor);

    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.bedWallH, L.bedL - 0.04 * S, 0.018 * S, 2, 2.5));
    const railCapGeo = makeRoundedBox(wallThick * 1.28, 0.08 * S, L.bedL, 0.016 * S, 1, 2.5);
    const ribGeo = makeRoundedBox(0.065 * S, L.bedWallH * 0.88, 0.085 * S, 0.012 * S, 1, 2.5);
    const ribCount = 5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`dump_bed_wall_${tag}`, wallGeo, matBed);
        wall.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), 0.14 * S + L.bedWallH * 0.5, bedLocalCenterZ);
        const cap = makeMesh(`dump_bed_rail_${tag}`, railCapGeo, matTrim);
        cap.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), 0.14 * S + L.bedWallH + 0.03 * S, bedLocalCenterZ);
        bedHost.add(wall, cap);

        mountSurfaceDecal(`bed_livery_${tag}`, wall, matSideLivery, [L.bedL * 0.52, L.bedWallH * 0.42], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005,
            offsetUV: [0, 0.06 * S]
        });

        for (let i = 0; i < ribCount; i++) {
            const u = ribCount > 1 ? i / (ribCount - 1) : 0.5;
            const rz = bedLocalRearZ + 0.24 * S + u * (L.bedL - 0.48 * S);
            if (Math.abs(rz - bedLocalCenterZ) < L.bedL * 0.28) continue;
            const rib = makeMesh(`bed_rib_${tag}_${i}`, ribGeo, matBed);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.018 * S), 0.14 * S + L.bedWallH * 0.48, rz);
            bedHost.add(rib);
        }
    }
    wallGeo.dispose();
    railCapGeo.dispose();
    ribGeo.dispose();

    const headboard = makeMesh('dump_bed_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedWallH + 0.36 * S, 0.12 * S, 0.020 * S, 2, 2.5)), matBed);
    headboard.position.set(0, 0.14 * S + (L.bedWallH + 0.36 * S) * 0.5, bedLocalFrontZ - 0.06 * S);
    const cabGuard = makeMesh('dump_bed_cab_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, 0.08 * S, 0.54 * S, 0.016 * S, 2, 2.5)), matBed);
    cabGuard.position.set(0, 0.14 * S + L.bedWallH + 0.40 * S, bedLocalFrontZ + 0.18 * S);
    cabGuard.rotation.x = 0.10;
    bedHost.add(headboard, cabGuard);

    // Sculpted Faceted Gravel Load inside the Dump Bed
    const gravelGeo = makeFaceted(makeSmoothBlob(0.76 * S, {
        wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.6,
        scaleX: (L.bedW - 0.32 * S) / (1.52 * S),
        scaleY: 0.48,
        scaleZ: (L.bedL - 0.42 * S) / (1.52 * S),
        seed: 71
    }));
    const gravelLoad = makeMesh('bed_gravel_load', gravelGeo, matGravel);
    gravelLoad.position.set(0, 0.14 * S + L.bedWallH * 0.58, bedLocalCenterZ);
    bedHost.add(gravelLoad);
    gravelGeo.dispose();

    // Articulated Rear Tailgate (`tailgate_pivot`)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', bedHost, [0, 0.14 * S + L.bedWallH - 0.04 * S, bedLocalRearZ + 0.06 * S], {
        role: 'tailgate_swing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 52] }
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [dumpTilt * (36 * Math.PI / 180), 0, 0] });
    const tailgatePanel = makeMesh('tailgate_panel', makeRecessedPanel(L.bedW - 0.18 * S, L.bedWallH - 0.04 * S, 0.09 * S, 0.075 * S, 0.032 * S, 0.012 * S), matBed);
    tailgatePanel.rotation.y = Math.PI;
    tailgatePanel.position.set(0, -(L.bedWallH - 0.04 * S) * 0.5, 0);
    tailgateHost.add(tailgatePanel);
    mountSurfaceDecal('tailgate_chevron', tailgatePanel, matRearChevron, [L.bedW * 0.78, L.bedWallH * 0.24], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [0, -0.18 * S]
    });

    // ---- 7. Coupled Telescoping Twin Hydraulic Hoists (`buildTelescopingPiston`) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `bed_hoist_${tag}`,
            chassisPivot,
            [sgn * 0.26 * S, L.frameTopY - 0.12 * S, L.bedFrontZ - 0.42 * S],
            bedHost,
            [sgn * 0.26 * S, 0.04 * S, bedLocalFrontZ - 0.38 * S],
            [0.062 * S, 0.040 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.03 * S, maxStrokeRatio: 3.4 }
        );
    }

    // ---- 8. Rear Underride Bumper, Taillights & Mudguards ----
    const rearBumper = makeMesh('rear_underride_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.20 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, L.bedRearZ + 0.14 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.18 * S, L.bedRearZ + 0.06 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.18 * S, L.bedRearZ + 0.035 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.36 * S, 0.34 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.bedRearZ + 0.12 * S);
        chassisPivot.add(tlBezel, tlLens, mudflap);
    }

    const rearGuardLen = L.is3Axle ? 2.12 * S : 1.06 * S;
    const rearGuardZ = L.is3Axle ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;
    const rearGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.055 * S, rearGuardLen, 0.014 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const guard = makeMesh(`rear_mudguard_${sgn > 0 ? 'l' : 'r'}`, rearGuardGeo, matTrim);
        guard.position.set(sgn * L.trackHalfW, L.rWheel * 2 + 0.06 * S, rearGuardZ);
        chassisPivot.add(guard);
    }
    rearGuardGeo.dispose();

    // ---- 9. Steerable Front Axle & Tandem/Single Rear Axles ----
    const axles = [['f', L.frontAxleZ, true]];
    if (L.is3Axle) {
        axles.push(['m', L.rearAxle1Z, false], ['r', L.rearAxle2Z, false]);
    } else {
        axles.push(['r', L.rearAxle1Z, false]);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of axles) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`front_fender_flare_${side}`, flareGeo, matTrim);
                flare.position.set(sgn * (L.cabWidth * 0.5 + 0.01 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            }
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
        }
    }
    flareGeo.dispose();

    // ---- 10. Sockets, Analytical Colliders & Finalize ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.cabFloorY + 0.34 * S, L.cabCenterZ - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_bed', bedHost, [0, 0.14 * S + L.bedWallH * 0.45, bedLocalCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('tow_hitch', chassisPivot, [0, L.groundClearance + 0.14 * S, L.bedRearZ + 0.04 * S], [0, Math.PI, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bedHost, { name: 'col_dump_bed', type: 'box', parentNode: bedHost, layer: 'vehicle' });

    const effectiveRearZ = L.is3Axle ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;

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
            wheelbase: Number((L.frontAxleZ - effectiveRearZ).toFixed(4))
        }
    });
}