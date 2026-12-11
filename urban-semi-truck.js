// Asset: urban_semi_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero urban semi-truck tractor (6x4 / 4x2) with arch-cutout hood,
// articulated cab doors, LHD interior, twin exhaust stacks, saddle tanks & fifth-wheel deck.

export const meta = {
    id: 'urban_semi_truck',
    name: 'Urban Semi Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tow_hitch'],
    sceneTags: ['vehicle', 'truck', 'semi', 'urban', 'freight', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_crimson', options: ['metro_crimson', 'cobalt_freight', 'amber_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.8, max: 7.2, step: 0.2 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro 6x4 Tractor', values: { colorway: 'metro_crimson', accentColor: '', chassisLength: 6.4, axleCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4x2 Day Cab', values: { colorway: 'amber_express', accentColor: '', chassisLength: 5.8, axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Haul Open Cab', values: { colorway: 'cobalt_freight', accentColor: '', chassisLength: 7.2, axleCount: 3, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express 6x4', values: { colorway: 'cobalt_freight', accentColor: '#00E5FF', chassisLength: 6.6, axleCount: 3, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'City 4x2 Open Door', values: { colorway: 'amber_express', accentColor: '#FF9E2C', chassisLength: 6.0, axleCount: 2, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_cargo_trailer', 'city_asphalt_road', 'warehouse_loading_dock', 'urban_delivery_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_crimson', 'cobalt_freight', 'amber_express'], 'metro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.8, 7.2, 6.4);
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
        metro_crimson: { body: '#C93B4B', stripe: '#EEF5FB', trim: '#252A34', steel: '#3A414A', rim: '#C6D0DA', caliper: '#FF9E2C', light: '#FFF3D6', unit: 'M-08' },
        cobalt_freight: { body: '#2F6FD6', stripe: '#EEF5FB', trim: '#202630', steel: '#363D47', rim: '#C2CDD8', caliper: '#00E5FF', light: '#D8F6FF', unit: 'CF-24' },
        amber_express: { body: '#E08E2B', stripe: '#252A34', trim: '#232830', steel: '#3B424C', rim: '#D4DCE4', caliper: '#C93B4B', light: '#FFF1CC', unit: 'AX-12' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const cabFrontZRaw = chassisLength * 0.5;
    const frontAxleZRaw = cabFrontZRaw - 1.10;
    const doorFrontZRaw = frontAxleZRaw - 0.72;
    const doorRearZRaw = doorFrontZRaw - 1.04;
    const cabRearZRaw = doorRearZRaw - (axleCount === 3 ? 0.68 : 0.44);
    const rearAxle1ZRaw = -chassisLength * 0.5 + (axleCount === 3 ? 1.88 : 1.16);
    const rearAxle2ZRaw = -chassisLength * 0.5 + 0.68;
    const rearAxleMidZRaw = axleCount === 3 ? (rearAxle1ZRaw + rearAxle2ZRaw) * 0.5 : rearAxle1ZRaw;

    const L = strictLayout({
        S,
        axleCount,
        length: chassisLength * S,
        cabWidth: 2.26 * S,
        cabHalfW: 1.13 * S,
        frameWidth: 0.98 * S,
        frameHalfW: 0.49 * S,
        groundClearance: 0.34 * S,
        frameTopY: 0.96 * S,
        frameBotY: 0.72 * S,
        doorBotY: 0.78 * S,
        beltlineY: 1.54 * S,
        roofY: 2.58 * S,
        rWheel: 0.50 * S,
        tireW: 0.34 * S,
        rTank: 0.29 * S,
        rStack: 0.068 * S,
        trackHalfW: 0.96 * S,
        cabFrontZ: cabFrontZRaw * S,
        frontAxleZ: frontAxleZRaw * S,
        doorFrontZ: doorFrontZRaw * S,
        doorRearZ: doorRearZRaw * S,
        cabRearZ: cabRearZRaw * S,
        cabLen: (cabFrontZRaw - cabRearZRaw) * S,
        cabCenterZ: ((cabFrontZRaw + cabRearZRaw) * 0.5) * S,
        rearAxle1Z: rearAxle1ZRaw * S,
        rearAxle2Z: rearAxle2ZRaw * S,
        rearAxleMidZ: rearAxleMidZRaw * S,
        rearEndZ: -chassisLength * 0.5 * S,
        fifthWheelY: 1.16 * S,
        fifthWheelZ: (rearAxleMidZRaw + 0.08) * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14,
        hdrClearcoat: 0.78, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAluminum = makeMat('mat_truck_aluminum', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matInterior = makeMat('mat_truck_interior', 'secondary_trim', {
        color: '#2B303A', roughness: 0.80, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHoseRed = makeMat('mat_truck_hose_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.62, metalness: 0.04, microKind: 'rubber'
    });
    const matHoseBlue = makeMat('mat_truck_hose_blue', 'cloth_accent', {
        color: '#2F6FD6', roughness: 0.62, metalness: 0.04, microKind: 'rubber'
    });
    const matLight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_truck_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_truck_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, 56, w - 48, 28);
        ctx.fillRect(24, 98, w - 120, 14);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w - 86, 98, 62, 14);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unit, 28, 178, w - 56);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D6DFE8';
        ctx.fillText('URBAN FREIGHT', 28, 224, w - 56);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

    const matBadgeDecal = makeCanvasDecal('mat_truck_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#202630';
        ctx.beginPath();
        ctx.roundRect(18, 22, w - 36, h - 44, 24);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UF-8', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.26, metalness: 0.35 });

    const matRearPlateDecal = makeCanvasDecal('mat_truck_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#252A34';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(0, h - 22, w, 22);
        ctx.fillStyle = '#1E2229';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRK-804', w * 0.5, h * 0.54, w - 36);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.1, transparent: false });

    const matChevronDecal = makeCanvasDecal('mat_truck_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FF9E2C';
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 90, h);
            ctx.lineTo(i * 90 + 44, h);
            ctx.lineTo(i * 90 + 108, 0);
            ctx.lineTo(i * 90 + 64, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_steel) matByName.mat_truck_steel.color.set(p.steel);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(lx);
            setDayEmissive(matByName.mat_truck_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_truck_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Cab + Hood Lower Chassis with Arch Cutout & Door Aperture
    const cabChassisGeo = makeWheelWellChassis({
        length: L.cabLen,
        width: L.cabWidth,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.20 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.cabFrontZ - L.doorFrontZ,
        trunkLength: 0.0,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }]
    });
    const cabLowerMesh = markNamedPart(makeMesh('truck_cab_lower', cabChassisGeo, matBody));
    cabLowerMesh.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabLowerMesh);
    cabChassisGeo.dispose();

    // Hood center power dome + side intake louvers
    const hoodLen = L.cabFrontZ - L.doorFrontZ;
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.09 * S, hoodLen * 0.78, 0.026 * S, 2, 2.5)), matBody);
    hoodDome.position.set(0, L.beltlineY - 0.07 * S, L.doorFrontZ + hoodLen * 0.46);
    hoodDome.rotation.x = 0.095;
    chassisPivot.add(hoodDome);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`hood_intake_${tag}`, makeRecessedPanel(0.06 * S, 0.22 * S, 0.44 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.cabHalfW - 0.01 * S), L.beltlineY - 0.24 * S, L.doorFrontZ + 0.34 * S);
        chassisPivot.add(louver);
    }

    // 2. Heavy Steel Ladder Frame Rails & Crossmembers
    const frameLen = L.cabFrontZ - L.rearEndZ - 0.36 * S;
    const frameCenterZ = (L.cabFrontZ - 0.26 * S + L.rearEndZ + 0.10 * S) * 0.5;
    const railH = L.frameTopY - L.frameBotY;
    const railY = (L.frameTopY + L.frameBotY) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, railH, frameLen, 0.014 * S, 2, 2.6)), matSteel);
        rail.position.set(sgn * (L.frameHalfW - 0.055 * S), railY, frameCenterZ);
        chassisPivot.add(rail);
    }
    for (const [idx, cz] of [L.cabRearZ - 0.22 * S, L.rearAxle1Z, L.rearEndZ + 0.18 * S].entries()) {
        const cross = makeMesh(`frame_crossmember_${idx + 1}`, makeRoundedBox(L.frameWidth - 0.08 * S, railH * 0.72, 0.14 * S, 0.014 * S, 1, 2.5), matSteel);
        cross.position.set(0, railY, cz);
        chassisPivot.add(cross);
    }

    // 3. Front Chrome Bumper, Recessed Radiator Grille, Headlights & Emblem
    const bumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth + 0.08 * S, 0.36 * S, 0.28 * S, 0.026 * S, 2, 2.5)), matChrome));
    bumper.position.set(0, L.groundClearance + 0.18 * S, L.cabFrontZ + 0.05 * S);
    chassisPivot.add(bumper);

    const grille = markNamedPart(makeMesh('front_grille', makeRecessedPanel(1.16 * S, 0.68 * S, 0.10 * S, 0.042 * S, 0.052 * S, 0.012 * S), matChrome));
    grille.position.set(0, L.groundClearance + 0.68 * S, L.cabFrontZ - 0.01 * S);
    chassisPivot.add(grille);

    for (let i = 0; i < 5; i++) {
        const slatY = L.groundClearance + (0.44 + i * 0.12) * S;
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(1.04 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.6), matTrim);
        slat.position.set(0, slatY, L.cabFrontZ + 0.015 * S);
        chassisPivot.add(slat);
    }

    const badgePlate = makeMesh('front_badge_plate', makeRoundedBox(0.32 * S, 0.12 * S, 0.04 * S, 0.010 * S, 1, 2.6), matTrim);
    badgePlate.position.set(0, L.groundClearance + 1.07 * S, L.cabFrontZ - 0.02 * S);
    chassisPivot.add(badgePlate);
    mountSurfaceDecal('decal_front_badge', badgePlate, matBadgeDecal, [0.28 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.20 * S, 0.09 * S, 0.024 * S, 0.042 * S, 0.010 * S), matTrim);
        hlBezel.position.set(sgn * 0.84 * S, L.groundClearance + 0.58 * S, L.cabFrontZ - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.11 * S, 0.028 * S, 0.010 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.84 * S, L.groundClearance + 0.60 * S, L.cabFrontZ + 0.018 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.28 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8), matAmber, false);
        turnLens.position.set(sgn * 0.84 * S, L.groundClearance + 0.515 * S, L.cabFrontZ + 0.018 * S);
        const fogLens = makeMesh(`fog_light_${tag}`, makeRoundedBox(0.20 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.8), matLight, false);
        fogLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.16 * S, L.cabFrontZ + 0.185 * S);
        const towHook = makeMesh(`tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.11 * S, 0.014 * S, 1, 2.4), matSteel);
        towHook.position.set(sgn * 0.42 * S, L.groundClearance + 0.14 * S, L.cabFrontZ + 0.18 * S);
        chassisPivot.add(hlBezel, hlLens, turnLens, fogLens, towHook);
    }

    // 4. Cab Greenhouse, Articulated Doors, Mirrors & Elevated Interior
    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabHalfW * 0.94,
        roofHalfW: L.cabHalfW * 0.86,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.26 * S,
        rearBotZ: L.cabRearZ + 0.05 * S,
        rearTopZ: L.cabRearZ + 0.12 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabHalfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matTrim, glass: matGlass }, { scale: S });

        // Recessed dual-rung aluminum cab entry steps under each door
        for (const [stepIdx, stepY] of [L.groundClearance + 0.10 * S, L.groundClearance + 0.30 * S].entries()) {
            const step = makeMesh(`cab_step_${side}_${stepIdx + 1}`, makeRoundedBox(0.18 * S, 0.042 * S, 0.78 * S, 0.008 * S, 1, 2.6), matAluminum);
            step.position.set(sgn * (L.cabHalfW - 0.04 * S), stepY, (L.doorFrontZ + L.doorRearZ) * 0.5);
            chassisPivot.add(step);
        }

        // Side sleeper/day-cab livery panel behind door
        const sidePanelLen = Math.max(0.32 * S, L.doorRearZ - L.cabRearZ - 0.12 * S);
        const sidePanel = makeMesh(`cab_livery_panel_${side}`, makeRoundedBox(0.04 * S, 0.56 * S, sidePanelLen, 0.008 * S, 1, 2.6), matBody);
        sidePanel.position.set(sgn * (L.cabHalfW - 0.015 * S), L.beltlineY - 0.34 * S, (L.doorRearZ + L.cabRearZ) * 0.5);
        chassisPivot.add(sidePanel);
        mountSurfaceDecal(`decal_cab_side_${side}`, sidePanel, matLiveryDecal, [sidePanelLen * 0.88, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabWidth, groundClearance: L.doorBotY - 0.08 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.10 * S, hudColor: lightHex
    }, { trim: matInterior, interior: matInterior, body: matBody, hardware: matChrome });

    // 5. Roof Visor, Clearance Lamps, Air Horns, Asymmetric Antenna/Beacon & 6x4 Aero Fairing
    const sunVisor = makeMesh('roof_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 0.86, 0.10 * S, 0.28 * S, 0.016 * S, 2, 2.5)), matChrome);
    sunVisor.position.set(0, L.roofY - 0.02 * S, L.doorFrontZ - 0.16 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    for (const [idx, mx] of [-0.72, -0.34, 0, 0.34, 0.72].entries()) {
        const marker = makeMesh(`roof_marker_${idx + 1}`, makeRoundedBox(0.085 * S, 0.042 * S, 0.075 * S, 0.012 * S, 1, 2.4), matAmber, false);
        marker.position.set(mx * S, L.roofY + 0.052 * S, L.doorFrontZ - 0.28 * S);
        chassisPivot.add(marker);
    }

    const hornGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.26 * S], [0.062 * S, 0.36 * S], [0, 0.36 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const horn = makeMesh(`roof_air_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matChrome);
        horn.position.set(sgn * 0.54 * S, L.roofY + 0.085 * S, L.doorFrontZ - 0.62 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    // Asymmetric hero accents: driver-side (+X) strobe beacon & passenger-side (-X) CB whip antenna
    const beaconBase = makeMesh('roof_beacon_base_l', makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.5), matTrim);
    beaconBase.position.set(0.68 * S, L.roofY + 0.045 * S, L.doorRearZ + 0.18 * S);
    const beaconDome = makeMesh('roof_beacon_dome_l', makeRoundedBox(0.10 * S, 0.095 * S, 0.10 * S, 0.035 * S, 2, 2.4), matAmber, false);
    beaconDome.position.set(0.68 * S, L.roofY + 0.11 * S, L.doorRearZ + 0.18 * S);
    chassisPivot.add(beaconBase, beaconDome);

    const antBase = makeMesh('cb_antenna_mount_r', makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.4), matChrome);
    antBase.position.set(-0.74 * S, L.roofY + 0.04 * S, L.cabRearZ + 0.22 * S);
    const antWhip = makeMesh('cb_antenna_whip_r', makeTaperedTube([[0, 0, 0], [-0.04 * S, 0.48 * S, -0.08 * S], [-0.06 * S, 0.88 * S, -0.18 * S]], [0.012 * S, 0.008 * S, 0.004 * S], 8, 6), matChrome);
    antWhip.position.set(-0.74 * S, L.roofY + 0.06 * S, L.cabRearZ + 0.22 * S);
    chassisPivot.add(antBase, antWhip);

    if (L.axleCount === 3) {
        const fairingPts = [
            [-0.44 * S, 0], [0.46 * S, 0], [0.44 * S, 0.09 * S],
            [0.06 * S, 0.42 * S], [-0.36 * S, 0.64 * S], [-0.44 * S, 0.62 * S]
        ];
        const fairingGeo = makeBeveledExtrude(fairingPts, L.cabWidth * 0.78, 0.024 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 });
        const fairing = markNamedPart(makeMesh('roof_aero_fairing', bakeConvexEdgeHighlight(fairingGeo), matBody));
        fairing.position.set(0, L.roofY + 0.02 * S, L.cabRearZ + 0.56 * S);
        chassisPivot.add(fairing);
        fairingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const extender = makeMesh(`cab_aero_extender_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 1.48 * S, 0.30 * S, 0.016 * S, 2, 2.5)), matBody);
            extender.position.set(sgn * (L.cabHalfW - 0.06 * S), L.beltlineY + 0.24 * S, L.cabRearZ - 0.10 * S);
            chassisPivot.add(extender);
        }
    }

    // 6. Twin Vertical Chrome Exhaust Stacks, Saddle Fuel Tanks & Asymmetric Chassis Boxes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stackX = sgn * (L.cabHalfW - 0.14 * S);
        const stackZ = L.cabRearZ - 0.14 * S;
        const stackPts = [
            [0, L.frameTopY - 0.06 * S, 0],
            [0, L.roofY + 0.36 * S, 0],
            [sgn * 0.05 * S, L.roofY + 0.58 * S, -0.10 * S]
        ];
        const stack = markNamedPart(makeMesh(`exhaust_stack_${tag}`, makeTaperedTube(stackPts, [L.rStack, L.rStack, L.rStack * 0.94], 12, 10), matChrome));
        stack.position.set(stackX, 0, stackZ);
        const shield = makeMesh(`exhaust_shield_${tag}`, makeLatheProfile([[0, 0], [L.rStack * 1.38, 0], [L.rStack * 1.38, 1.18 * S], [0, 1.18 * S]], 12), matAluminum);
        shield.position.set(stackX, L.frameTopY + 0.12 * S, stackZ);
        chassisPivot.add(stack, shield);
        makeStrutBetween(`exhaust_brace_${tag}`, [sgn * (L.cabHalfW - 0.32 * S), L.beltlineY + 0.34 * S, L.cabRearZ + 0.04 * S], [stackX, L.beltlineY + 0.34 * S, stackZ], 0.022 * S, matSteel, { parent: chassisPivot });
    }

    // Dual cylindrical aluminum saddle fuel tanks mounted cleanly between cab rear and first drive axle
    const tankLen = Math.max(0.78 * S, (L.cabRearZ - (L.rearAxle1Z + L.rWheel + 0.24 * S)) * 0.88);
    const tankZ = L.cabRearZ - 0.12 * S - tankLen * 0.5;
    const tankGeo = makeLatheProfile([[0, 0], [L.rTank * 0.86, 0.02 * S], [L.rTank, 0.08 * S], [L.rTank, tankLen - 0.08 * S], [L.rTank * 0.86, tankLen - 0.02 * S], [0, tankLen]], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tankX = sgn * (L.frameHalfW + L.rTank + 0.06 * S);
        const tankY = L.groundClearance + L.rTank + 0.06 * S;
        const tank = markNamedPart(makeMesh(`fuel_tank_${tag}`, tankGeo, matAluminum));
        tank.position.set(tankX, tankY, tankZ - tankLen * 0.5);
        chassisPivot.add(tank);
        for (const [bIdx, bz] of [-tankLen * 0.28, tankLen * 0.28].entries()) {
            const strap = makeMesh(`tank_strap_${tag}_${bIdx + 1}`, makeRoundedBox(L.rTank * 2.08, L.rTank * 2.08, 0.055 * S, 0.02 * S, 1, 2.2), matTrim);
            strap.position.set(tankX, tankY, tankZ + bz);
            chassisPivot.add(strap);
            makeStrutBetween(`tank_bracket_${tag}_${bIdx + 1}`, [sgn * L.frameHalfW, railY, tankZ + bz], [tankX, tankY, tankZ + bz], 0.032 * S, matSteel, { parent: chassisPivot });
        }
        const cap = makeMesh(`fuel_cap_${tag}`, makeRoundedBox(0.09 * S, 0.06 * S, 0.09 * S, 0.02 * S, 1, 2.4), matChrome);
        cap.position.set(tankX, tankY + L.rTank + 0.02 * S, tankZ + tankLen * 0.26);
        chassisPivot.add(cap);
    }
    tankGeo.dispose();

    // Asymmetric chassis hardware: Driver-side DEF/battery box + red extinguisher
    const defBox = makeMesh('def_battery_box_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.42 * S, 0.018 * S, 2, 2.5)), matTrim);
    defBox.position.set(L.frameHalfW + 0.22 * S, L.groundClearance + 0.26 * S, L.cabRearZ + 0.10 * S);
    const extGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.28 * S], [0.028 * S, 0.33 * S], [0, 0.33 * S]], 10);
    const extinguisher = makeMesh('safety_extinguisher_l', extGeo, matHoseRed);
    extinguisher.position.set(L.frameHalfW + 0.34 * S, L.groundClearance + 0.42 * S, L.cabRearZ + 0.14 * S);
    chassisPivot.add(defBox, extinguisher);
    extGeo.dispose();

    // 7. Rear Catwalk Deck, Headache Rack, Coiled Air Hoses & Fifth-Wheel Hitch
    const deckLen = Math.max(0.62 * S, L.cabRearZ - (L.fifthWheelZ + 0.56 * S));
    const deckZ = L.cabRearZ - 0.06 * S - deckLen * 0.5;
    const catwalk = markNamedPart(makeMesh('rear_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.frameWidth + 0.28 * S, 0.065 * S, deckLen, 0.012 * S, 2, 2.6)), matAluminum));
    catwalk.position.set(0, L.frameTopY + 0.032 * S, deckZ);
    chassisPivot.add(catwalk);

    const rackZ = L.cabRearZ - 0.20 * S;
    const rackFrame = makeMesh('headache_rack', makeRecessedPanel(1.38 * S, 0.72 * S, 0.09 * S, 0.065 * S, 0.045 * S, 0.012 * S), matAluminum);
    rackFrame.rotation.y = Math.PI;
    rackFrame.position.set(0, L.frameTopY + 0.42 * S, rackZ);
    chassisPivot.add(rackFrame);

    for (const sgn of [-1, 1]) {
        const workLamp = makeMesh(`rear_work_lamp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.055 * S, 0.010 * S, 1, 2.5), matLight, false);
        workLamp.position.set(sgn * 0.48 * S, L.frameTopY + 0.80 * S, rackZ - 0.02 * S);
        chassisPivot.add(workLamp);
    }

    // Coiled air-brake gladhand hoses (red & blue) anchored on the headache rack
    const hosePtsRed = [
        [0.24 * S, L.frameTopY + 0.64 * S, rackZ - 0.04 * S],
        [0.30 * S, L.frameTopY + 0.36 * S, rackZ - 0.22 * S],
        [0.16 * S, L.frameTopY + 0.16 * S, rackZ - 0.16 * S],
        [0.10 * S, L.frameTopY + 0.06 * S, rackZ - 0.04 * S]
    ];
    const hosePtsBlue = [
        [0.08 * S, L.frameTopY + 0.64 * S, rackZ - 0.04 * S],
        [0.12 * S, L.frameTopY + 0.34 * S, rackZ - 0.26 * S],
        [-0.02 * S, L.frameTopY + 0.18 * S, rackZ - 0.18 * S],
        [-0.06 * S, L.frameTopY + 0.06 * S, rackZ - 0.04 * S]
    ];
    chassisPivot.add(
        makeMesh('air_hose_red', makeTaperedTube(hosePtsRed, 0.020 * S, 14, 8), matHoseRed),
        makeMesh('air_hose_blue', makeTaperedTube(hosePtsBlue, 0.020 * S, 14, 8), matHoseBlue)
    );

    // Fifth-wheel coupling saddle plate + mounting pedestals + release handle
    const fwPts = [
        [-0.44 * S, 0.34 * S], [0.44 * S, 0.34 * S], [0.48 * S, 0.04 * S],
        [0.36 * S, -0.44 * S], [0.16 * S, -0.44 * S], [0.06 * S, -0.06 * S],
        [-0.06 * S, -0.06 * S], [-0.16 * S, -0.44 * S], [-0.36 * S, -0.44 * S],
        [-0.48 * S, 0.04 * S]
    ];
    const fwGeo = makeBeveledExtrude(fwPts, 0.075 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const fifthWheel = markNamedPart(makeMesh('fifth_wheel_plate', bakeConvexEdgeHighlight(fwGeo), matSteel));
    fifthWheel.position.set(0, L.fifthWheelY, L.fifthWheelZ);
    chassisPivot.add(fifthWheel);
    fwGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ped = makeMesh(`fifth_wheel_pedestal_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.22 * S, 0.44 * S, 0.014 * S, 1, 2.5), matTrim);
        ped.position.set(sgn * (L.frameHalfW - 0.06 * S), L.frameTopY + 0.09 * S, L.fifthWheelZ);
        chassisPivot.add(ped);
    }
    const releaseHandle = makeMesh('fifth_wheel_handle', makeRoundedBox(0.32 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5), matChrome);
    releaseHandle.position.set(0.56 * S, L.fifthWheelY - 0.02 * S, L.fifthWheelZ + 0.04 * S);
    chassisPivot.add(releaseHandle);

    // 8. Rear Bumper, Taillights, License Plate & Chevron Mudflaps
    const rearBumper = markNamedPart(makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.cabWidth * 0.92, 0.20 * S, 0.14 * S, 0.016 * S, 2, 2.6)), matSteel));
    rearBumper.position.set(0, L.frameBotY + 0.08 * S, L.rearEndZ + 0.09 * S);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('decal_rear_plate', rearBumper, matRearPlateDecal, [0.34 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.13 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.frameBotY + 0.08 * S, L.rearEndZ + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.frameBotY + 0.08 * S, L.rearEndZ - 0.005 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.42 * S, 0.46 * S, 0.032 * S, 0.006 * S, 1, 2.6), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel * 0.92, L.rearEndZ + 0.08 * S);
        chassisPivot.add(tlBezel, tlLens, mudflap);
        mountSurfaceDecal(`decal_mudflap_${tag}`, mudflap, matChevronDecal, [0.36 * S, 0.095 * S], {
            face: '-z', offsetUV: [0, -0.14 * S], surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }

    // 9. Axles, Differentials, Fenders & Articulated Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const rearFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.072 * S, 0.036 * S, 6, 14, Math.PI * 0.78);
    rearFenderGeo.rotateY(Math.PI * 0.5);

    const axleSpecs = [['f', L.frontAxleZ, true], ['r1', L.rearAxle1Z, false]];
    if (L.axleCount === 3) axleSpecs.push(['r2', L.rearAxle2Z, false]);

    for (const [axleTag, zPos, canSteer] of axleSpecs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matSteel, { parent: chassisPivot });
        if (!canSteer) {
            const diff = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.28 * S, 0.26 * S, 0.26 * S, 0.08 * S, 2, 2.4), matSteel);
            diff.position.set(0, L.rWheel, zPos);
            chassisPivot.add(diff);
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
                flare.position.set(sgn * (L.cabHalfW + 0.012 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            } else {
                const fender = makeMesh(`rear_quarter_fender_${axleTag}${side}`, rearFenderGeo, matChrome);
                fender.position.set(sgn * (L.trackHalfW + 0.02 * S), L.rWheel + 0.02 * S, zPos);
                fender.rotation.x = 0.24;
                chassisPivot.add(fender);
            }

            const pivotBaseName = axleTag === 'r1' ? `r${side}` : `${axleTag}${side}`;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${pivotBaseName}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${pivotBaseName}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${pivotBaseName}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    if (L.axleCount === 3) {
        makeStrutBetween('tandem_driveshaft', [0, L.rWheel, L.rearAxle1Z], [0, L.rWheel, L.rearAxle2Z], 0.044 * S, matSteel, { parent: chassisPivot });
    }
    flareGeo.dispose();
    rearFenderGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.doorBotY + 0.40 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.10 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.fifthWheelY + 0.05 * S, L.fifthWheelZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_truck_cab_upper',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.beltlineY + L.roofY) * 0.5, (L.doorFrontZ + L.cabRearZ) * 0.5],
        halfExtents: [L.cabHalfW * 0.96, (L.roofY - L.beltlineY) * 0.52, (L.doorFrontZ - L.cabRearZ) * 0.52],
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
            wheelbase: Number((L.frontAxleZ - L.rearAxleMidZ).toFixed(4))
        }
    });
}