// Asset: prisoner_transport_bus | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero conventional corrections transport bus with arch-cutout chassis,
// openable front cab doors + rear security boarding door, barred detention windows, and 512px livery.

export const meta = {
    id: 'prisoner_transport_bus',
    name: 'Prisoner Transport Bus',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'bus', 'prisoner_transport', 'corrections', 'emergency', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'federal_white', options: ['federal_white', 'corrections_navy', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.1, min: 5.4, max: 6.8, step: 0.35 },
        hasSecurityGrilles: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Federal Corrections',
            values: { colorway: 'federal_white', accentColor: '', chassisLength: 6.1, hasSecurityGrilles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Bus',
            values: { colorway: 'corrections_navy', accentColor: '', chassisLength: 5.4, hasSecurityGrilles: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Max-Security Boarding',
            values: { colorway: 'federal_white', accentColor: '', chassisLength: 6.8, hasSecurityGrilles: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Escort Convoy',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', chassisLength: 6.1, hasSecurityGrilles: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unarmored Transfer Open',
            values: { colorway: 'corrections_navy', accentColor: '#FF9E2C', chassisLength: 6.45, hasSecurityGrilles: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['patrol_escort_suv', 'prison_security_gate', 'corrections_officer', 'roadblock_barricade_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['federal_white', 'corrections_navy', 'tactical_slate'], 'federal_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.4, 6.8, 6.1);
    const hasSecurityGrilles = options.hasSecurityGrilles !== undefined ? Boolean(options.hasSecurityGrilles) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSecurityGrilles, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        federal_white: { body: '#EAEFF5', stripe: '#223A5E', trim: '#282E38', steel: '#8B96A4', rim: '#BCC6D2', caliper: '#C93B4B', light: '#00E5FF', beacon: '#FF9E2C' },
        corrections_navy: { body: '#273A54', stripe: '#D4A24C', trim: '#1F242D', steel: '#7D8794', rim: '#B4BFC9', caliper: '#D4A24C', light: '#00E5FF', beacon: '#FF9E2C' },
        tactical_slate: { body: '#434B56', stripe: '#E07A22', trim: '#1B1F26', steel: '#6D7682', rim: '#9AA4B0', caliper: '#E07A22', light: '#00E5FF', beacon: '#FF3B4E' }
    };
    const pal = PALETTES[colorway] || PALETTES.federal_white;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = pal.beacon;

    const rWheel = 0.44 * S;
    const tireW = 0.30 * S;
    const rearTireW = 0.36 * S;
    const busLen = chassisLength * S;
    const halfL = busLen * 0.5;
    const frontAxleZ = busLen * 0.355;
    const rearAxleZ = -busLen * 0.285;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.90 * S;
    const hoodLength = Math.max(0.95 * S, halfL - doorFrontZ);
    const coachStartZ = doorRearZ - 0.04 * S;
    const coachEndZ = -halfL + 0.04 * S;
    const coachLen = Math.max(2.2 * S, coachStartZ - coachEndZ);
    const winCount = chassisLength >= 6.4 ? 4 : 3;

    const L = strictLayout({
        S, length: busLen, halfL, width: 2.26 * S, groundClearance: 0.28 * S,
        beltlineY: 1.14 * S, roofY: 2.24 * S, rWheel, tireW, rearTireW,
        frontAxleZ, rearAxleZ, trackHalfW: 0.96 * S, rearTrackHalfW: 0.92 * S,
        doorFrontZ, doorRearZ, doorBotY: 0.44 * S, hoodLength,
        coachStartZ, coachEndZ, coachLen, coachCenterZ: (coachStartZ + coachEndZ) * 0.5,
        coachHalfW: 1.09 * S, roofHalfW: 1.01 * S, winCount,
        rearDoorW: 0.88 * S, rearDoorH: 1.62 * S, rearDoorBotY: 0.42 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matBody = makeMat('mat_bus_body', 'primary_surface', { color: pal.body, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.65, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_bus_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.32, metalness: 0.10 });
    const matTrim = makeMat('mat_bus_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matSteel = makeMat('mat_bus_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_bus_cage', 'metal_hardware', { color: '#333A44', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matChrome = makeMat('mat_bus_chrome', 'metal_hardware', { color: '#D4DDE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_bus_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bus_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bus_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bus_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', { color: '#78B6D6', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matDarkGlass = makeMat('mat_bus_cell_glass', 'glass_clear', { color: '#2B4254', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false });
    const matInterior = makeMat('mat_bus_interior', 'secondary_trim', { color: '#3B424D', roughness: 0.82, metalness: 0.04 });

    const matHeadlight = makeMat('mat_bus_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStrobeBlue = makeMat('mat_bus_strobe_blue', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matAmber = makeMat('mat_bus_amber', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28, nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_bus_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_bus_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.12, w, h * 0.26);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.42, w, h * 0.06);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DEPARTMENT OF CORRECTIONS', w * 0.56, h * 0.25, w * 0.78);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('PRISONER TRANSPORT  ·  UNIT 407', w * 0.56, h * 0.68, w * 0.78);
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.14);
        ctx.lineTo(w * 0.16, h * 0.22);
        ctx.lineTo(w * 0.145, h * 0.78);
        ctx.lineTo(w * 0.10, h * 0.88);
        ctx.lineTo(w * 0.055, h * 0.78);
        ctx.lineTo(w * 0.04, h * 0.22);
        ctx.closePath();
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#1E2736';
        ctx.stroke();
        ctx.fillStyle = '#1E2736';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('DOC', w * 0.10, h * 0.52, w * 0.10);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.08 });

    const roofDecalMat = makeCanvasDecal('mat_bus_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.68);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.10, h * 0.20, w * 0.80, h * 0.60);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DOC-407', w * 0.5, h * 0.52, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const rearDecalMat = makeCanvasDecal('mat_bus_rear_warn', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A817';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 56, h);
            ctx.lineTo(i * 56 + 24, h);
            ctx.lineTo(i * 56 + 52, 0);
            ctx.lineTo(i * 56 + 28, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#141820';
        ctx.fillRect(w * 0.14, h * 0.20, w * 0.72, h * 0.60);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECURE TRANSPORT · KEEP BACK', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 144, roughness: 0.40, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.federal_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bus_body) matByName.mat_bus_body.color.set(p.body);
        if (matByName.mat_bus_stripe) matByName.mat_bus_stripe.color.set(p.stripe);
        if (matByName.mat_bus_trim) matByName.mat_bus_trim.color.set(p.trim);
        if (matByName.mat_bus_steel) matByName.mat_bus_steel.color.set(p.steel);
        if (matByName.mat_bus_rim) matByName.mat_bus_rim.color.set(p.rim);
        if (matByName.mat_bus_caliper) matByName.mat_bus_caliper.color.set(p.caliper);
        if (matByName.mat_bus_strobe_blue) {
            matByName.mat_bus_strobe_blue.color.set(lx);
            setDayEmissive(matByName.mat_bus_strobe_blue, lx, 0.35);
            setNightEmissive(matByName.mat_bus_strobe_blue, lx, 1.65);
        }
        if (matByName.mat_bus_amber) {
            matByName.mat_bus_amber.color.set(p.beacon);
            setDayEmissive(matByName.mat_bus_amber, p.beacon, 0.28);
            setNightEmissive(matByName.mat_bus_amber, p.beacon, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Arch-Cutout Lower Bus Chassis
    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodLength: L.hoodLength, hoodSlopeDrop: 0.14 * S, trunkLength: 0.04 * S, trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.rearTireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('bus_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Side rub-rails (heavy black rubber/steel impact strips between wheels)
    const railLen = Math.max(0.8 * S, (L.doorRearZ - 0.12 * S) - (L.rearAxleZ + L.rWheel + 0.18 * S));
    const railZ = ((L.doorRearZ - 0.12 * S) + (L.rearAxleZ + L.rWheel + 0.18 * S)) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`side_rub_rail_${tag}`, makeRoundedBox(0.05 * S, 0.09 * S, railLen, 0.012 * S, 2, smooth), matTrim);
        rubRail.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.groundClearance + 0.24 * S, railZ);
        const stripeBand = makeMesh(`side_stripe_${tag}`, makeRoundedBox(0.024 * S, 0.14 * S, L.coachLen - 0.12 * S, 0.008 * S, 1, smooth), matStripe);
        stripeBand.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.beltlineY - 0.14 * S, L.coachCenterZ);
        chassisPivot.add(rubRail, stripeBand);
    }

    // 2. Front Cab Greenhouse, Articulated Doors, Mirrors & Interior w/ Floor-to-Roof Security Partition Cage
    const gh = buildVehicleGreenhouse('bus_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.coachHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ - 0.04 * S, rearTopZ: L.doorRearZ - 0.04 * S,
        roofThick: 0.11 * S, pillarRadius: 0.048 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const doorRes = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5,
            openAmount, maxOpenDeg: 62
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, doorRes, { body: matTrim, trim: matDarkIron, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 7
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matDarkIron });

    // 3. Rear Detention Coach Upper Body & Recessed Barred Windows
    const upperH = L.roofY - L.beltlineY - 0.05 * S;
    const upperY = L.beltlineY + upperH * 0.5 - 0.01 * S;
    const coachBody = markNamedPart(makeMesh(
        'detention_coach_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coachHalfW * 2.0, upperH, L.coachLen, 0.055 * S, 2, smooth, 0.94)),
        matBody
    ));
    coachBody.position.set(0, upperY, L.coachCenterZ);
    chassisPivot.add(coachBody);

    // Roof crown fairing spanning cab & detention coach smoothly
    const fullRoofFrontZ = L.doorFrontZ - 0.24 * S;
    const fullRoofBackZ = L.coachEndZ + 0.02 * S;
    const fullRoofLen = fullRoofFrontZ - fullRoofBackZ;
    const fullRoofCenterZ = (fullRoofFrontZ + fullRoofBackZ) * 0.5;
    const roofCap = markNamedPart(makeMesh(
        'bus_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.02, 0.13 * S, fullRoofLen, 0.045 * S, 2, smooth)),
        matBody
    ));
    roofCap.position.set(0, L.roofY + 0.01 * S, fullRoofCenterZ);
    chassisPivot.add(roofCap);

    // Roof rain gutters
    for (const sgn of [-1, 1]) {
        const gutter = makeMesh(`roof_gutter_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.04 * S, fullRoofLen - 0.12 * S, 0.008 * S, 1, smooth), matTrim);
        gutter.position.set(sgn * (L.roofHalfW + 0.01 * S), L.roofY - 0.02 * S, fullRoofCenterZ);
        chassisPivot.add(gutter);
    }

    // Side detention windows (narrow high-security recessed bays + optional steel bar cages)
    const winSpanZ = L.coachLen - 0.52 * S;
    const winStepZ = winSpanZ / L.winCount;
    const winW = Math.min(0.76 * S, winStepZ * 0.72);
    const winH = 0.44 * S;
    const winY = L.beltlineY + upperH * 0.56;
    const sideWallX = L.coachHalfW - 0.015 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        for (let i = 0; i < L.winCount; i++) {
            const wz = (L.coachStartZ - 0.26 * S) - (i + 0.5) * winStepZ;
            const frame = makeMesh(
                `cell_win_frame_${tag}_${i + 1}`,
                makeRecessedPanel(0.06 * S, winH, winW, 0.036 * S, 0.036 * S, 0.008 * S, { upAxis }),
                matTrim
            );
            frame.position.set(sgn * (sideWallX + 0.012 * S), winY, wz);
            const pane = makeMesh(
                `cell_win_glass_${tag}_${i + 1}`,
                makeRoundedBox(0.018 * S, winH - 0.07 * S, winW - 0.07 * S, 0.004 * S, 1, smooth),
                matDarkGlass, false
            );
            pane.position.set(sgn * (sideWallX + 0.016 * S), winY, wz);
            chassisPivot.add(frame, pane);

            if (hasSecurityGrilles) {
                const cageX = sgn * (sideWallX + 0.052 * S);
                const cageTop = makeMesh(`win_cage_top_${tag}_${i + 1}`, makeRoundedBox(0.03 * S, 0.032 * S, winW + 0.02 * S, 0.006 * S, 1, smooth), matDarkIron);
                cageTop.position.set(cageX, winY + winH * 0.44, wz);
                const cageBot = makeMesh(`win_cage_bot_${tag}_${i + 1}`, makeRoundedBox(0.03 * S, 0.032 * S, winW + 0.02 * S, 0.006 * S, 1, smooth), matDarkIron);
                cageBot.position.set(cageX, winY - winH * 0.44, wz);
                chassisPivot.add(cageTop, cageBot);
                for (let b = 0; b < 4; b++) {
                    const bz = wz + ((b / 3) - 0.5) * (winW - 0.10 * S);
                    const bar = makeMesh(`win_bar_${tag}_${i + 1}_${b + 1}`, makeRoundedBox(0.022 * S, winH * 0.88, 0.022 * S, 0.005 * S, 1, smooth), matDarkIron);
                    bar.position.set(cageX, winY, bz);
                    chassisPivot.add(bar);
                }
            }
        }
    }

    // 4. Front Hood Fascia, Grille, Headlights, Clearance Markers & Optional Heavy Push-Bumper
    const frontZ = L.halfL;
    const hoodCenterZ = (frontZ + L.doorFrontZ) * 0.5;
    const hoodCowl = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.09 * S, L.hoodLength * 0.78, 0.024 * S, 2, smooth)), matBody);
    hoodCowl.position.set(0, L.beltlineY - 0.04 * S, hoodCenterZ - 0.04 * S);
    const frontBumper = markNamedPart(makeMesh('front_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.22 * S, 0.028 * S, 2, smooth)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, frontZ + 0.04 * S);
    const frontGrille = markNamedPart(makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.52, 0.44 * S, 0.09 * S, 0.035 * S, 0.05 * S, 0.010 * S), matDarkIron));
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, frontZ - 0.008 * S);
    chassisPivot.add(hoodCowl, frontBumper, frontGrille);

    for (let s = 0; s < 4; s++) {
        const slat = makeMesh(`grille_slat_${s + 1}`, makeRoundedBox(L.width * 0.45, 0.024 * S, 0.028 * S, 0.005 * S, 1, smooth), matChrome);
        slat.position.set(0, L.groundClearance + (0.31 + s * 0.085) * S, frontZ + 0.012 * S);
        chassisPivot.add(slat);
    }

    // Headlights & Amber Turn Signals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, frontZ - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, smooth), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.44 * S, frontZ + 0.016 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, smooth), matAmber, false);
        turnLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.29 * S, frontZ + 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, turnLens);
    }

    // 5 Roof Brow Clearance Marker Lights
    for (let m = 0; m < 5; m++) {
        const mx = (m - 2) * 0.34 * S;
        const marker = makeMesh(`roof_marker_f_${m + 1}`, makeRoundedBox(0.08 * S, 0.038 * S, 0.045 * S, 0.008 * S, 1, smooth), matAmber, false);
        marker.position.set(mx, L.roofY + 0.04 * S, fullRoofFrontZ + 0.01 * S);
        chassisPivot.add(marker);
    }

    // Optional Front Push-Bumper Ram & Roof Emergency Lightbar + Siren
    if (hasSecurityGrilles) {
        const pushFrame = markNamedPart(makeMesh('front_push_bumper_top', makeRoundedBox(1.18 * S, 0.06 * S, 0.07 * S, 0.012 * S, 1, smooth), matDarkIron));
        pushFrame.position.set(0, L.groundClearance + 0.64 * S, frontZ + 0.16 * S);
        const pushMid = makeMesh('front_push_bumper_mid', makeRoundedBox(1.14 * S, 0.05 * S, 0.06 * S, 0.010 * S, 1, smooth), matDarkIron);
        pushMid.position.set(0, L.groundClearance + 0.42 * S, frontZ + 0.16 * S);
        chassisPivot.add(pushFrame, pushMid);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`push_upright_${tag}`, makeRoundedBox(0.08 * S, 0.62 * S, 0.14 * S, 0.014 * S, 2, smooth), matDarkIron);
            upright.position.set(sgn * 0.46 * S, L.groundClearance + 0.42 * S, frontZ + 0.14 * S);
            chassisPivot.add(upright);
        }

        // Emergency Roof Lightbar (Blue + Amber split + Center Siren Housing)
        const lbZ = fullRoofFrontZ - 0.28 * S;
        const lbBase = markNamedPart(makeMesh('roof_lightbar_base', makeRoundedBox(1.26 * S, 0.06 * S, 0.26 * S, 0.016 * S, 2, smooth), matTrim));
        lbBase.position.set(0, L.roofY + 0.10 * S, lbZ);
        const lbBlueL = makeMesh('roof_lightbar_blue_l', makeRoundedBox(0.42 * S, 0.11 * S, 0.22 * S, 0.022 * S, 2, smooth), matStrobeBlue, false);
        lbBlueL.position.set(0.38 * S, L.roofY + 0.16 * S, lbZ);
        const lbAmberR = makeMesh('roof_lightbar_amber_r', makeRoundedBox(0.42 * S, 0.11 * S, 0.22 * S, 0.022 * S, 2, smooth), matAmber, false);
        lbAmberR.position.set(-0.38 * S, L.roofY + 0.16 * S, lbZ);
        const lbSiren = makeMesh('roof_lightbar_siren', makeRoundedBox(0.28 * S, 0.11 * S, 0.24 * S, 0.018 * S, 2, smooth), matDarkIron);
        lbSiren.position.set(0, L.roofY + 0.16 * S, lbZ);
        chassisPivot.add(lbBase, lbBlueL, lbAmberR, lbSiren);
    }

    // 5. Roof Equipment (Dual HVAC Units, Escape Hatch, Comms Antenna & Asymmetric Right-Side Searchlight)
    const hvacFront = markNamedPart(makeMesh('roof_hvac_unit_1', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.20 * S, 0.92 * S, 0.036 * S, 2, smooth)), matSteel));
    hvacFront.position.set(0, L.roofY + 0.14 * S, L.coachStartZ - 0.82 * S);
    const hvacGrille = makeMesh('roof_hvac_grille_1', makeRecessedPanel(0.86 * S, 0.05 * S, 0.64 * S, 0.04 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matDarkIron);
    hvacGrille.position.set(0, L.roofY + 0.24 * S, L.coachStartZ - 0.82 * S);
    const escapeHatch = makeMesh('roof_escape_hatch', makeRoundedBox(0.68 * S, 0.09 * S, 0.68 * S, 0.022 * S, 2, smooth), matTrim);
    escapeHatch.position.set(0, L.roofY + 0.095 * S, L.coachEndZ + 0.72 * S);
    const rearBeacon = makeMesh('roof_rear_beacon', makeRoundedBox(0.22 * S, 0.11 * S, 0.18 * S, 0.025 * S, 2, smooth), matAmber, false);
    rearBeacon.position.set(0, L.roofY + 0.11 * S, L.coachEndZ + 0.22 * S);
    chassisPivot.add(hvacFront, hvacGrille, escapeHatch, rearBeacon);

    // Centerline roof antenna + asymmetric right-side searchlight pod & whip mast
    const antBase = makeMesh('roof_antenna_base', makeRoundedBox(0.12 * S, 0.08 * S, 0.24 * S, 0.018 * S, 2, smooth), matTrim);
    antBase.position.set(0, L.roofY + 0.09 * S, L.coachEndZ + 0.44 * S);
    const whipMast = makeStrutBetween('roof_comms_mast', [-0.74 * S, L.roofY + 0.04 * S, L.coachEndZ + 0.36 * S], [-0.78 * S, L.roofY + 0.68 * S, L.coachEndZ + 0.26 * S], [0.022 * S, 0.008 * S], matDarkIron, { parent: chassisPivot });
    const searchPod = makeMesh('roof_searchlight_pod', makeRoundedBox(0.22 * S, 0.16 * S, 0.24 * S, 0.03 * S, 2, smooth), matDarkIron);
    searchPod.position.set(-0.76 * S, L.roofY + 0.13 * S, fullRoofFrontZ - 0.62 * S);
    const searchLens = makeMesh('roof_searchlight_lens', makeRoundedBox(0.14 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, smooth), matHeadlight, false);
    searchLens.position.set(-0.76 * S, L.roofY + 0.13 * S, fullRoofFrontZ - 0.50 * S);
    chassisPivot.add(antBase, whipMast, searchPod, searchLens);

    // 6. Rear Facade, Recessed Boarding Alcove & Articulated Rear Security Door
    const rearZ = -L.halfL;
    const rearAlcove = markNamedPart(makeMesh(
        'rear_boarding_alcove',
        makeRecessedPanel(L.rearDoorW + 0.10 * S, L.rearDoorH + 0.08 * S, 0.20 * S, 0.05 * S, 0.15 * S, 0.010 * S, { upAxis: '-z' }),
        matInterior
    ));
    rearAlcove.position.set(0, L.rearDoorBotY + L.rearDoorH * 0.5, rearZ + 0.07 * S);
    chassisPivot.add(rearAlcove);

    // Articulated Rear Detention Boarding Door (hinged at +X left jamb, swings outward around Y)
    const rearDoorPivot = markNamedPart(mountPivotAtLocal('rear_door_pivot', chassisPivot, [L.rearDoorW * 0.5, L.rearDoorBotY + L.rearDoorH * 0.5, rearZ - 0.01 * S], {
        role: 'door_hinge', axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const rearDoorHost = makeOffsetGroup(rearDoorPivot, 'rear_door_offset', { rot: [0, openAmount * 1.15, 0] });
    const rearDoorSlab = markNamedPart(makeMesh('rear_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.08 * S, 0.018 * S, 2, smooth)), matBody));
    rearDoorSlab.position.set(-L.rearDoorW * 0.5, 0, -0.02 * S);
    const rearWinFrame = makeMesh('rear_door_win_frame', makeRecessedPanel(0.56 * S, 0.44 * S, 0.06 * S, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    rearWinFrame.position.set(-L.rearDoorW * 0.5, 0.36 * S, -0.05 * S);
    const rearWinGlass = makeMesh('rear_door_win_glass', makeRoundedBox(0.48 * S, 0.36 * S, 0.02 * S, 0.004 * S, 1, smooth), matDarkGlass, false);
    rearWinGlass.position.set(-L.rearDoorW * 0.5, 0.36 * S, -0.052 * S);
    const rearLockBar = makeMesh('rear_door_lock_bar', makeRoundedBox(0.055 * S, 0.52 * S, 0.055 * S, 0.012 * S, 1, smooth), matSteel);
    rearLockBar.position.set(-L.rearDoorW + 0.12 * S, -0.06 * S, -0.072 * S);
    const rearHandle = makeMesh('rear_door_handle', makeRoundedBox(0.16 * S, 0.045 * S, 0.05 * S, 0.008 * S, 1, smooth), matChrome);
    rearHandle.position.set(-L.rearDoorW + 0.18 * S, -0.06 * S, -0.095 * S);
    rearDoorHost.add(rearDoorSlab, rearWinFrame, rearWinGlass, rearLockBar, rearHandle);

    if (hasSecurityGrilles) {
        for (let b = 0; b < 3; b++) {
            const bx = -L.rearDoorW * 0.5 + (b - 1) * 0.14 * S;
            const rBar = makeMesh(`rear_door_bar_${b + 1}`, makeRoundedBox(0.022 * S, 0.40 * S, 0.022 * S, 0.005 * S, 1, smooth), matDarkIron);
            rBar.position.set(bx, 0.36 * S, -0.088 * S);
            rearDoorHost.add(rBar);
        }
    }

    // Rear Bumper Step, Taillights, Reverse Lights, Grab Rails & Exhaust Pipe
    const rearBumper = markNamedPart(makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.24 * S, 0.026 * S, 2, smooth)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, rearZ - 0.06 * S);
    const rearHeader = makeMesh('rear_warn_header', makeRoundedBox(L.width * 0.84, 0.24 * S, 0.04 * S, 0.008 * S, 1, smooth), matTrim);
    rearHeader.position.set(0, L.roofY - 0.14 * S, rearZ - 0.004 * S);
    chassisPivot.add(rearBumper, rearHeader);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.36 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.82 * S, L.groundClearance + 0.58 * S, rearZ + 0.006 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, smooth), matTailLight, false);
        tlRed.position.set(sgn * 0.82 * S, L.groundClearance + 0.65 * S, rearZ - 0.018 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.16 * S, 0.09 * S, 0.024 * S, 0.006 * S, 1, smooth), matAmber, false);
        tlAmber.position.set(sgn * 0.82 * S, L.groundClearance + 0.50 * S, rearZ - 0.018 * S);
        const grabBar = makeStrutBetween(`rear_grab_${tag}`, [sgn * 0.56 * S, L.rearDoorBotY + 0.22 * S, rearZ - 0.06 * S], [sgn * 0.56 * S, L.rearDoorBotY + 0.92 * S, rearZ - 0.06 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.rearTireW * 0.95, 0.30 * S, 0.03 * S, 0.006 * S, 1, smooth), matTrim);
        mudflap.position.set(sgn * L.rearTrackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.14 * S);
        chassisPivot.add(tlBezel, tlRed, tlAmber, grabBar, mudflap);
    }

    // Underbody Asymmetric Details: Fuel Tank (+X left) & Tool/Battery Locker (-X right) + Exhaust Pipe
    const fuelTank = makeMesh('underbody_fuel_tank', makeRoundedBox(0.32 * S, 0.30 * S, 0.92 * S, 0.06 * S, 2, smooth), matSteel);
    fuelTank.position.set(L.width * 0.44, L.groundClearance + 0.10 * S, railZ);
    const toolLocker = makeMesh('underbody_tool_locker', makeRecessedPanel(0.24 * S, 0.30 * S, 0.78 * S, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: '-x' }), matDarkIron);
    toolLocker.position.set(-L.width * 0.45, L.groundClearance + 0.12 * S, railZ);
    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.24 * S], [0.036 * S, 0.24 * S], [0, 0.22 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('rear_exhaust_pipe', exhaustGeo, matChrome);
    exhaustPipe.position.set(0.68 * S, L.groundClearance + 0.04 * S, rearZ - 0.14 * S);
    exhaustGeo.dispose();
    chassisPivot.add(fuelTank, toolLocker, exhaustPipe);

    // 7. 512px Livery & Safety Decals (Mounted cleanly on outer unobstructed surfaces)
    const liveryW = Math.min(2.10 * S, L.coachLen * 0.62);
    const liveryH = 0.58 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const decalPlate = makeMesh(`livery_carrier_${tag}`, makeRoundedBox(0.016 * S, liveryH + 0.04 * S, liveryW + 0.08 * S, 0.004 * S, 1, smooth), matBody);
        decalPlate.position.set(sgn * (L.width * 0.5 + 0.002 * S), L.beltlineY - 0.38 * S, L.coachCenterZ);
        chassisPivot.add(decalPlate);
        mountSurfaceDecal(`decal_side_${tag}`, decalPlate, sideDecalMat, [liveryW, liveryH], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: false
        });
    }
    mountSurfaceDecal('decal_roof_id', roofCap, roofDecalMat, [1.45 * S, 0.72 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.32 * S], conformToSurface: false
    });
    mountSurfaceDecal('decal_rear_warn', rearHeader, rearDecalMat, [L.width * 0.78, 0.20 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: false
    });

    // 8. Heavy Commercial Wheels, Steer Pivots, Axle Bridges & Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer, tHalfW, tW] of [
        ['f', L.frontAxleZ, true, L.trackHalfW, L.tireW],
        ['r', L.rearAxleZ, false, L.rearTrackHalfW, L.rearTireW]
    ]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-tHalfW, L.rWheel, zPos], [tHalfW, L.rWheel, zPos], 0.062 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * tHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * tHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: tW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 9. Sockets (Driver + 8 Indexed Prisoner Transport Seats) & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.groundClearance + 0.48 * S, L.doorFrontZ - 0.48 * S], [0, 0, 0], { accepts: ['character_driver'] });

    const seatRowCount = 4;
    for (let row = 0; row < seatRowCount; row++) {
        const sz = (L.coachStartZ - 0.48 * S) - row * ((L.coachLen - 0.96 * S) / (seatRowCount - 1));
        addSocket(`passenger_seat_${row * 2 + 1}`, chassisPivot, [0.58 * S, L.groundClearance + 0.44 * S, sz], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
        addSocket(`passenger_seat_${row * 2 + 2}`, chassisPivot, [-0.58 * S, L.groundClearance + 0.44 * S, sz], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_bus_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}