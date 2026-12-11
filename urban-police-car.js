// Asset: urban_police_car | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Wide-Body Patrol Cruiser
export const meta = {
    id: 'urban_police_car',
    name: 'Urban Police Car',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'emergency_siren'],
    sceneTags: ['vehicle', 'police', 'emergency', 'cruiser', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_black_white', options: ['metro_black_white', 'interceptor_navy', 'highvis_urban'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.32, step: 0.14 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_patrol', options: ['full_patrol', 'unmarked_slicktop', 'heavy_interceptor'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Metro Patrol',
            values: { colorway: 'metro_black_white', accentColor: '', chassisLength: 4.08, tacticalKit: 'full_patrol', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact High-Vis',
            values: { colorway: 'highvis_urban', accentColor: '', chassisLength: 3.76, tacticalKit: 'unmarked_slicktop', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Interceptor Open',
            values: { colorway: 'metro_black_white', accentColor: '', chassisLength: 4.32, tacticalKit: 'heavy_interceptor', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Pursuit',
            values: { colorway: 'interceptor_navy', accentColor: '#00E5FF', chassisLength: 4.08, tacticalKit: 'heavy_interceptor', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unmarked Slicktop Open',
            values: { colorway: 'interceptor_navy', accentColor: '#FF9E2C', chassisLength: 3.94, tacticalKit: 'unmarked_slicktop', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['urban_ambulance_van', 'urban_fire_engine', 'city_asphalt_intersection', 'metropolitan_traffic_officer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_black_white', 'interceptor_navy', 'highvis_urban'], 'metro_black_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.32, 4.08);
    const tacticalKit = pick(options.tacticalKit, ['full_patrol', 'unmarked_slicktop', 'heavy_interceptor'], 'full_patrol');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, tacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_black_white: { body: '#232832', roofDoor: '#EEF5FB', trim: '#1B1F27', rim: '#BCC6D2', caliper: '#E63946', blueLed: '#00B8FF', stripe: '#2F6FD6', badge: '#D4A24C' },
        interceptor_navy: { body: '#1F304D', roofDoor: '#283C5E', trim: '#161B24', rim: '#96A2B0', caliper: '#00E5FF', blueLed: '#00E5FF', stripe: '#E2EBF5', badge: '#D4A24C' },
        highvis_urban: { body: '#EEF5FB', roofDoor: '#EEF5FB', trim: '#252B36', rim: '#C2CDD8', caliper: '#FF9E2C', blueLed: '#00B8FF', stripe: '#D8F236', badge: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_black_white;
    const blueLedHex = resolveHex(accentColor, pal.blueLed);
    const headLightHex = '#EAF6FF';
    const redLedHex = '#FF2A3C';
    const amberHex = '#FF9E2C';

    const hasLightbar = tacticalKit !== 'unmarked_slicktop';
    const hasPushBumper = tacticalKit !== 'unmarked_slicktop';
    const isHeavy = tacticalKit === 'heavy_interceptor';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.26 * S,
        rearBotZ: -1.24 * S,
        rearTopZ: -0.86 * S,
        frontTopZ: 0.24 * S,
        hasLightbar,
        hasPushBumper,
        isHeavy
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.16, hdrClearcoat: 0.82
    });
    const matRoofDoor = makeMat('mat_car_door_roof', 'primary_surface', {
        color: pal.roofDoor, roughness: 0.20, metalness: 0.10, hdrClearcoat: 0.80
    });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_car_steel', 'metal_hardware', {
        color: '#343B46', roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.06,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.28, nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matLedBlue = makeMat('mat_led_blue', 'emissive_core', {
        color: blueLedHex, roughness: 0.10, metalness: 0.05,
        emissive: blueLedHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: blueLedHex, dayEmissiveIntensity: 0.42, nightEmissive: blueLedHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matLedRed = makeMat('mat_led_red', 'emissive_core', {
        color: redLedHex, roughness: 0.12, metalness: 0.05,
        emissive: redLedHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: redLedHex, dayEmissiveIntensity: 0.38, nightEmissive: redLedHex, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matAmber = makeMat('mat_led_amber', 'emissive_core', {
        color: amberHex, roughness: 0.14, metalness: 0.05,
        emissive: amberHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: amberHex, dayEmissiveIntensity: 0.22, nightEmissive: amberHex, nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const doorDecalMat = makeCanvasDecal('mat_decal_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.62, w - 32, h * 0.13);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(16, h * 0.77, w - 32, h * 0.045);

        ctx.save();
        ctx.translate(w * 0.22, h * 0.36);
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? 48 : 22;
            if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
            else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E2A3A';
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = colorway === 'interceptor_navy' ? '#EEF5FB' : '#19212E';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', w * 0.36, h * 0.34, w * 0.58);

        ctx.fillStyle = colorway === 'highvis_urban' ? '#19212E' : '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('METRO 911 • UNIT 409', 26, h * 0.685, w - 52);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.08 });

    const roofNumDecalMat = makeCanvasDecal('mat_decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = colorway === 'interceptor_navy' ? '#E2EBF5' : '#1A2230';
        ctx.font = 'bold 172px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('409', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.05 });

    const plateDecalMat = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F3F6FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2458B8';
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.strokeStyle = '#1F2633';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUNICIPAL', w * 0.5, h * 0.13, w * 0.84);
        ctx.fillStyle = '#18202C';
        ctx.font = 'bold 96px sans-serif';
        ctx.fillText('PD-409', w * 0.5, h * 0.62, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_black_white;
        const bx = rHex(applied.accentColor, p.blueLed);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_door_roof) matByName.mat_car_door_roof.color.set(p.roofDoor);
        if (matByName.mat_car_trim) matByName.mat_car_trim.color.set(p.trim);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_caliper) matByName.mat_car_caliper.color.set(p.caliper);
        if (matByName.mat_led_blue) {
            matByName.mat_led_blue.color.set(bx);
            setDayEmissive(matByName.mat_led_blue, bx, 0.42);
            setNightEmissive(matByName.mat_led_blue, bx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S, trunkSlopeDrop: 0.05 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('police_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.48, 0.065 * S, 0.92 * S, 0.022 * S, 2, 2.4)), matBody);
    hoodDome.position.set(0, L.beltlineY - 0.045 * S, L.doorFrontZ + 0.54 * S);
    const hoodVent = makeMesh('hood_intake_vent', makeRecessedPanel(0.42 * S, 0.045 * S, 0.22 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.018 * S, L.doorFrontZ + 0.56 * S);

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.072 * S, 0.24 * S, 0.015 * S, 2, 2.6)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.length * 0.5 - 0.04 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.23 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.01 * S);
    const grilleBar = makeMesh('front_grille_chrome_bar', makeRoundedBox(L.width * 0.48, 0.032 * S, 0.026 * S, 0.008 * S, 1, 2.6), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 + 0.024 * S);
    chassisPivot.add(hoodDome, hoodVent, splitter, frontGrille, grilleBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strobe = makeMesh(`grille_strobe_${tag}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matLedRed : matLedBlue, false);
        strobe.position.set(sgn * 0.24 * S, L.groundClearance + 0.33 * S, L.length * 0.5 + 0.026 * S);
        chassisPivot.add(strobe);
    }

    if (L.hasPushBumper) {
        const pbZ = L.length * 0.5 + 0.095 * S;
        const pbProfile = [[-0.08 * S, 0], [0.06 * S, 0.02 * S], [0.11 * S, 0.26 * S], [0.06 * S, 0.48 * S], [-0.05 * S, 0.50 * S], [-0.08 * S, 0.32 * S]];
        const pbUprightGeo = makeBeveledExtrude(pbProfile, 0.055 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`push_bumper_upright_${tag}`, pbUprightGeo, matSteel);
            upright.position.set(sgn * 0.44 * S, L.groundClearance + 0.04 * S, pbZ);
            const pad = makeMesh(`push_bumper_pad_${tag}`, makeRoundedBox(0.068 * S, 0.38 * S, 0.042 * S, 0.010 * S, 1, 2.5), matTrim);
            pad.position.set(sgn * 0.44 * S, L.groundClearance + 0.28 * S, pbZ + 0.095 * S);
            const horn = makeMesh(`siren_speaker_${tag}`, makeRecessedPanel(0.14 * S, 0.11 * S, 0.07 * S, 0.016 * S, 0.032 * S, 0.006 * S), matSteel);
            horn.position.set(sgn * 0.22 * S, L.groundClearance + 0.36 * S, pbZ - 0.01 * S);
            chassisPivot.add(upright, pad, horn);
            makeStrutBetween(`push_bumper_brace_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.16 * S, pbZ - 0.02 * S], [sgn * 0.44 * S, L.groundClearance + 0.16 * S, L.length * 0.5 - 0.06 * S], 0.026 * S, matSteel, { parent: chassisPivot });
        }
        pbUprightGeo.dispose();

        const pbTopBar = markNamedPart(makeMesh('push_bumper_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.052 * S, 0.062 * S, 0.012 * S, 2, 2.5)), matSteel));
        pbTopBar.position.set(0, L.groundClearance + 0.48 * S, pbZ + 0.035 * S);
        const pbBotBar = makeMesh('push_bumper_bot_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.5)), matSteel);
        pbBotBar.position.set(0, L.groundClearance + 0.15 * S, pbZ + 0.045 * S);
        chassisPivot.add(pbTopBar, pbBotBar);

        if (L.isHeavy) {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const wingTop = makeMesh(`bumper_wrap_top_${tag}`, makeRoundedBox(0.44 * S, 0.036 * S, 0.042 * S, 0.009 * S, 1, 2.5), matSteel);
                wingTop.position.set(sgn * 0.68 * S, L.groundClearance + 0.46 * S, pbZ - 0.015 * S);
                wingTop.rotation.y = sgn * -0.18;
                const wingBot = makeMesh(`bumper_wrap_bot_${tag}`, makeRoundedBox(0.44 * S, 0.038 * S, 0.044 * S, 0.009 * S, 1, 2.5), matSteel);
                wingBot.position.set(sgn * 0.68 * S, L.groundClearance + 0.24 * S, pbZ - 0.015 * S);
                wingBot.rotation.y = sgn * -0.18;
                const wingPost = makeMesh(`bumper_wrap_post_${tag}`, makeRoundedBox(0.038 * S, 0.25 * S, 0.044 * S, 0.009 * S, 1, 2.5), matSteel);
                wingPost.position.set(sgn * 0.88 * S, L.groundClearance + 0.35 * S, pbZ - 0.055 * S);
                chassisPivot.add(wingTop, wingBot, wingPost);
            }
        }
    }

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.15 * S, 0.18 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.02 * S);
    const rearTrimBand = makeMesh('rear_trunk_trim', makeRoundedBox(L.width * 0.84, 0.055 * S, 0.035 * S, 0.008 * S, 1, 2.6), matTrim);
    rearTrimBand.position.set(0, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.006 * S);
    const rearPlateHolder = makeMesh('rear_license_plate', makeRoundedBox(0.38 * S, 0.17 * S, 0.028 * S, 0.006 * S, 1, 2.6), matTrim);
    rearPlateHolder.position.set(0, L.groundClearance + 0.30 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(diffuser, rearTrimBand, rearPlateHolder);
    mountSurfaceDecal('decal_rear_plate', rearPlateHolder, plateDecalMat, [0.34 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.16 * S], [0.032 * S, 0.16 * S], [0, 0.14 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.06 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    if (L.isHeavy) {
        const wingBlade = markNamedPart(makeMesh('rear_pursuit_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.044 * S, 0.24 * S, 0.012 * S, 2, 2.4)), matTrim));
        wingBlade.position.set(0, L.beltlineY + 0.16 * S, -L.length * 0.5 + 0.18 * S);
        wingBlade.rotation.x = 0.08;
        chassisPivot.add(wingBlade);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`wing_pylon_${tag}`, makeRoundedBox(0.036 * S, 0.20 * S, 0.16 * S, 0.008 * S, 1, 2.5), matSteel);
            pylon.position.set(sgn * 0.56 * S, L.beltlineY + 0.055 * S, -L.length * 0.5 + 0.19 * S);
            const endplate = makeMesh(`wing_endplate_${tag}`, makeRoundedBox(0.026 * S, 0.13 * S, 0.28 * S, 0.006 * S, 1, 2.5), matBody);
            endplate.position.set(sgn * (L.width * 0.44), L.beltlineY + 0.165 * S, -L.length * 0.5 + 0.18 * S);
            chassisPivot.add(pylon, endplate);
        }
    } else {
        const lipSpoiler = makeMesh('rear_trunk_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.042 * S, 0.11 * S, 0.012 * S, 2, 2.5)), matTrim);
        lipSpoiler.position.set(0, L.beltlineY - 0.03 * S, -L.length * 0.5 + 0.09 * S);
        chassisPivot.add(lipSpoiler);
    }

    const gh = buildVehicleGreenhouse('police_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ, rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matRoofDoor, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matRoofDoor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, doorDecalMat, [0.74 * S, 0.36 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: blueLedHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ, cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 6
    }, { trim: matTrim, hardware: matSteel });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.082 * S, 0.026 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.016 * S);
        const hlTurn = makeMesh(`front_turn_lens_${tag}`, makeRoundedBox(0.075 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6), matAmber, false);
        hlTurn.position.set(sgn * 0.78 * S, hlY - 0.045 * S, L.length * 0.5 + 0.012 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, 2.8), matLedRed, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, hlTurn, tlBezel, tlLens);

        const sideSkirt = makeMesh(`rocker_skirt_${tag}`, makeRoundedBox(0.065 * S, 0.11 * S, (L.frontAxleZ - L.rearAxleZ) - 0.96 * S, 0.014 * S, 1, 2.5), matTrim);
        sideSkirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.06 * S, 0);
        chassisPivot.add(sideSkirt);
    }

    if (L.hasLightbar) {
        const lbZ = -0.10 * S;
        const lbY = L.roofY + 0.088 * S;
        const lbCenter = markNamedPart(makeMesh('lightbar_center_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.086 * S, 0.24 * S, 0.016 * S, 2, 2.5)), matSteel));
        lbCenter.position.set(0, lbY, lbZ);
        const lbRed = makeMesh('lightbar_lens_red', makeRoundedBox(0.42 * S, 0.080 * S, 0.22 * S, 0.018 * S, 2, 2.4), matLedRed, false);
        lbRed.position.set(0.32 * S, lbY, lbZ);
        const lbBlue = makeMesh('lightbar_lens_blue', makeRoundedBox(0.42 * S, 0.080 * S, 0.22 * S, 0.018 * S, 2, 2.4), matLedBlue, false);
        lbBlue.position.set(-0.32 * S, lbY, lbZ);
        const lbCap = makeMesh('lightbar_top_cap', makeRoundedBox(1.06 * S, 0.016 * S, 0.18 * S, 0.006 * S, 1, 2.5), matTrim);
        lbCap.position.set(0, lbY + 0.044 * S, lbZ);
        chassisPivot.add(lbCenter, lbRed, lbBlue, lbCap);

        for (const sgn of [-1, 1]) {
            const foot = makeMesh(`lightbar_mount_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.068 * S, 0.18 * S, 0.010 * S, 1, 2.5), matSteel);
            foot.position.set(sgn * 0.44 * S, L.roofY + 0.028 * S, lbZ);
            const alley = makeMesh(`lightbar_alley_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.046 * S, 0.08 * S, 0.005 * S, 1, 2.5), matHeadlight, false);
            alley.position.set(sgn * 0.535 * S, lbY, lbZ);
            chassisPivot.add(foot, alley);
        }
    }

    mountSurfaceDecal('decal_roof_unit', gh.roofMesh, roofNumDecalMat, [0.46 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.34 * S]
    });

    const sharkGeo = makeBeveledExtrude([[0, 0], [0.18 * S, 0], [0.04 * S, 0.085 * S], [-0.04 * S, 0.085 * S]], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S });
    const sharkFin = makeMesh('roof_shark_antenna', sharkGeo, matTrim);
    sharkFin.position.set(0, L.roofY - 0.008 * S, L.rearTopZ + 0.12 * S);
    chassisPivot.add(sharkFin);
    sharkGeo.dispose();

    if (L.isHeavy) {
        for (const sgn of [-1, 1]) {
            const alpr = makeMesh(`roof_alpr_pod_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.068 * S, 0.18 * S, 0.012 * S, 1, 2.4), matSteel);
            alpr.position.set(sgn * 0.48 * S, L.roofY + 0.028 * S, L.rearTopZ + 0.22 * S);
            alpr.rotation.y = sgn * 0.42;
            chassisPivot.add(alpr);
        }
    }

    // Hero Asymmetry 1: Left A-pillar tactical spotlight
    const spotBase = makeMesh('a_pillar_spot_base', makeRoundedBox(0.075 * S, 0.065 * S, 0.11 * S, 0.012 * S, 1, 2.5), matSteel);
    spotBase.position.set(L.width * 0.455, L.beltlineY + 0.045 * S, L.doorFrontZ + 0.12 * S);
    const spotHousingGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.068 * S, 0.045 * S], [0.072 * S, 0.095 * S], [0, 0.095 * S]], 12);
    spotHousingGeo.rotateX(Math.PI * 0.5);
    const spotHousing = markNamedPart(makeMesh('tactical_spotlight_housing', spotHousingGeo, matTrim));
    spotHousing.position.set(L.width * 0.495, L.beltlineY + 0.125 * S, L.doorFrontZ + 0.13 * S);
    spotHousingGeo.dispose();
    const spotLens = makeMesh('tactical_spotlight_lens', makeRoundedBox(0.105 * S, 0.105 * S, 0.022 * S, 0.042 * S, 2, 2.2), matHeadlight, false);
    spotLens.position.set(L.width * 0.495, L.beltlineY + 0.125 * S, L.doorFrontZ + 0.228 * S);
    makeStrutBetween('tactical_spotlight_arm', [L.width * 0.455, L.beltlineY + 0.045 * S, L.doorFrontZ + 0.12 * S], [L.width * 0.495, L.beltlineY + 0.125 * S, L.doorFrontZ + 0.15 * S], 0.018 * S, matChrome, { parent: chassisPivot });
    chassisPivot.add(spotBase, spotHousing, spotLens);

    // Hero Asymmetry 2: Right-rear trunk tactical radio whip antenna
    const whipBaseGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.045 * S], [0.012 * S, 0.065 * S], [0, 0.065 * S]], 10);
    const whipBase = makeMesh('trunk_antenna_base', whipBaseGeo, matSteel);
    whipBase.position.set(-0.68 * S, L.beltlineY - 0.04 * S, -L.length * 0.5 + 0.26 * S);
    whipBaseGeo.dispose();
    chassisPivot.add(whipBase);
    makeStrutBetween('trunk_whip_antenna', [-0.68 * S, L.beltlineY + 0.01 * S, -L.length * 0.5 + 0.26 * S], [-0.72 * S, L.roofY + 0.28 * S, -L.length * 0.5 + 0.18 * S], [0.011 * S, 0.005 * S], matSteel, { parent: chassisPivot });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + (L.hasLightbar ? 0.14 : 0.02) * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(chassisPivot, { name: 'col_police_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}