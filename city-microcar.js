// Asset: city_microcar | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Urban EV Microcar

export const meta = {
    id: 'city_microcar',
    name: 'City EV Microcar',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_cargo_rack'],
    sceneTags: ['vehicle', 'microcar', 'ev', 'city', 'urban', 'compact', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_breeze', options: ['mint_breeze', 'coral_pop', 'sunburst_taxi', 'midnight_ev'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.96, min: 2.68, max: 3.24, step: 0.14 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Breeze EV', values: { colorway: 'mint_breeze', accentColor: '', chassisLength: 2.96, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Runabout', values: { colorway: 'coral_pop', accentColor: '', chassisLength: 2.68, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Sunburst Taxi Open', values: { colorway: 'sunburst_taxi', accentColor: '', chassisLength: 3.24, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight EV Night', values: { colorway: 'midnight_ev', accentColor: '#00E5FF', chassisLength: 2.96, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Touring Open', values: { colorway: 'coral_pop', accentColor: '#FF9E2C', chassisLength: 3.10, hasRoofRack: true, openAmount: 0.55, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_ev_charging_station', 'city_asphalt_street_6m', 'urban_delivery_scooter', 'city_commuter_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_breeze', 'coral_pop', 'sunburst_taxi', 'midnight_ev'], 'mint_breeze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.68, 3.24, 2.96);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_breeze: { body: '#63C5B8', roof: '#FFF6E5', trim: '#2A303A', rim: '#D4DCE4', caliper: '#FF6B5A', luggage: '#C97B42', light: '#E6F9FF', evLed: '#00E5FF', plateCode: 'EV-042' },
        coral_pop: { body: '#E55D5A', roof: '#FFF6E5', trim: '#262B34', rim: '#DCE2E8', caliper: '#FFBE0B', luggage: '#4A6FA5', light: '#FFF4DE', evLed: '#FF9E2C', plateCode: 'MY-108' },
        sunburst_taxi: { body: '#F2B830', roof: '#232830', trim: '#232830', rim: '#C8D2DC', caliper: '#E63946', luggage: '#8B5A2B', light: '#FFF6E0', evLed: '#00E5FF', plateCode: 'TX-305' },
        midnight_ev: { body: '#2B3342', roof: '#445066', trim: '#191D24', rim: '#9AA6B4', caliper: '#00E5FF', luggage: '#5A3A22', light: '#D6F5FF', evLed: '#00E5FF', plateCode: 'EV-909' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_breeze;
    const evLedHex = resolveHex(accentColor, pal.evLed);
    const smooth = roleProfile.smoothness || 2.4;

    const lengthVal = chassisLength * S;
    const widthVal = 1.66 * S;
    const rWheelVal = 0.34 * S;
    const tireWVal = 0.24 * S;
    const frontAxleZVal = lengthVal * 0.34;
    const rearAxleZVal = -lengthVal * 0.34;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.075 * S;
    const doorRearZVal = rearAxleZVal + rWheelVal + 0.075 * S;

    const L = strictLayout({
        S,
        length: lengthVal,
        width: widthVal,
        halfL: lengthVal * 0.5,
        halfW: widthVal * 0.5,
        groundClearance: 0.20 * S,
        beltlineY: 0.86 * S,
        roofY: 1.58 * S,
        rWheel: rWheelVal,
        tireW: tireWVal,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: widthVal * 0.5 - tireWVal * 0.38,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        frontTopZ: doorFrontZVal - 0.30 * S,
        rearBotZ: rearAxleZVal - 0.14 * S,
        rearTopZ: rearAxleZVal + 0.06 * S,
        cabinHalfW: widthVal * 0.455,
        roofHalfW: widthVal * 0.38,
        rLamp: 0.115 * S,
        rSpool: 0.145 * S
    });

    const matBody = makeMat('mat_micro_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.82, weathering: 'none' });
    const matRoof = makeMat('mat_micro_roof', 'primary_surface', { color: pal.roof, roughness: 0.26, metalness: 0.08, hdrClearcoat: 0.72, weathering: 'none' });
    const matTrim = makeMat('mat_micro_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber' });
    const matGlossBlack = makeMat('mat_micro_gloss', 'secondary_trim', { color: '#1B2028', roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.85 });
    const matTire = makeMat('mat_micro_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_micro_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_micro_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_micro_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_micro_chrome', 'metal_hardware', { color: '#D8E0E8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_micro_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matLuggage = makeMat('mat_micro_luggage', 'cloth_accent', { color: pal.luggage, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matStrap = makeMat('mat_micro_strap', 'cloth_accent', { color: '#4E3320', roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_micro_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_micro_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.10, metalness: 0.06,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.28, nightEmissive: pal.light, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matEvLed = makeMat('mat_micro_ev_led', 'emissive_core', {
        color: evLedHex, roughness: 0.12, metalness: 0.05,
        emissive: evLedHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: evLedHex, dayEmissiveIntensity: 0.32, nightEmissive: evLedHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_micro_taillight', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_micro_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const plateDecalMat = makeCanvasDecal('decal_micro_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E8E7E';
        ctx.fillRect(17, 17, 74, h - 34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EV', 54, h * 0.5, 62);
        ctx.fillStyle = '#181E28';
        ctx.font = 'bold 88px monospace';
        ctx.fillText(pal.plateCode, w * 0.58, h * 0.53, w * 0.72);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08, transparent: false });

    const sideBadgeMat = makeCanvasDecal('decal_micro_side_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillRect(16, h * 0.44, w - 32, h * 0.14);
        ctx.fillStyle = evLedHex;
        ctx.fillRect(16, h * 0.62, w * 0.65, h * 0.08);
        ctx.fillStyle = '#1D2430';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CITY-E', 24, h * 0.26, w - 48);
    }, { width: 512, height: 180, roughness: 0.32, metalness: 0.10, transparent: true });

    const roofDecalMat = makeCanvasDecal('decal_micro_roof_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#252B36';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = evLedHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.54, h * 0.22);
        ctx.lineTo(w * 0.34, h * 0.54);
        ctx.lineTo(w * 0.50, h * 0.54);
        ctx.lineTo(w * 0.46, h * 0.78);
        ctx.lineTo(w * 0.66, h * 0.46);
        ctx.lineTo(w * 0.50, h * 0.46);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.10, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_breeze;
        const led = rHex(applied.accentColor, p.evLed);
        if (matByName.mat_micro_body) matByName.mat_micro_body.color.set(p.body);
        if (matByName.mat_micro_roof) matByName.mat_micro_roof.color.set(p.roof);
        if (matByName.mat_micro_trim) matByName.mat_micro_trim.color.set(p.trim);
        if (matByName.mat_micro_rim) matByName.mat_micro_rim.color.set(p.rim);
        if (matByName.mat_micro_caliper) matByName.mat_micro_caliper.color.set(p.caliper);
        if (matByName.mat_micro_luggage) matByName.mat_micro_luggage.color.set(p.luggage);
        if (matByName.mat_micro_headlight) {
            matByName.mat_micro_headlight.color.set(p.light);
            setDayEmissive(matByName.mat_micro_headlight, p.light, 0.28);
            setNightEmissive(matByName.mat_micro_headlight, p.light, 1.55);
        }
        if (matByName.mat_micro_ev_led) {
            matByName.mat_micro_ev_led.color.set(led);
            setDayEmissive(matByName.mat_micro_ev_led, led, 0.32);
            setNightEmissive(matByName.mat_micro_ev_led, led, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S,
        trunkSlopeDrop: 0.05 * S,
        hoodLength: L.length * 0.24,
        trunkLength: L.length * 0.14,
        bevel: 0.045 * S,
        cornerRadius: 0.12 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('microcar_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.18 * S, 0.042 * S, 2, smooth)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.075 * S, L.halfL - 0.015 * S);
    const frontNosePanel = markNamedPart(makeMesh('front_ev_nose_panel', makeRecessedPanel(L.width * 0.72, 0.24 * S, 0.07 * S, 0.022 * S, 0.028 * S, 0.010 * S), matGlossBlack));
    frontNosePanel.position.set(0, L.beltlineY - 0.25 * S, L.halfL - 0.012 * S);
    const frontIntake = makeMesh('front_lower_intake', makeRecessedPanel(L.width * 0.50, 0.10 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.008 * S), matTrim);
    frontIntake.position.set(0, L.groundClearance + 0.085 * S, L.halfL + 0.052 * S);
    const frontChargeBar = makeMesh('front_ev_status_bar', makeRoundedBox(0.38 * S, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.5), matEvLed, false);
    frontChargeBar.position.set(0, L.beltlineY - 0.24 * S, L.halfL + 0.016 * S);

    const rearBumper = markNamedPart(makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.18 * S, 0.042 * S, 2, smooth)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.075 * S, -L.halfL + 0.015 * S);
    const rearSkid = makeMesh('rear_diffuser_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.085 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matChrome);
    rearSkid.position.set(0, L.groundClearance + 0.045 * S, -L.halfL - 0.032 * S);
    const rearHatchPanel = markNamedPart(makeMesh('rear_hatch_recess', makeRecessedPanel(L.width * 0.68, 0.26 * S, 0.065 * S, 0.024 * S, 0.026 * S, 0.010 * S), matGlossBlack));
    rearHatchPanel.rotation.y = Math.PI;
    rearHatchPanel.position.set(0, L.beltlineY - 0.26 * S, -L.halfL + 0.010 * S);
    chassisPivot.add(frontBumper, frontNosePanel, frontIntake, frontChargeBar, rearBumper, rearSkid, rearHatchPanel);

    const frontPlateMount = makeMesh('front_plate_backing', makeRoundedBox(0.38 * S, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateMount.position.set(0, L.groundClearance + 0.19 * S, L.halfL + 0.038 * S);
    const rearPlateMount = makeMesh('rear_plate_backing', makeRoundedBox(0.38 * S, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateMount.position.set(0, L.groundClearance + 0.22 * S, -L.halfL - 0.036 * S);
    chassisPivot.add(frontPlateMount, rearPlateMount);
    mountSurfaceDecal('front_license_plate', frontPlateMount, plateDecalMat, [0.35 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045, parent: chassisPivot });
    mountSurfaceDecal('rear_license_plate', rearPlateMount, plateDecalMat, [0.35 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, parent: chassisPivot });

    const skirtLen = Math.max(0.45 * S, (L.doorFrontZ - L.doorRearZ) + 0.08 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_rocker_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, skirtLen, 0.020 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.halfW - 0.008 * S), L.groundClearance + 0.065 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(skirt);
    }

    const lampBezelGeo = makeLatheProfile([
        [0, 0], [L.rLamp, 0], [L.rLamp * 1.06, 0.022 * S], [L.rLamp * 0.94, 0.056 * S],
        [L.rLamp * 0.78, 0.056 * S], [L.rLamp * 0.76, 0.018 * S], [0, 0.018 * S]
    ], 16);
    lampBezelGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.76, 0], [L.rLamp * 0.74, 0.024 * S], [L.rLamp * 0.48, 0.044 * S], [0, 0.050 * S]
    ], 14);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const lampHaloGeo = new THREE.TorusGeometry(L.rLamp * 0.84, 0.011 * S, 6, 18);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * (L.halfW - 0.30 * S);
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, lampBezelGeo, matChrome);
        hlBezel.position.set(hlX, hlY, L.halfL - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, lampLensGeo, matHeadlight, false);
        hlLens.position.set(hlX, hlY, L.halfL + 0.008 * S);
        const hlHalo = makeMesh(`headlight_halo_${tag}`, lampHaloGeo, matEvLed, false);
        hlHalo.position.set(hlX, hlY, L.halfL + 0.046 * S);
        const turnPod = makeMesh(`front_turn_signal_${tag}`, makeRoundedBox(0.095 * S, 0.042 * S, 0.032 * S, 0.012 * S, 1, 2.4), matAmber, false);
        turnPod.position.set(sgn * (L.halfW - 0.14 * S), L.beltlineY - 0.38 * S, L.halfL + 0.012 * S);

        const tlX = sgn * (L.halfW - 0.28 * S);
        const tlY = L.beltlineY - 0.24 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.18 * S, 0.06 * S, 0.020 * S, 0.026 * S, 0.012 * S), matChrome);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(tlX, tlY, -L.halfL + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.12 * S, 0.026 * S, 0.018 * S, 1, 2.4), matTailLight, false);
        tlLens.position.set(tlX, tlY, -L.halfL - 0.018 * S);
        const rearReflector = makeMesh(`rear_reflector_${tag}`, makeRoundedBox(0.14 * S, 0.040 * S, 0.028 * S, 0.010 * S, 1, 2.4), matTailLight, false);
        rearReflector.position.set(sgn * (L.halfW - 0.22 * S), L.groundClearance + 0.10 * S, -L.halfL - 0.068 * S);
        chassisPivot.add(hlBezel, hlLens, hlHalo, turnPod, tlBezel, tlLens, rearReflector);
    }
    lampBezelGeo.dispose();
    lampLensGeo.dispose();
    lampHaloGeo.dispose();

    const gh = buildVehicleGreenhouse('microcar_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabinHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ,
        rearTopZ: L.rearTopZ,
        roofThick: 0.078 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matTrim, glass: matGlass });

    const rearSpoiler = markNamedPart(makeMesh('rear_roof_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 1.92, 0.055 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matTrim));
    rearSpoiler.position.set(0, L.roofY + 0.012 * S, L.rearTopZ - 0.07 * S);
    const chmsl = makeMesh('rear_chmsl_brake', makeRoundedBox(0.32 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTailLight, false);
    chmsl.position.set(0, L.roofY + 0.014 * S, L.rearTopZ - 0.152 * S);
    const sharkFin = makeMesh('roof_sharkfin_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.085 * S, 0.15 * S, 0.012 * S, 2, 2.2, 0.55)), matGlossBlack);
    sharkFin.position.set(0, L.roofY + 0.068 * S, L.rearTopZ + 0.12 * S);
    chassisPivot.add(rearSpoiler, chmsl, sharkFin);

    const wiperPivotBase = makeMesh('rear_wiper_hub', makeRoundedBox(0.044 * S, 0.044 * S, 0.036 * S, 0.010 * S, 1, 2.4), matTrim);
    wiperPivotBase.position.set(0, L.beltlineY + 0.05 * S, L.rearBotZ - 0.022 * S);
    chassisPivot.add(wiperPivotBase);
    makeStrutBetween('rear_wiper_arm', [0, L.beltlineY + 0.05 * S, L.rearBotZ - 0.038 * S], [0.24 * S, L.beltlineY + 0.14 * S, L.rearBotZ - 0.028 * S], 0.011 * S, matTrim, { parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh,
            doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matRoof, trim: matTrim, glass: matGlass }, { scale: S });

        const handle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.135 * S, 0.010 * S, 1, 2.4), matChrome);
        handle.position.set(sgn * 0.012 * S, L.beltlineY - 0.10 * S, -(L.doorFrontZ - L.doorRearZ) * 0.72);
        door.doorHost.add(handle);

        mountSurfaceDecal(`door_side_badge_${side}`, door.outerPanel, sideBadgeMat, [0.46 * S, 0.16 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0, -0.08 * S], parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: evLedHex
    }, { trim: matTrim });

    const chargePortHousing = markNamedPart(makeMesh('ev_charge_port_housing', makeRecessedPanel(0.048 * S, 0.145 * S, 0.165 * S, 0.018 * S, 0.020 * S, 0.008 * S, { upAxis: '-x' }), matGlossBlack));
    chargePortHousing.position.set(-L.halfW - 0.006 * S, L.beltlineY - 0.16 * S, L.frontAxleZ - 0.10 * S);
    const chargePortLed = makeMesh('ev_charge_port_led', makeRoundedBox(0.016 * S, 0.055 * S, 0.020 * S, 0.005 * S, 1, 2.4), matEvLed, false);
    chargePortLed.position.set(-L.halfW - 0.026 * S, L.beltlineY - 0.16 * S, L.frontAxleZ - 0.04 * S);
    const hoodIntakeAccent = makeMesh('hood_asymmetric_vent', makeRecessedPanel(0.18 * S, 0.034 * S, 0.14 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodIntakeAccent.position.set(0.28 * S, L.beltlineY - 0.045 * S, L.doorFrontZ + 0.24 * S);
    chassisPivot.add(chargePortHousing, chargePortLed, hoodIntakeAccent);

    const rackZFront = L.frontTopZ - 0.08 * S;
    const rackZRear = L.rearTopZ + 0.26 * S;
    const rackMidZ = (rackZFront + rackZRear) * 0.5;
    const rackLen = Math.max(0.46 * S, rackZFront - rackZRear);
    const rackHalfW = L.roofHalfW * 0.78;
    const rackBaseY = L.roofY + 0.095 * S;

    if (hasRoofRack) {
        const rackGroup = markNamedPart(K.makeGroup('roof_rack_assembly'));
        chassisPivot.add(rackGroup);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_rail_${tag}`, [sgn * rackHalfW, rackBaseY, rackZRear], [sgn * rackHalfW, rackBaseY, rackZFront], 0.018 * S, matTrim, { parent: rackGroup });
            makeStrutBetween(`rack_top_rail_${tag}`, [sgn * rackHalfW, rackBaseY + 0.068 * S, rackZRear], [sgn * rackHalfW, rackBaseY + 0.068 * S, rackZFront], 0.014 * S, matTrim, { parent: rackGroup });
            for (const [zTag, zFoot] of [['f', rackZFront - 0.06 * S], ['r', rackZRear + 0.06 * S]]) {
                makeStrutBetween(`rack_foot_${tag}${zTag}`, [sgn * rackHalfW, L.roofY - 0.01 * S, zFoot], [sgn * rackHalfW, rackBaseY + 0.068 * S, zFoot], 0.018 * S, matTrim, { parent: rackGroup });
            }
        }
        makeStrutBetween('rack_bar_front', [-rackHalfW, rackBaseY, rackZFront], [rackHalfW, rackBaseY, rackZFront], 0.018 * S, matTrim, { parent: rackGroup });
        makeStrutBetween('rack_bar_rear', [-rackHalfW, rackBaseY, rackZRear], [rackHalfW, rackBaseY, rackZRear], 0.018 * S, matTrim, { parent: rackGroup });
        makeStrutBetween('rack_bar_mid', [-rackHalfW, rackBaseY, rackMidZ], [rackHalfW, rackBaseY, rackMidZ], 0.014 * S, matTrim, { parent: rackGroup });
        makeStrutBetween('rack_top_front', [-rackHalfW, rackBaseY + 0.068 * S, rackZFront], [rackHalfW, rackBaseY + 0.068 * S, rackZFront], 0.014 * S, matTrim, { parent: rackGroup });
        makeStrutBetween('rack_top_rear', [-rackHalfW, rackBaseY + 0.068 * S, rackZRear], [rackHalfW, rackBaseY + 0.068 * S, rackZRear], 0.014 * S, matTrim, { parent: rackGroup });

        const caseW = rackHalfW * 0.88;
        const caseH = 0.165 * S;
        const caseD = rackLen * 0.78;
        const caseX = rackHalfW * 0.34;
        const suitcase = markNamedPart(makeMesh('roof_travel_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(caseW, caseH, caseD, 0.026 * S, 2, 2.3)), matLuggage));
        suitcase.position.set(caseX, rackBaseY + caseH * 0.5 - 0.008 * S, rackMidZ);
        suitcase.rotation.y = 0.05;
        rackGroup.add(suitcase);
        for (const zOff of [-caseD * 0.28, caseD * 0.28]) {
            const strap = makeMesh(`suitcase_strap_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(caseW + 0.016 * S, caseH + 0.016 * S, 0.032 * S, 0.008 * S, 1, 2.4), matStrap);
            strap.position.set(caseX, rackBaseY + caseH * 0.5 - 0.008 * S, rackMidZ + zOff);
            strap.rotation.y = 0.05;
            const buckle = makeMesh(`suitcase_buckle_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.036 * S, 0.020 * S, 0.044 * S, 0.004 * S, 1, 2.4), matBrass);
            buckle.position.set(caseX, rackBaseY + caseH + 0.006 * S, rackMidZ + zOff);
            buckle.rotation.y = 0.05;
            rackGroup.add(strap, buckle);
        }

        const spoolGeo = new THREE.TorusGeometry(L.rSpool, 0.034 * S, 8, 18);
        spoolGeo.rotateX(Math.PI * 0.5);
        const cableSpool = makeMesh('roof_ev_cable_spool', spoolGeo, matEvLed);
        cableSpool.position.set(-rackHalfW * 0.48, rackBaseY + 0.032 * S, rackMidZ - 0.03 * S);
        const spoolHub = makeMesh('roof_ev_cable_hub', makeRoundedBox(0.11 * S, 0.052 * S, 0.11 * S, 0.014 * S, 1, 2.4), matTrim);
        spoolHub.position.set(-rackHalfW * 0.48, rackBaseY + 0.030 * S, rackMidZ - 0.03 * S);
        rackGroup.add(cableSpool, spoolHub);
        spoolGeo.dispose();
    } else {
        mountSurfaceDecal('roof_ev_emblem', gh.roofMesh, roofDecalMat, [0.48 * S, 0.48 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.06 * S], parent: chassisPivot
        });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.034 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.040 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.008 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_cargo', chassisPivot, [0, hasRoofRack ? rackBaseY + 0.02 * S : L.roofY + 0.045 * S, rackMidZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('charge_port', chassisPivot, [-L.halfW - 0.028 * S, L.beltlineY - 0.16 * S, L.frontAxleZ - 0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(chassisPivot, { name: 'col_microcar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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