// Asset: electric_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban commuter electric bike with hydroformed battery frame, suspension fork, articulated steering/crank/kickstand, and modular cargo rack/basket.
// Rig: wheeled_vehicle (chassis_pivot -> steer_front_pivot -> wheel_f_pivot, wheel_r_pivot, pedal_crank_pivot, kickstand_pivot).

export const meta = {
    id: 'electric_bike',
    name: 'Urban Electric Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_fork', 'retractable_kickstand'],
    sceneTags: ['vehicle', 'electric_bike', 'ebike', 'commuter', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_mint', options: ['urban_mint', 'stealth_graphite', 'sunset_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.16, min: 1.06, max: 1.28, step: 0.02 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        hasFrontBasket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Commuter', values: { colorway: 'urban_mint', accentColor: '', wheelbase: 1.16, hasCargoRack: true, hasFrontBasket: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Sprint', values: { colorway: 'sunset_coral', accentColor: '', wheelbase: 1.06, hasCargoRack: false, hasFrontBasket: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cargo Cruiser', values: { colorway: 'urban_mint', accentColor: '', wheelbase: 1.28, hasCargoRack: true, hasFrontBasket: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Commuter', values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', wheelbase: 1.16, hasCargoRack: true, hasFrontBasket: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cafe Basket Edition', values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', wheelbase: 1.22, hasCargoRack: false, hasFrontBasket: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ebike_charging_dock', 'commuter_helmet', 'city_bike_lane_road', 'urban_delivery_scooter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, buildVehicleWheel,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_mint', 'stealth_graphite', 'sunset_coral'], 'urban_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.06, 1.28, 1.16);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasCargoRack, hasFrontBasket, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_mint: { frame: '#4FA89B', trim: '#252B33', leather: '#7B4B2A', wood: '#B6824C', rim: '#C6D0DA', caliper: '#E63946', light: '#FFF4D6', hud: '#00E5FF' },
        stealth_graphite: { frame: '#343B46', trim: '#1C2026', leather: '#3A322D', wood: '#7C5A3C', rim: '#8E98A6', caliper: '#00E5FF', light: '#E6F9FF', hud: '#00E5FF' },
        sunset_coral: { frame: '#D95D4E', trim: '#262A32', leather: '#6E4226', wood: '#C5935A', rim: '#D8CFC2', caliper: '#FFBE0B', light: '#FFF1CC', hud: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_mint;
    const hudHex = resolveHex(accentColor, pal.hud);
    const headLightHex = resolveHex(accentColor, pal.light);

    const wb = wheelbase * S;
    const rWheel = 0.34 * S;
    const frontAxleZ = wb * 0.5;
    const rearAxleZ = -wb * 0.5;
    const bbZ = -0.10 * S;
    const bbY = 0.31 * S;
    const headBotZ = frontAxleZ - 0.14 * S;
    const headBotY = 0.72 * S;
    const headTopZ = headBotZ - 0.075 * S;
    const headTopY = 0.94 * S;
    const seatTopZ = bbZ - 0.14 * S;
    const seatTopY = 0.78 * S;

    const L = strictLayout({
        S, wb, rWheel, tireW: 0.095 * S,
        frontAxleZ, rearAxleZ, bbZ, bbY,
        headBotZ, headBotY, headTopZ, headTopY,
        seatTopZ, seatTopY,
        saddleY: 0.94 * S, saddleZ: seatTopZ - 0.045 * S,
        barY: 1.05 * S, barZ: headTopZ + 0.025 * S, barHalfW: 0.31 * S,
        rackY: rWheel * 2 + 0.075 * S,
        forkHalfW: 0.074 * S, stayHalfW: 0.078 * S,
        rFrame: 0.024 * S, rFork: 0.017 * S, rBar: 0.014 * S,
        hasCargoRack, hasFrontBasket
    });

    const matFrame = makeMat('mat_ebike_frame', 'primary_surface', { color: pal.frame, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.76 });
    const matTrim = makeMat('mat_ebike_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_ebike_rubber', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTire = makeMat('mat_ebike_tire', 'secondary_trim', { color: '#1D2127', roughness: 0.89, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_ebike_rim', 'metal_hardware', { color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_ebike_rotor', 'metal_hardware', { color: '#707884', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_ebike_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matAlloy = makeMat('mat_ebike_alloy', 'metal_hardware', { color: '#BFCAD5', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_ebike_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_ebike_leather', 'cloth_accent', { color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather' });
    const matWood = makeMat('mat_ebike_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matGlass = makeMat('mat_ebike_glass', 'glass_clear', { color: '#9BD8F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_ebike_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.05,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.30, nightEmissive: headLightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_ebike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matBatteryLed = makeMat('mat_ebike_battery_led', 'emissive_core', {
        color: hudHex, roughness: 0.16, metalness: 0.05,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.35, nightEmissive: hudHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_ebike_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = hudHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('25', w * 0.5, h * 0.56, w - 60);
        ctx.fillStyle = hudHex;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('KM/H · ECO+', w * 0.5, h * 0.74, w - 60);
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i < 4 ? '#38E58C' : '#25313E';
            ctx.fillRect(68 + i * 76, h * 0.82, 62, 34);
        }
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: true, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matBatteryBadge = makeCanvasDecal('mat_ebike_battery_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 30, 0.82)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = hudHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('VOLT-E', 44, h * 0.64, w * 0.58);
        ctx.fillStyle = hudHex;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('48V', w - 44, h * 0.62, w * 0.28);
    }, { width: 512, height: 160, transparent: true, roughness: 0.32, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_mint;
        const lx = rHex(applied.accentColor, p.light);
        const hx = rHex(applied.accentColor, p.hud);
        if (matByName.mat_ebike_frame) matByName.mat_ebike_frame.color.set(p.frame);
        if (matByName.mat_ebike_trim) matByName.mat_ebike_trim.color.set(p.trim);
        if (matByName.mat_ebike_leather) matByName.mat_ebike_leather.color.set(p.leather);
        if (matByName.mat_ebike_wood) matByName.mat_ebike_wood.color.set(p.wood);
        if (matByName.mat_ebike_rim) matByName.mat_ebike_rim.color.set(p.rim);
        if (matByName.mat_ebike_caliper) matByName.mat_ebike_caliper.color.set(p.caliper);
        if (matByName.mat_ebike_headlight) {
            matByName.mat_ebike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_ebike_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_ebike_headlight, lx, 1.65);
        }
        if (matByName.mat_ebike_battery_led) {
            matByName.mat_ebike_battery_led.color.set(hx);
            setDayEmissive(matByName.mat_ebike_battery_led, hx, 0.35);
            setNightEmissive(matByName.mat_ebike_battery_led, hx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // --- 1. Main Hydroformed E-Bike Frame & Integrated Battery Pack ---
    makeStrutBetween('frame_head_tube', [0, L.headBotY, L.headBotZ], [0, L.headTopY, L.headTopZ], 0.032 * S, matFrame, { embed: 0.01 * S, radialSeg: 12, parent: chassisPivot });
    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatTopY, L.seatTopZ], L.rFrame, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot });
    makeStrutBetween('frame_top_tube', [0, L.seatTopY - 0.05 * S, L.seatTopZ + 0.01 * S], [0, L.headTopY - 0.04 * S, L.headTopZ], L.rFrame * 0.92, matFrame, { embed: 0.025 * S, radialSeg: 10, parent: chassisPivot });
    makeStrutBetween('frame_down_tube', [0, L.bbY + 0.02 * S, L.bbZ + 0.02 * S], [0, L.headBotY + 0.05 * S, L.headBotZ - 0.01 * S], L.rFrame * 1.35, matFrame, { embed: 0.025 * S, radialSeg: 12, parent: chassisPivot });

    // Integrated downtube Li-ion battery pack aligned along the downtube slope
    const dtDx = L.headBotZ - L.bbZ;
    const dtDy = (L.headBotY + 0.05 * S) - (L.bbY + 0.02 * S);
    const dtPitch = -Math.atan2(dtDy, dtDx);
    const dtLen = Math.hypot(dtDx, dtDy);
    const batteryMidZ = (L.bbZ + L.headBotZ) * 0.5 + 0.01 * S;
    const batteryMidY = (L.bbY + L.headBotY + 0.07 * S) * 0.5 + 0.018 * S;
    const batteryPack = markNamedPart(makeMesh('battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, dtLen * 0.68, 0.018 * S, 2, 2.4)), matTrim));
    batteryPack.position.set(0, batteryMidY, batteryMidZ);
    batteryPack.rotation.x = dtPitch;
    chassisPivot.add(batteryPack);

    const batteryLedStrip = makeMesh('battery_led_strip', makeRoundedBox(0.026 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, 2.4), matBatteryLed, false);
    batteryLedStrip.position.set(0, 0.044 * S, dtLen * 0.14);
    batteryPack.add(batteryLedStrip);

    mountSurfaceDecal('battery_badge_l', batteryPack, matBatteryBadge, [0.22 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('battery_badge_r', batteryPack, matBatteryBadge, [0.22 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 });

    // Mid-drive electric motor casing at bottom bracket
    const motorHousingGeo = makeLatheProfile([
        [0, -0.062 * S], [0.064 * S, -0.062 * S], [0.074 * S, -0.046 * S],
        [0.074 * S, 0.046 * S], [0.064 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    motorHousingGeo.rotateZ(Math.PI * 0.5);
    const motorHousing = markNamedPart(makeMesh('mid_drive_motor', motorHousingGeo, matTrim));
    motorHousing.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(motorHousing);
    motorHousingGeo.dispose();

    // Twin chainstays, seatstays & rear dropouts
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`chainstay_${tag}`, [sgn * 0.046 * S, L.bbY - 0.01 * S, L.bbZ - 0.02 * S], [sgn * L.stayHalfW, L.rWheel, L.rearAxleZ], 0.015 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`seatstay_${tag}`, [sgn * 0.030 * S, L.seatTopY - 0.06 * S, L.seatTopZ - 0.01 * S], [sgn * L.stayHalfW, L.rWheel, L.rearAxleZ], 0.013 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot });
        const dropout = makeMesh(`rear_dropout_${tag}`, makeRoundedBox(0.016 * S, 0.056 * S, 0.068 * S, 0.006 * S, 1, 2.2), matAlloy);
        dropout.position.set(sgn * L.stayHalfW, L.rWheel, L.rearAxleZ);
        chassisPivot.add(dropout);
    }
    makeStrutBetween('rear_axle_shaft', [-L.stayHalfW, L.rWheel, L.rearAxleZ], [L.stayHalfW, L.rWheel, L.rearAxleZ], 0.016 * S, matAlloy, { embed: 0.01 * S, radialSeg: 8, parent: chassisPivot });

    // Rear wheel pivot + wheel + hub motor cap + cassette
    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', wheelRPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r', spokeCount: 6 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });
    const rearHubGeo = makeLatheProfile([
        [0, -0.056 * S], [0.068 * S, -0.056 * S], [0.076 * S, -0.036 * S],
        [0.076 * S, 0.036 * S], [0.068 * S, 0.056 * S], [0, 0.056 * S]
    ], 14);
    rearHubGeo.rotateZ(Math.PI * 0.5);
    wheelRPivot.add(makeMesh('rear_hub_motor', rearHubGeo, matRim));
    rearHubGeo.dispose();

    // Right-side (-X) drivetrain: chain guard + upper/lower chain runs + rear cassette
    const chainGuardPts = [
        [L.bbZ + 0.07 * S, L.bbY + 0.065 * S],
        [L.rearAxleZ + 0.02 * S, L.rWheel + 0.044 * S],
        [L.rearAxleZ - 0.02 * S, L.rWheel - 0.038 * S],
        [L.bbZ + 0.05 * S, L.bbY - 0.068 * S]
    ];
    const chainGuardGeo = makeBeveledExtrude(chainGuardPts, 0.014 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.022 * S });
    const chainGuard = makeMesh('drivetrain_chain_guard', chainGuardGeo, matTrim);
    chainGuard.position.set(-0.078 * S, 0, 0);
    chassisPivot.add(chainGuard);
    chainGuardGeo.dispose();
    makeStrutBetween('drive_chain_top', [-0.066 * S, L.bbY + 0.062 * S, L.bbZ], [-0.064 * S, L.rWheel + 0.036 * S, L.rearAxleZ], 0.008 * S, matAlloy, { radialSeg: 6, parent: chassisPivot });
    makeStrutBetween('drive_chain_bot', [-0.066 * S, L.bbY - 0.062 * S, L.bbZ], [-0.064 * S, L.rWheel - 0.036 * S, L.rearAxleZ], 0.008 * S, matAlloy, { radialSeg: 6, parent: chassisPivot });

    // Rear fender hugging rear tire with clean clearance
    const rFenderArc = L.rWheel + 0.042 * S;
    const rearFenderPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (-0.18 + (i / 10) * 1.02) * Math.PI;
        rearFenderPts.push([0, L.rWheel + Math.sin(a) * rFenderArc, L.rearAxleZ - Math.cos(a) * rFenderArc]);
    }
    const rearFender = makeMesh('rear_fender', makeTaperedTube(rearFenderPts, 0.058 * S, 16, 8, { profile: 'd_trim', aspect: 0.34, normalHint: [0, 1, 0] }), matTrim);
    chassisPivot.add(rearFender);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_fender_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.stayHalfW, L.rWheel, L.rearAxleZ], [sgn * 0.048 * S, L.rWheel + 0.14 * S, L.rearAxleZ - rFenderArc * 0.88], 0.005 * S, matAlloy, { radialSeg: 6, parent: chassisPivot });
    }

    // Taillight pod mounted cleanly on rear fender/rack
    const tailY = L.hasCargoRack ? L.rackY - 0.025 * S : L.rWheel + 0.17 * S;
    const tailZ = L.hasCargoRack ? L.rearAxleZ - 0.25 * S : L.rearAxleZ - rFenderArc * 0.90;
    const tailPod = makeMesh('taillight_housing', makeRoundedBox(0.085 * S, 0.038 * S, 0.042 * S, 0.009 * S, 2, 2.4), matTrim);
    tailPod.position.set(0, tailY, tailZ);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.068 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.6), matTaillight, false);
    tailLens.position.set(0, tailY, tailZ - 0.018 * S);
    chassisPivot.add(tailPod, tailLens);

    // Seatpost, clamp & sculpted cushioned commuter saddle
    const seatClamp = makeMesh('seatpost_clamp', makeRoundedBox(0.058 * S, 0.032 * S, 0.062 * S, 0.010 * S, 1, 2.2), matAlloy);
    seatClamp.position.set(0, L.seatTopY, L.seatTopZ);
    chassisPivot.add(seatClamp);
    makeStrutBetween('seatpost_shaft', [0, L.seatTopY - 0.01 * S, L.seatTopZ], [0, L.saddleY - 0.04 * S, L.saddleZ + 0.02 * S], 0.016 * S, matAlloy, { embed: 0.015 * S, radialSeg: 10, parent: chassisPivot });

    const saddleBase = markNamedPart(makeMesh('commuter_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.062 * S, 0.26 * S, 0.026 * S, 2, 2.4, 0.84)), matLeather));
    saddleBase.position.set(0, L.saddleY, L.saddleZ);
    const saddleNose = makeMesh('saddle_nose', makeRoundedBox(0.088 * S, 0.046 * S, 0.12 * S, 0.020 * S, 2, 2.5), matLeather);
    saddleNose.position.set(0, L.saddleY - 0.004 * S, L.saddleZ + 0.12 * S);
    chassisPivot.add(saddleBase, saddleNose);
    for (const sgn of [-1, 1]) {
        const springGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.006 * S], [0.015 * S, 0.022 * S], [0.018 * S, 0.040 * S], [0, 0.044 * S]], 8);
        const spring = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, springGeo, matAlloy);
        spring.position.set(sgn * 0.048 * S, L.saddleY - 0.062 * S, L.saddleZ - 0.065 * S);
        chassisPivot.add(spring);
        springGeo.dispose();
    }

    // --- 2. Optional Rear Cargo Rack + Wooden Deck + Asymmetric Left-Side Pannier Bag ---
    if (L.hasCargoRack) {
        const rackW = 0.20 * S;
        const rackLen = 0.42 * S;
        const rackZ = L.rearAxleZ - 0.02 * S;
        const rackFrame = markNamedPart(makeMesh('rear_cargo_rack', bakeConvexEdgeHighlight(makeRoundedBox(rackW, 0.022 * S, rackLen, 0.008 * S, 2, 2.3)), matTrim));
        rackFrame.position.set(0, L.rackY, rackZ);
        chassisPivot.add(rackFrame);

        for (let i = -1; i <= 1; i++) {
            const slat = makeMesh(`rack_wood_slat_${i + 2}`, makeRoundedBox(0.044 * S, 0.012 * S, rackLen * 0.88, 0.004 * S, 1, 2.2), matWood);
            slat.position.set(i * 0.056 * S, L.rackY + 0.014 * S, rackZ);
            chassisPivot.add(slat);
        }
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_stay_rear_${tag}`, [sgn * L.stayHalfW, L.rWheel + 0.01 * S, L.rearAxleZ], [sgn * rackW * 0.44, L.rackY, rackZ - rackLen * 0.34], 0.009 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: chassisPivot });
            makeStrutBetween(`rack_stay_front_${tag}`, [sgn * 0.032 * S, L.seatTopY - 0.07 * S, L.seatTopZ - 0.01 * S], [sgn * rackW * 0.44, L.rackY, rackZ + rackLen * 0.38], 0.009 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: chassisPivot });
        }

        // Hero Asymmetry: Left-side (+X) leather commuter pannier bag clipped to rack rail
        const pannier = markNamedPart(makeMesh('left_pannier_bag', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.28 * S, 0.022 * S, 2, 2.3)), matLeather));
        pannier.position.set(rackW * 0.5 + 0.052 * S, L.rackY - 0.14 * S, rackZ - 0.01 * S);
        const pannierFlap = makeMesh('pannier_top_flap', makeRoundedBox(0.118 * S, 0.068 * S, 0.29 * S, 0.016 * S, 2, 2.3), matLeather);
        pannierFlap.position.set(rackW * 0.5 + 0.056 * S, L.rackY - 0.042 * S, rackZ - 0.01 * S);
        chassisPivot.add(pannier, pannierFlap);
        for (const zOff of [-0.075 * S, 0.075 * S]) {
            const buckle = makeMesh(`pannier_buckle_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.2), matBrass);
            buckle.position.set(rackW * 0.5 + 0.112 * S, L.rackY - 0.095 * S, rackZ + zOff);
            chassisPivot.add(buckle);
        }
    }

    // --- 3. Articulated Pedal Crankset ---
    const crankPivot = markNamedPart(mountPivotAtLocal('pedal_crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const cogPts = makeCogPoints(18, 0.088 * S, 0.072 * S, 0.48);
    const sprocketGeo = makeBeveledExtrude(cogPts, 0.010 * S, 0.003 * S, { axis: 'x' });
    const sprocket = makeMesh('front_chainring', sprocketGeo, matAlloy);
    sprocket.position.set(-0.064 * S, 0, 0);
    crankPivot.add(sprocket);
    sprocketGeo.dispose();

    for (const [sgn, dirY] of [[1, 1], [-1, -1]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * 0.082 * S;
        const armLen = 0.155 * S;
        makeStrutBetween(`crank_arm_${tag}`, [armX, 0, 0], [armX, dirY * armLen, 0], 0.013 * S, matAlloy, { embed: 0.01 * S, radialSeg: 8, parent: crankPivot });
        const pedal = makeMesh(`pedal_platform_${tag}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.076 * S, 0.006 * S, 1, 2.3), matRubber);
        pedal.position.set(armX + sgn * 0.048 * S, dirY * armLen, 0);
        crankPivot.add(pedal);
    }

    // --- 4. Articulated Left-Side Kickstand ---
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.068 * S, L.bbY - 0.02 * S, L.bbZ - 0.16 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [-52, 0] }
    }));
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_rest_offset', { rot: [0.16, 0.08, 0] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.012 * S, -0.02 * S, -0.26 * S], 0.010 * S, matTrim, { embed: 0.01 * S, radialSeg: 8, parent: ksOffset });
    const ksFoot = makeMesh('kickstand_foot', makeRoundedBox(0.028 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.2), matRubber);
    ksFoot.position.set(0.012 * S, -0.02 * S, -0.265 * S);
    ksOffset.add(ksFoot);

    // --- 5. Steerable Front Fork, Wheel, Handlebars, LCD Telemetry & Headlight ---
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headBotY, L.headBotZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const fAxleRelY = L.rWheel - L.headBotY;
    const fAxleRelZ = L.frontAxleZ - L.headBotZ;

    const forkCrown = makeMesh('front_fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.25, 0.044 * S, 0.068 * S, 0.012 * S, 2, 2.4)), matTrim);
    forkCrown.position.set(0, -0.015 * S, 0.008 * S);
    steerPivot.add(forkCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xLeg = sgn * L.forkHalfW;
        const midY = fAxleRelY * 0.45;
        const midZ = fAxleRelZ * 0.45;
        makeStrutBetween(`fork_stanchion_${tag}`, [xLeg, -0.015 * S, 0.008 * S], [xLeg, midY, midZ], L.rFork * 0.85, matAlloy, { embed: 0.014 * S, radialSeg: 10, parent: steerPivot });
        makeStrutBetween(`fork_lower_${tag}`, [xLeg, midY + 0.02 * S, midZ - 0.01 * S], [xLeg, fAxleRelY, fAxleRelZ], L.rFork * 1.15, matFrame, { embed: 0.014 * S, radialSeg: 10, parent: steerPivot });
    }
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW, fAxleRelY, fAxleRelZ], [L.forkHalfW, fAxleRelY, fAxleRelZ], 0.016 * S, matAlloy, { embed: 0.01 * S, radialSeg: 8, parent: steerPivot });

    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerPivot, [0, fAxleRelY, fAxleRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 6 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // Front fender hugging front tire
    const frontFenderPts = [];
    for (let i = 0; i <= 8; i++) {
        const a = (0.14 + (i / 8) * 0.72) * Math.PI;
        frontFenderPts.push([0, fAxleRelY + Math.sin(a) * rFenderArc, fAxleRelZ + Math.cos(a) * rFenderArc]);
    }
    steerPivot.add(makeMesh('front_fender', makeTaperedTube(frontFenderPts, 0.056 * S, 14, 8, { profile: 'd_trim', aspect: 0.34, normalHint: [0, 1, 0] }), matTrim));

    // Handlebar stem, swept handlebars, knurled grips, brake levers & brass bell
    const barRelY = L.barY - L.headBotY;
    const barRelZ = L.barZ - L.headBotZ;
    makeStrutBetween('handlebar_stem', [0, L.headTopY - L.headBotY - 0.02 * S, L.headTopZ - L.headBotZ], [0, barRelY, barRelZ], 0.019 * S, matAlloy, { embed: 0.015 * S, radialSeg: 10, parent: steerPivot });
    const stemClamp = makeMesh('stem_clamp', makeRoundedBox(0.064 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.3), matTrim);
    stemClamp.position.set(0, barRelY, barRelZ);
    steerPivot.add(stemClamp);

    const barPts = [
        [-L.barHalfW, barRelY + 0.018 * S, barRelZ - 0.085 * S],
        [-L.barHalfW * 0.55, barRelY + 0.012 * S, barRelZ - 0.012 * S],
        [0, barRelY, barRelZ],
        [L.barHalfW * 0.55, barRelY + 0.012 * S, barRelZ - 0.012 * S],
        [L.barHalfW, barRelY + 0.018 * S, barRelZ - 0.085 * S]
    ];
    steerPivot.add(markNamedPart(makeMesh('handlebar_tube', makeTaperedTube(barPts, L.rBar, 16, 10), matAlloy)));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gPts = [
            [sgn * L.barHalfW * 0.62, barRelY + 0.014 * S, barRelZ - 0.024 * S],
            [sgn * L.barHalfW * 1.02, barRelY + 0.019 * S, barRelZ - 0.088 * S]
        ];
        steerPivot.add(makeMesh(`handlebar_grip_${tag}`, makeTaperedTube(gPts, 0.020 * S, 8, 10), matLeather));
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.095 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2), matAlloy);
        lever.position.set(sgn * L.barHalfW * 0.66, barRelY - 0.008 * S, barRelZ + 0.014 * S);
        lever.rotation.y = sgn * 0.24;
        steerPivot.add(lever);
    }

    // Left handlebar brass commuter bell (asymmetric detail)
    const bellGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.026 * S], [0, 0.028 * S]], 12);
    const bell = makeMesh('handlebar_bell', bellGeo, matBrass);
    bell.position.set(0.115 * S, barRelY + 0.018 * S, barRelZ - 0.006 * S);
    steerPivot.add(bell);
    bellGeo.dispose();

    // Central LCD e-bike telemetry display
    const hudHousing = markNamedPart(makeMesh('ebike_lcd_display', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.024 * S, 0.064 * S, 0.007 * S, 2, 2.4)), matTrim));
    hudHousing.position.set(0, barRelY + 0.036 * S, barRelZ + 0.012 * S);
    hudHousing.rotation.x = 0.42;
    steerPivot.add(hudHousing);
    mountSurfaceDecal('ebike_lcd_screen', hudHousing, matHudDecal, [0.076 * S, 0.048 * S], { face: '+y', surfaceOffset: 0.0045 });

    // Retro-modern round LED headlight mounted ahead of fork crown
    const hlY = 0.055 * S;
    const hlZ = 0.088 * S;
    makeStrutBetween('headlight_bracket', [0, 0.005 * S, 0.015 * S], [0, hlY, hlZ - 0.025 * S], 0.009 * S, matTrim, { embed: 0.01 * S, radialSeg: 8, parent: steerPivot });
    const hlShellGeo = makeLatheProfile([
        [0, -0.042 * S], [0.034 * S, -0.038 * S], [0.052 * S, -0.010 * S],
        [0.056 * S, 0.032 * S], [0.048 * S, 0.038 * S], [0, 0.038 * S]
    ], 14);
    hlShellGeo.rotateX(Math.PI * 0.5);
    const hlShell = markNamedPart(makeMesh('headlight_shell', hlShellGeo, matTrim));
    hlShell.position.set(0, hlY, hlZ);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.002 * S], [0.042 * S, 0.012 * S], [0, 0.016 * S]], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, hlY, hlZ + 0.034 * S);
    steerPivot.add(hlShell, hlLens);
    hlShellGeo.dispose();
    hlLensGeo.dispose();

    // --- 6. Optional Front Utility Basket ---
    if (L.hasFrontBasket) {
        const bW = 0.28 * S;
        const bH = 0.16 * S;
        const bD = 0.21 * S;
        const bY = 0.175 * S;
        const bZ = 0.125 * S;
        const basketBase = markNamedPart(makeMesh('front_basket_base', bakeConvexEdgeHighlight(makeRoundedBox(bW, 0.018 * S, bD, 0.006 * S, 2, 2.2)), matWood));
        basketBase.position.set(0, bY - bH * 0.5, bZ);
        steerPivot.add(basketBase);

        const railOffsets = [bY - bH * 0.15, bY + bH * 0.35];
        for (const [idx, rY] of railOffsets.entries()) {
            makeStrutBetween(`basket_rail_f_${idx}`, [-bW * 0.48, rY, bZ + bD * 0.48], [bW * 0.48, rY, bZ + bD * 0.48], 0.007 * S, matTrim, { radialSeg: 6, parent: steerPivot });
            makeStrutBetween(`basket_rail_b_${idx}`, [-bW * 0.48, rY, bZ - bD * 0.48], [bW * 0.48, rY, bZ - bD * 0.48], 0.007 * S, matTrim, { radialSeg: 6, parent: steerPivot });
            makeStrutBetween(`basket_rail_l_${idx}`, [bW * 0.48, rY, bZ - bD * 0.48], [bW * 0.48, rY, bZ + bD * 0.48], 0.007 * S, matTrim, { radialSeg: 6, parent: steerPivot });
            makeStrutBetween(`basket_rail_r_${idx}`, [-bW * 0.48, rY, bZ - bD * 0.48], [-bW * 0.48, rY, bZ + bD * 0.48], 0.007 * S, matTrim, { radialSeg: 6, parent: steerPivot });
        }
        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                makeStrutBetween(`basket_post_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`, [sgnX * bW * 0.48, bY - bH * 0.5, bZ + sgnZ * bD * 0.48], [sgnX * bW * 0.48, bY + bH * 0.38, bZ + sgnZ * bD * 0.48], 0.007 * S, matTrim, { radialSeg: 6, parent: steerPivot });
            }
            makeStrutBetween(`basket_strut_${sgnX > 0 ? 'l' : 'r'}`, [sgnX * L.forkHalfW, -0.02 * S, 0.01 * S], [sgnX * bW * 0.42, bY - bH * 0.48, bZ + bD * 0.18], 0.008 * S, matTrim, { embed: 0.01 * S, radialSeg: 6, parent: steerPivot });
        }

        const parcel = makeMesh('basket_parcel', makeRoundedBox(bW * 0.62, bH * 0.62, bD * 0.56, 0.016 * S, 2, 2.3), matGlass);
        parcel.position.set(0.02 * S, bY - 0.01 * S, bZ);
        parcel.rotation.y = 0.18;
        steerPivot.add(parcel);
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.032 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    if (L.hasCargoRack) {
        addSocket('cargo_slot_1', chassisPivot, [0, L.rackY + 0.028 * S, L.rearAxleZ - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addAutoCollider(chassisPivot, { name: 'col_ebike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerPivot, { name: 'col_ebike_fork', type: 'box', parentNode: steerPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}