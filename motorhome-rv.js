// Asset: motorhome_rv | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Class C Touring Motorhome RV with articulated cab & coach doors, cab-over bunk, retractable awning, roof solar/AC kit & 512px liveries.

export const meta = {
    id: 'motorhome_rv',
    name: 'Class C Motorhome RV',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'camp_shelter'],
    sceneTags: ['vehicle', 'rv', 'motorhome', 'camper', 'roadtrip', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_cream', options: ['alpine_cream', 'sunset_nomad', 'forest_overlander'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasRoofGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Touring', values: { colorway: 'alpine_cream', accentColor: '', chassisLength: 5.4, hasRoofGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Camper', values: { colorway: 'sunset_nomad', accentColor: '', chassisLength: 4.8, hasRoofGear: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Overlander Camp', values: { colorway: 'forest_overlander', accentColor: '', chassisLength: 6.0, hasRoofGear: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Campsite', values: { colorway: 'alpine_cream', accentColor: '#FF9E2C', chassisLength: 5.4, hasRoofGear: true, openAmount: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sunset Cruiser Open', values: { colorway: 'sunset_nomad', accentColor: '#2F6FD6', chassisLength: 5.7, hasRoofGear: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['camping_tent_dome', 'wooden_picnic_table', 'campfire_stone_ring', 'roadside_asphalt_highway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cream', 'sunset_nomad', 'forest_overlander'], 'alpine_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.0, 5.4);
    const hasRoofGear = options.hasRoofGear !== undefined ? Boolean(options.hasRoofGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofGear, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_cream: { body: '#F4EFE4', stripe: '#2F6FD6', stripeSub: '#D4A24C', trim: '#2E343E', awning: '#2F6FD6', rim: '#C6D0DA', caliper: '#C93B4B', light: '#FFF2CC' },
        sunset_nomad: { body: '#F7EBD9', stripe: '#C94B38', stripeSub: '#E89B3C', trim: '#362D2A', awning: '#C94B38', rim: '#D4A24C', caliper: '#FF9E2C', light: '#FFE5B4' },
        forest_overlander: { body: '#DCE3D8', stripe: '#3B6E4C', stripeSub: '#C98A3A', trim: '#262B28', awning: '#3B6E4C', rim: '#9AA6B2', caliper: '#E63946', light: '#FFF2CC' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cream;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const lightHex = pal.light;

    const totalLen = chassisLength * S;
    const halfL = totalLen * 0.5;
    const rWheelVal = 0.42 * S;
    const frontAxleZVal = halfL - 0.78 * S;
    const rearAxleZVal = -halfL + 1.24 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.14 * S;
    const doorRearZVal = doorFrontZVal - 0.86 * S;
    const coachFrontZVal = doorRearZVal - 0.04 * S;
    const coachRearZVal = -halfL + 0.06 * S;
    const coachLenVal = coachFrontZVal - coachRearZVal;

    const L = strictLayout({
        S,
        length: totalLen,
        halfL,
        cabW: 2.02 * S,
        coachW: 2.18 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        cabRoofY: 1.88 * S,
        coachRoofY: 2.58 * S,
        rWheel: rWheelVal,
        tireW: 0.30 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.88 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.42 * S,
        coachFrontZ: coachFrontZVal,
        coachRearZ: coachRearZVal,
        coachLen: coachLenVal,
        coachCenterZ: (coachFrontZVal + coachRearZVal) * 0.5,
        bunkLen: (doorFrontZVal - coachFrontZVal) + 0.44 * S,
        bunkH: (2.58 - 1.88) * S,
        entryDoorW: 0.64 * S,
        entryDoorH: 1.56 * S,
        entryDoorZ: coachFrontZVal - 0.54 * S,
        rSpare: 0.38 * S,
        awningLen: Math.min(coachLenVal - 0.42 * S, 2.75 * S),
        awningExt: (0.14 + openAmount * 1.15) * S,
        hasRoofGear,
        openAmount
    });

    const matBody = makeMat('mat_rv_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.72 });
    const matStripe = makeMat('mat_rv_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.38, metalness: 0.08 });
    const matStripeSub = makeMat('mat_rv_stripe_sub', 'cloth_accent', { color: pal.stripeSub, roughness: 0.42, metalness: 0.12 });
    const matTrim = makeMat('mat_rv_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber' });
    const matAwning = makeMat('mat_rv_awning', 'cloth_accent', { color: stripeHex, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matTire = makeMat('mat_rv_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_rv_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_rv_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_rv_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_rv_steel', 'metal_hardware', { color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matSolar = makeMat('mat_rv_solar', 'glass_clear', { color: '#1E3554', roughness: 0.12, metalness: 0.32, microKind: 'panel_lines' });
    const matGlass = makeMat('mat_rv_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matCoachGlow = makeMat('mat_rv_coach_glow', 'emissive_core', {
        color: '#2A3442', roughness: 0.45, metalness: 0.05,
        emissive: '#FFBE6B', emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFBE6B', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });
    const matHeadlight = makeMat('mat_rv_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matMarkerAmber = makeMat('mat_rv_marker_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_rv_taillight', 'emissive_core', {
        color: '#E63946', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matTireCoverDecal = makeCanvasDecal('decal_rv_spare_cover', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripeSub;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.62);
        ctx.lineTo(w * 0.36, h * 0.36);
        ctx.lineTo(w * 0.50, h * 0.52);
        ctx.lineTo(w * 0.66, h * 0.30);
        ctx.lineTo(w * 0.84, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.27, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOMAD RV', w * 0.5, h * 0.78, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.48 });

    const matSideLiveryDecal = makeCanvasDecal('decal_rv_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.04, h * 0.54);
        ctx.lineTo(w * 0.96, h * 0.34);
        ctx.lineTo(w * 0.96, h * 0.58);
        ctx.lineTo(w * 0.04, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.stripeSub;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.76);
        ctx.lineTo(w * 0.92, h * 0.62);
        ctx.lineTo(w * 0.92, h * 0.74);
        ctx.lineTo(w * 0.08, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E343E';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('EXPLORER 360', w * 0.08, h * 0.40, w * 0.68);
    }, { width: 512, height: 192, roughness: 0.34 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cream;
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_rv_body) matByName.mat_rv_body.color.set(p.body);
        if (matByName.mat_rv_stripe) matByName.mat_rv_stripe.color.set(sx);
        if (matByName.mat_rv_stripe_sub) matByName.mat_rv_stripe_sub.color.set(p.stripeSub);
        if (matByName.mat_rv_awning) matByName.mat_rv_awning.color.set(sx);
        if (matByName.mat_rv_rim) matByName.mat_rv_rim.color.set(p.rim);
        if (matByName.mat_rv_caliper) matByName.mat_rv_caliper.color.set(p.caliper);
        if (matByName.mat_rv_marker_amber) {
            setDayEmissive(matByName.mat_rv_marker_amber, '#FF9E2C', 0.25);
            setNightEmissive(matByName.mat_rv_marker_amber, '#FF9E2C', 1.45);
        }
        if (matByName.mat_rv_coach_glow) {
            setDayEmissive(matByName.mat_rv_coach_glow, '#000000', 0.0);
            setNightEmissive(matByName.mat_rv_coach_glow, '#FFBE6B', 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Arch-Cutout Lower Chassis (Van Cab + Coach Lower Skirt)
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.cabW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.76 * S, L.halfL - L.doorFrontZ - 0.08 * S),
        trunkLength: 0.24 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('rv_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // 2. Front Cab Greenhouse, Articulated Doors, Side Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('rv_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.cabW * 0.46,
        roofHalfW: L.cabW * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.30 * S,
        rearBotZ: L.doorRearZ,
        rearTopZ: L.doorRearZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabW * 0.5, openAmount: L.openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabW, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.04 * S, hudColor: '#FF9E2C'
    }, { trim: matTrim });

    // 3. Class C Coach Living Box & Aerodynamic Cab-Over Bunk
    const coachH = L.coachRoofY - (L.beltlineY - 0.03 * S);
    const coachBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coachW, coachH, L.coachLen, 0.09 * S, 2, 2.5));
    const coachBody = markNamedPart(makeMesh('rv_coach_body', coachBoxGeo, matBody));
    coachBody.position.set(0, L.beltlineY - 0.03 * S + coachH * 0.5, L.coachCenterZ);
    chassisPivot.add(coachBody);
    coachBoxGeo.dispose();

    const bunkPts = [
        [0, 0],
        [L.bunkLen, 0],
        [L.bunkLen, L.bunkH * 0.36],
        [L.bunkLen * 0.66, L.bunkH],
        [0, L.bunkH]
    ];
    const bunkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bunkPts, L.coachW * 0.94, 0.06 * S, { axis: 'x', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const bunkMesh = markNamedPart(makeMesh('rv_cabover_bunk', bunkGeo, matBody));
    bunkMesh.position.set(0, L.cabRoofY - 0.03 * S, L.coachFrontZ - 0.04 * S);
    chassisPivot.add(bunkMesh);
    bunkGeo.dispose();

    // Lower coach side trim bands & recessed exterior storage bays (strictly clear of rear wheel arch)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trimBand = makeMesh(`coach_belt_trim_${tag}`, makeRoundedBox(0.03 * S, 0.11 * S, L.coachLen - 0.12 * S, 0.01 * S, 1, 2.4), matStripe);
        trimBand.position.set(sgn * (L.coachW * 0.5 + 0.008 * S), L.beltlineY + 0.09 * S, L.coachCenterZ);
        const subBand = makeMesh(`coach_sub_trim_${tag}`, makeRoundedBox(0.026 * S, 0.055 * S, L.coachLen - 0.16 * S, 0.008 * S, 1, 2.4), matStripeSub);
        subBand.position.set(sgn * (L.coachW * 0.5 + 0.007 * S), L.beltlineY + 0.20 * S, L.coachCenterZ);
        chassisPivot.add(trimBand, subBand);

        // Rear storage locker bay aft of rear wheel well
        const rearLockerZ = L.coachRearZ + 0.42 * S;
        const rearLocker = makeMesh(`storage_bay_rear_${tag}`, makeRecessedPanel(0.06 * S, 0.44 * S, 0.62 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        rearLocker.position.set(sgn * (L.cabW * 0.5 + 0.008 * S), L.groundClearance + 0.34 * S, rearLockerZ);
        chassisPivot.add(rearLocker);

        // Cab-over bunk flank window
        const bunkWin = makeMesh(`bunk_window_${tag}`, makeRecessedPanel(0.06 * S, 0.26 * S, 0.52 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        bunkWin.position.set(sgn * (L.coachW * 0.47 + 0.012 * S), L.cabRoofY + L.bunkH * 0.46, L.coachFrontZ + L.bunkLen * 0.42);
        const bunkGlass = makeMesh(`bunk_glass_${tag}`, makeRoundedBox(0.014 * S, 0.20 * S, 0.45 * S, 0.005 * S, 1, 2.4), matGlass, false);
        bunkGlass.position.set(sgn * (L.coachW * 0.47 + 0.026 * S), L.cabRoofY + L.bunkH * 0.46, L.coachFrontZ + L.bunkLen * 0.42);
        chassisPivot.add(bunkWin, bunkGlass);

        // Side livery graphic on upper rear coach panel
        mountSurfaceDecal(`livery_coach_${tag}`, coachBody, matSideLiveryDecal, [1.18 * S, 0.40 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [0, 0.46 * S], conformToSurface: 'auto'
        });
    }

    // 4. Coach Panoramic Side Windows & Warm Interior Night Backing
    const addCoachWindow = (name, sgn, zPos, wZ, hY, yCenter) => {
        const upAxis = sgn > 0 ? '+x' : '-x';
        const frame = makeMesh(`${name}_frame`, makeRecessedPanel(0.07 * S, hY, wZ, 0.032 * S, 0.032 * S, 0.010 * S, { upAxis }), matTrim);
        frame.position.set(sgn * (L.coachW * 0.5 + 0.012 * S), yCenter, zPos);
        const backing = makeMesh(`${name}_back`, makeRoundedBox(0.010 * S, hY - 0.075 * S, wZ - 0.075 * S, 0.003 * S, 1, 2.2), matCoachGlow, false);
        backing.position.set(sgn * (L.coachW * 0.5 + 0.020 * S), yCenter, zPos);
        const pane = makeMesh(`${name}_glass`, makeRoundedBox(0.012 * S, hY - 0.07 * S, wZ - 0.07 * S, 0.004 * S, 1, 2.2), matGlass, false);
        pane.position.set(sgn * (L.coachW * 0.5 + 0.032 * S), yCenter, zPos);
        chassisPivot.add(frame, backing, pane);
    };

    // Left (+X roadside): dinette window + bedroom window
    addCoachWindow('win_roadside_fwd', 1, L.coachFrontZ - L.coachLen * 0.30, 0.96 * S, 0.62 * S, L.beltlineY + 0.72 * S);
    addCoachWindow('win_roadside_rear', 1, L.coachRearZ + L.coachLen * 0.26, 0.84 * S, 0.58 * S, L.beltlineY + 0.72 * S);
    // Right (-X curbside): panoramic lounge window aft of camper entry door
    addCoachWindow('win_curbside_rear', -1, L.coachRearZ + L.coachLen * 0.34, 1.06 * S, 0.62 * S, L.beltlineY + 0.72 * S);

    // Rear (-Z) bedroom window
    const rearWinY = L.beltlineY + 0.80 * S;
    const rearWinFrame = makeMesh('win_rear_frame', makeRecessedPanel(0.92 * S, 0.54 * S, 0.07 * S, 0.032 * S, 0.032 * S, 0.010 * S, { upAxis: '-z' }), matTrim);
    rearWinFrame.position.set(0.24 * S, rearWinY, L.coachRearZ - 0.012 * S);
    const rearWinBack = makeMesh('win_rear_back', makeRoundedBox(0.84 * S, 0.46 * S, 0.010 * S, 0.003 * S, 1, 2.2), matCoachGlow, false);
    rearWinBack.position.set(0.24 * S, rearWinY, L.coachRearZ - 0.020 * S);
    const rearWinGlass = makeMesh('win_rear_glass', makeRoundedBox(0.84 * S, 0.46 * S, 0.012 * S, 0.004 * S, 1, 2.2), matGlass, false);
    rearWinGlass.position.set(0.24 * S, rearWinY, L.coachRearZ - 0.032 * S);
    chassisPivot.add(rearWinFrame, rearWinBack, rearWinGlass);

    // 5. Articulated Curbside (-X) Coach Entry Door + Folding Step + Porch Light
    const entryDoorBotY = L.beltlineY - 0.24 * S;
    const entryDoorCenterY = entryDoorBotY + L.entryDoorH * 0.5;
    const entryJamb = makeMesh('coach_door_jamb', makeRecessedPanel(0.14 * S, L.entryDoorH + 0.08 * S, L.entryDoorW + 0.08 * S, 0.04 * S, 0.095 * S, 0.010 * S, { upAxis: '-x' }), matTrim);
    entryJamb.position.set(-L.coachW * 0.5 + 0.03 * S, entryDoorCenterY, L.entryDoorZ);
    chassisPivot.add(entryJamb);

    const coachDoorPivot = markNamedPart(mountPivotAtLocal('coach_door_pivot', chassisPivot, [
        -L.coachW * 0.5 - 0.018 * S, entryDoorCenterY, L.entryDoorZ + L.entryDoorW * 0.5
    ], { role: 'coach_entry_door', axes: ['y'], limitsDeg: { y: [0, 88] } }));
    const coachDoorHost = makeOffsetGroup(coachDoorPivot, 'coach_door_offset', { rot: [0, L.openAmount * 1.12, 0] });

    const cDoorSlab = makeMesh('coach_door_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.entryDoorH, L.entryDoorW, 0.014 * S, 2, 2.4)), matBody);
    cDoorSlab.position.set(0.012 * S, 0, -L.entryDoorW * 0.5);
    const cDoorWinFrame = makeMesh('coach_door_win_frame', makeRecessedPanel(0.038 * S, 0.44 * S, 0.34 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    cDoorWinFrame.position.set(-0.016 * S, 0.32 * S, -L.entryDoorW * 0.5);
    const cDoorGlass = makeMesh('coach_door_glass', makeRoundedBox(0.010 * S, 0.38 * S, 0.28 * S, 0.004 * S, 1, 2.2), matGlass, false);
    cDoorGlass.position.set(-0.026 * S, 0.32 * S, -L.entryDoorW * 0.5);
    const cDoorHandle = makeMesh('coach_door_handle', makeRoundedBox(0.036 * S, 0.14 * S, 0.042 * S, 0.010 * S, 1, 2.4), matSteel);
    cDoorHandle.position.set(-0.032 * S, -0.06 * S, -L.entryDoorW + 0.09 * S);
    coachDoorHost.add(cDoorSlab, cDoorWinFrame, cDoorGlass, cDoorHandle);

    // Grab rail, entry step & warm porch light beside coach door
    makeStrutBetween('coach_grab_rail', [-L.coachW * 0.5 - 0.065 * S, entryDoorBotY + 0.38 * S, L.entryDoorZ - L.entryDoorW * 0.5 - 0.09 * S], [-L.coachW * 0.5 - 0.065 * S, entryDoorBotY + 0.86 * S, L.entryDoorZ - L.entryDoorW * 0.5 - 0.09 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    const entryStep = makeMesh('coach_entry_step', makeRoundedBox(0.24 * S, 0.045 * S, L.entryDoorW * 0.92, 0.010 * S, 1, 2.4), matTrim);
    entryStep.position.set(-L.coachW * 0.5 - (0.04 + L.openAmount * 0.10) * S, L.groundClearance + 0.10 * S, L.entryDoorZ);
    const porchLight = makeMesh('coach_porch_light', makeRoundedBox(0.04 * S, 0.075 * S, 0.18 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
    porchLight.position.set(-L.coachW * 0.5 - 0.016 * S, entryDoorBotY + L.entryDoorH + 0.10 * S, L.entryDoorZ);
    chassisPivot.add(entryStep, porchLight);

    // 6. Retractable Curbside (-X) Patio Awning (Hero Asymmetry + State Knob)
    const awningZ = L.coachCenterZ - 0.08 * S;
    const awningY = L.coachRoofY - 0.12 * S;
    const awningCassette = markNamedPart(makeMesh('awning_cassette', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.awningLen, 0.025 * S, 2, 2.4)), matSteel));
    awningCassette.position.set(-L.coachW * 0.5 - 0.045 * S, awningY, awningZ);
    chassisPivot.add(awningCassette);

    const awningPivot = markNamedPart(mountPivotAtLocal('awning_pivot', chassisPivot, [
        -L.coachW * 0.5 - 0.085 * S, awningY - 0.01 * S, awningZ
    ], { role: 'awning_deploy', axes: ['z'], limitsDeg: { z: [-28, 22] } }));
    const awningHost = makeOffsetGroup(awningPivot, 'awning_offset', { rot: [0, 0, 0.16] });

    const awningCanopy = makeMesh('awning_canopy', makeRoundedBox(L.awningExt, 0.026 * S, L.awningLen - 0.08 * S, 0.008 * S, 1, 2.4), matAwning);
    awningCanopy.position.set(-L.awningExt * 0.5, 0, 0);
    const awningLeadBar = makeMesh('awning_lead_bar', makeRoundedBox(0.055 * S, 0.06 * S, L.awningLen - 0.04 * S, 0.014 * S, 1, 2.4), matSteel);
    awningLeadBar.position.set(-L.awningExt, -0.01 * S, 0);
    awningHost.add(awningCanopy, awningLeadBar);

    if (L.openAmount >= 0.35) {
        for (const zSgn of [-1, 1]) {
            const zArm = awningZ + zSgn * (L.awningLen * 0.44);
            const outerX = -L.coachW * 0.5 - 0.085 * S - L.awningExt * Math.cos(0.16);
            const outerY = awningY - 0.01 * S - L.awningExt * Math.sin(0.16);
            makeStrutBetween(`awning_leg_${zSgn > 0 ? 'f' : 'r'}`, [outerX, outerY, zArm], [-L.coachW * 0.5 - 0.02 * S, L.beltlineY - 0.10 * S, zArm], 0.016 * S, matSteel, { parent: chassisPivot });
        }
    }

    // 7. Front Bumper, Grille, Headlights, Cab-Over Marker Lights & Rear Bumper/Spare Tire
    const fBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.01, 0.22 * S, 0.24 * S, 0.032 * S, 2, 2.5)), matTrim);
    fBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL - 0.02 * S);
    const fGrille = makeMesh('front_grille', makeRecessedPanel(L.cabW * 0.58, 0.28 * S, 0.08 * S, 0.026 * S, 0.045 * S, 0.008 * S), matTrim);
    fGrille.position.set(0, L.groundClearance + 0.40 * S, L.halfL - 0.015 * S);
    const grilleBar = makeMesh('front_grille_bar', makeRoundedBox(L.cabW * 0.50, 0.045 * S, 0.032 * S, 0.010 * S, 1, 2.5), matSteel);
    grilleBar.position.set(0, L.groundClearance + 0.40 * S, L.halfL + 0.016 * S);
    const rBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.coachW * 0.98, 0.18 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matTrim);
    rBumper.position.set(0, L.groundClearance + 0.11 * S, -L.halfL - 0.01 * S);
    chassisPivot.add(fBumper, fGrille, grilleBar, rBumper);

    // Exhaust tip (asymmetric roadside +X rear)
    const exGeo = makeLatheProfile([[0.032 * S, 0], [0.040 * S, 0.02 * S], [0.040 * S, 0.18 * S], [0.028 * S, 0.18 * S]], 10);
    exGeo.rotateX(Math.PI * 0.5);
    const exPipe = makeMesh('exhaust_tip_l', exGeo, matSteel);
    exPipe.position.set(0.64 * S, L.groundClearance + 0.05 * S, -L.halfL - 0.08 * S);
    chassisPivot.add(exPipe);
    exGeo.dispose();

    // Headlights & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.42 * S, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.11 * S, 0.024 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.42 * S, L.halfL + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.34 * S, 0.07 * S, 0.020 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.86 * S, L.groundClearance + 0.48 * S, L.coachRearZ - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.26 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.86 * S, L.groundClearance + 0.48 * S, L.coachRearZ - 0.034 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // 5 Classic Amber Cab-Over Brow Clearance Lights + 3 Rear Red Clearance Lights
    for (const [idx, xOff] of [-0.66, -0.30, 0, 0.30, 0.66].entries()) {
        const mLight = makeMesh(`brow_marker_${idx}`, makeRoundedBox(0.085 * S, 0.042 * S, 0.045 * S, 0.012 * S, 1, 2.6), matMarkerAmber, false);
        mLight.position.set(xOff * S, L.coachRoofY - 0.09 * S, L.coachFrontZ + L.bunkLen * 0.72);
        chassisPivot.add(mLight);
    }
    for (const [idx, xOff] of [-0.34, 0, 0.34].entries()) {
        const rMarker = makeMesh(`rear_marker_${idx}`, makeRoundedBox(0.085 * S, 0.042 * S, 0.038 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        rMarker.position.set(xOff * S, L.coachRoofY - 0.09 * S, L.coachRearZ - 0.018 * S);
        chassisPivot.add(rMarker);
    }

    // Rear-Mounted Asymmetric Spare Tire + Hard Shell Cover + 512px Circular Badge (-X rear)
    const spareGroup = makeGroup('rear_spare_tire_assembly');
    spareGroup.position.set(-0.46 * S, L.groundClearance + 0.68 * S, L.coachRearZ - 0.14 * S);
    const spareGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rSpare * 0.88, -0.12 * S], [L.rSpare, -0.07 * S],
        [L.rSpare, 0.07 * S], [L.rSpare * 0.88, 0.12 * S], [0, 0.12 * S]
    ], 18);
    spareGeo.rotateX(Math.PI * 0.5);
    const spareCover = makeMesh('rear_spare_cover', spareGeo, matTrim);
    spareGroup.add(spareCover);
    spareGeo.dispose();
    chassisPivot.add(spareGroup);
    makeStrutBetween('spare_mount_post', [-0.46 * S, L.groundClearance + 0.68 * S, L.coachRearZ + 0.04 * S], [-0.46 * S, L.groundClearance + 0.68 * S, L.coachRearZ - 0.14 * S], 0.045 * S, matSteel, { parent: chassisPivot });
    mountSurfaceDecal('spare_cover_badge', spareCover, matTireCoverDecal, [L.rSpare * 1.62, L.rSpare * 1.62], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: false
    });

    // 8. Structure Knob: Roof A/C Unit, Dual Solar Panels, Roof Rack Rails, Skylight & Rear Ladder
    if (L.hasRoofGear) {
        const acShroud = markNamedPart(makeMesh('roof_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.24 * S, 0.96 * S, 0.055 * S, 2, 2.5, 0.86)), matBody));
        acShroud.position.set(0, L.coachRoofY + 0.11 * S, L.coachCenterZ + 0.34 * S);
        const acVent = makeMesh('roof_ac_vent', makeRecessedPanel(0.56 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.025 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        acVent.position.set(0, L.coachRoofY + 0.12 * S, L.coachCenterZ - 0.12 * S);
        chassisPivot.add(acShroud, acVent);

        const skylight = makeMesh('roof_skylight_vent', makeRoundedBox(0.46 * S, 0.11 * S, 0.46 * S, 0.03 * S, 2, 2.5), matGlass, false);
        skylight.position.set(0, L.coachRoofY + 0.05 * S, L.coachFrontZ + L.bunkLen * 0.22);
        chassisPivot.add(skylight);

        // Dual roof solar panels + mounting rails
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`roof_rail_${tag}`, makeRoundedBox(0.055 * S, 0.065 * S, L.coachLen - 0.34 * S, 0.014 * S, 1, 2.4), matSteel);
            rail.position.set(sgn * (L.coachW * 0.42), L.coachRoofY + 0.035 * S, L.coachCenterZ);
            const panelFrame = makeMesh(`solar_frame_${tag}`, makeRoundedBox(0.68 * S, 0.045 * S, 1.06 * S, 0.012 * S, 1, 2.4), matSteel);
            panelFrame.position.set(sgn * 0.42 * S, L.coachRoofY + 0.065 * S, L.coachRearZ + 0.78 * S);
            const panelCell = makeMesh(`solar_cell_${tag}`, makeRoundedBox(0.60 * S, 0.018 * S, 0.98 * S, 0.004 * S, 1, 2.4), matSolar);
            panelCell.position.set(sgn * 0.42 * S, L.coachRoofY + 0.088 * S, L.coachRearZ + 0.78 * S);
            chassisPivot.add(rail, panelFrame, panelCell);
        }

        // Rear stainless boarding ladder (+X roadside rear)
        const ladX1 = 0.56 * S;
        const ladX2 = 0.84 * S;
        const ladZ = L.coachRearZ - 0.10 * S;
        const ladBotY = L.groundClearance + 0.32 * S;
        const ladTopY = L.coachRoofY + 0.08 * S;
        makeStrutBetween('rear_ladder_stile_l', [ladX2, ladBotY, ladZ], [ladX2, ladTopY, ladZ], 0.018 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween('rear_ladder_stile_r', [ladX1, ladBotY, ladZ], [ladX1, ladTopY, ladZ], 0.018 * S, matSteel, { parent: chassisPivot });
        for (const yAnchor of [ladBotY + 0.12 * S, (ladBotY + ladTopY) * 0.5, ladTopY - 0.08 * S]) {
            makeStrutBetween(`ladder_standoff_l_${yAnchor.toFixed(2)}`, [ladX2, yAnchor, ladZ], [ladX2, yAnchor, L.coachRearZ + 0.04 * S], 0.014 * S, matSteel, { parent: chassisPivot });
            makeStrutBetween(`ladder_standoff_r_${yAnchor.toFixed(2)}`, [ladX1, yAnchor, ladZ], [ladX1, yAnchor, L.coachRearZ + 0.04 * S], 0.014 * S, matSteel, { parent: chassisPivot });
        }
        for (let i = 0; i < 6; i++) {
            const ry = ladBotY + 0.22 * S + i * ((ladTopY - ladBotY - 0.34 * S) / 5);
            makeStrutBetween(`rear_ladder_rung_${i}`, [ladX1, ry, ladZ], [ladX2, ry, ladZ], 0.013 * S, matSteel, { parent: chassisPivot });
        }
    }

    // 9. Axles, Fender Flares & Articulated Wheels (Radial AO)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.050 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.cabW * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.42 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.coachRoofY + 0.02 * S, L.coachRearZ + 0.78 * S], [0, 0, 0], { accepts: ['prop_small', 'backpack'] });

    addAutoCollider(chassisPivot, { name: 'col_rv_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_rv_coach_box',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.beltlineY + L.coachRoofY) * 0.5, L.coachCenterZ],
        halfExtents: [L.coachW * 0.5, (L.coachRoofY - L.beltlineY) * 0.5, L.coachLen * 0.5],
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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}