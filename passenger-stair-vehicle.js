// Asset: passenger_stair_vehicle | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Airport Ground Support

export const meta = {
    id: 'passenger_stair_vehicle',
    name: 'Passenger Stair Vehicle',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevating_stairs'],
    sceneTags: ['airport', 'gse', 'vehicle', 'truck', 'stairs', 'boarding', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airport_yellow', options: ['airport_yellow', 'airline_white', 'cargo_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairElevation: { type: 'number', group: 'proportion', default: 0.5, min: 0.0, max: 1.0, step: 0.25 },
        hasWeatherCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airport Ops Standard', values: { colorway: 'airport_yellow', accentColor: '', stairElevation: 0.5, hasWeatherCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Narrow-Body Open Air', values: { colorway: 'airline_white', accentColor: '', stairElevation: 0.0, hasWeatherCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Wide-Body Max Dock', values: { colorway: 'airport_yellow', accentColor: '', stairElevation: 1.0, hasWeatherCanopy: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Tarmac Duty', values: { colorway: 'cargo_orange', accentColor: '#FF9E2C', stairElevation: 0.5, hasWeatherCanopy: true, openAmount: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Airline Uncovered', values: { colorway: 'airline_white', accentColor: '#00E5FF', stairElevation: 0.75, hasWeatherCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tug', 'airport_fuel_bowser', 'airport_pushback_tractor', 'airport_boarding_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airport_yellow', 'airline_white', 'cargo_orange'], 'airport_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairElevation = clamp(options.stairElevation, 0.0, 1.0, 0.5);
    const hasWeatherCanopy = options.hasWeatherCanopy !== undefined ? Boolean(options.hasWeatherCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stairElevation, hasWeatherCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airport_yellow: { body: '#E8B62C', cab: '#EEF5FB', stairSide: '#D9A31E', trim: '#282E38', rim: '#C2CDD8', caliper: '#E63946', stripe: '#1E232B', light: '#FF9E2C' },
        airline_white: { body: '#EEF5FB', cab: '#2F6FD6', stairSide: '#DCE6F0', trim: '#252B34', rim: '#B8C4D0', caliper: '#2F6FD6', stripe: '#2F6FD6', light: '#00E5FF' },
        cargo_orange: { body: '#DF6D28', cab: '#EEF5FB', stairSide: '#C95A18', trim: '#232830', rim: '#B4BECA', caliper: '#FF9E2C', stripe: '#1D2229', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.airport_yellow;
    const beaconHex = resolveHex(accentColor, pal.light);

    const stairPitchDeg = 32 + stairElevation * 9;
    const stairPitchRad = stairPitchDeg * Math.PI / 180;
    const stairRunLen = 3.95 * S;
    const stepCount = 13;

    const L = strictLayout({
        S,
        length: 5.50 * S,
        width: 2.16 * S,
        groundClearance: 0.26 * S,
        beltlineY: 0.96 * S,
        roofY: 1.82 * S,
        rWheel: 0.41 * S,
        tireW: 0.30 * S,
        frontAxleZ: 1.92 * S,
        rearAxleZ: -1.58 * S,
        trackHalfW: 0.94 * S,
        doorFrontZ: 1.38 * S,
        doorRearZ: 0.44 * S,
        stairPivotY: 0.56 * S,
        stairPivotZ: -2.26 * S,
        stairRunLen,
        stairWidth: 1.36 * S,
        stairPitchRad,
        platformLen: 1.28 * S,
        platformWidth: 1.62 * S,
        railH: 0.96 * S,
        dockSlideMax: 0.42 * S,
        jackDeployDrop: openAmount * 0.18 * S
    });

    const matBody = makeMat('mat_stair_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.28, metalness: 0.14, hdrClearcoat: 0.65, weathering: 'subtle'
    });
    const matCab = makeMat('mat_stair_cab', 'primary_surface', {
        color: pal.cab, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matStairSide = makeMat('mat_stair_fascia', 'primary_surface', {
        color: pal.stairSide, roughness: 0.34, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_stair_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matTread = makeMat('mat_stair_tread', 'metal_hardware', {
        color: '#525A66', roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matNosing = makeMat('mat_stair_nosing', 'secondary_trim', {
        color: '#F2C94C', roughness: 0.46, metalness: 0.06
    });
    const matSteel = makeMat('mat_stair_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_stair_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_stair_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_stair_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_stair_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_stair_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matCanopyGlass = makeMat('mat_stair_canopy', 'glass_clear', {
        color: '#A7DCF8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_stair_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_stair_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_stair_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matStepLed = makeMat('mat_stair_step_led', 'emissive_core', {
        color: beaconHex, roughness: 0.18, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.12, nightEmissive: beaconHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const sideLiveryMat = makeCanvasDecal('decal_stair_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.72, w, h * 0.24);
        ctx.fillStyle = '#F2C94C';
        for (let i = 0; i < 6; i++) {
            const x0 = 14 + i * 22;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.72);
            ctx.lineTo(x0 + 12, h * 0.72);
            ctx.lineTo(x0 + 4, h * 0.96);
            ctx.lineTo(x0 - 8, h * 0.96);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRPORT GSE-04', 24, h * 0.38, w - 48);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('PASSENGER BOARDING STAIRS', 162, h * 0.84, w - 180);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05 });

    const rearHazardMat = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        for (let i = -2; i < 10; i++) {
            const x0 = i * 36;
            ctx.beginPath();
            ctx.moveTo(x0, 0);
            ctx.lineTo(x0 + 18, 0);
            ctx.lineTo(x0 + 36, h);
            ctx.lineTo(x0 + 18, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX 15 KM/H', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04 });

    const noseBadgeMat = makeCanvasDecal('decal_nose_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GSE-04', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airport_yellow;
        const bx = rHex(applied.accentColor, p.light);
        if (matByName.mat_stair_body) matByName.mat_stair_body.color.set(p.body);
        if (matByName.mat_stair_cab) matByName.mat_stair_cab.color.set(p.cab);
        if (matByName.mat_stair_fascia) matByName.mat_stair_fascia.color.set(p.stairSide);
        if (matByName.mat_stair_rim) matByName.mat_stair_rim.color.set(p.rim);
        if (matByName.mat_stair_caliper) matByName.mat_stair_caliper.color.set(p.caliper);
        if (matByName.mat_stair_beacon) {
            matByName.mat_stair_beacon.color.set(bx);
            setDayEmissive(matByName.mat_stair_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_stair_beacon, bx, 1.65);
        }
        if (matByName.mat_stair_step_led) {
            matByName.mat_stair_step_led.color.set(bx);
            setDayEmissive(matByName.mat_stair_step_led, bx, 0.12);
            setNightEmissive(matByName.mat_stair_step_led, bx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S, trunkSlopeDrop: 0.02 * S, hoodLength: 0.85 * S, trunkLength: 0.65 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.22 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 - 0.02 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.28 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.22 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 + 0.02 * S);
    const rearEntryPlate = makeMesh('rear_entry_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth * 1.04, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matTread);
    rearEntryPlate.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.12 * S);
    const rearDeckFloor = makeMesh('rear_chassis_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.06 * S, 2.68 * S, 0.012 * S, 2, 2.5)), matTread);
    rearDeckFloor.position.set(0, L.beltlineY + 0.02 * S, -1.16 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper, rearEntryPlate, rearDeckFloor);

    const nosePanel = makeMesh('nose_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.20 * S, 0.04 * S, 0.008 * S, 2, 2.5)), matCab);
    nosePanel.position.set(0, L.beltlineY - 0.10 * S, L.length * 0.5 + 0.008 * S);
    chassisPivot.add(nosePanel);
    mountSurfaceDecal('nose_unit_decal', nosePanel, noseBadgeMat, [0.48 * S, 0.17 * S], { face: '+z', surfaceOffset: 0.0045 });

    mountSurfaceDecal('rear_hazard_decal', rearBumper, rearHazardMat, [0.84 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pushPad = makeMesh(`front_push_pad_${tag}`, makeRoundedBox(0.16 * S, 0.18 * S, 0.08 * S, 0.016 * S, 2, 2.4), matTrim);
        pushPad.position.set(sgn * 0.72 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.10 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.09 * S, 0.025 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.016 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.76 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        const sideLocker = makeMesh(`side_locker_${tag}`, makeRecessedPanel(0.08 * S, 0.44 * S, 1.18 * S, 0.03 * S, 0.038 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideLocker.position.set(sgn * (L.width * 0.5 - 0.015 * S), L.groundClearance + 0.34 * S, -0.44 * S);
        chassisPivot.add(pushPad, hlBezel, hlLens, tlBezel, tlLens, sideLocker);
    }

    const controlBox = makeMesh('operator_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.42 * S, 0.02 * S, 2, 2.5)), matSteel);
    controlBox.position.set(L.width * 0.5 + 0.06 * S, L.beltlineY + 0.16 * S, -0.34 * S);
    const controlLever = makeMesh('operator_lever', makeRoundedBox(0.03 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.5), matCaliper);
    controlLever.position.set(L.width * 0.5 + 0.10 * S, L.beltlineY + 0.38 * S, -0.30 * S);
    const hydTank = makeMesh('hydraulic_reservoir_r', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.32 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matSteel);
    hydTank.position.set(-L.width * 0.5 - 0.04 * S, L.groundClearance + 0.38 * S, -0.44 * S);
    chassisPivot.add(controlBox, controlLever, hydTank);

    const coneGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0.08 * S, 0.03 * S], [0.025 * S, 0.34 * S], [0, 0.34 * S]], 10);
    const coneRack = makeMesh('rear_cone_rack', makeRoundedBox(0.26 * S, 0.05 * S, 0.24 * S, 0.01 * S, 1, 2.4), matTrim);
    coneRack.position.set(-0.78 * S, L.beltlineY + 0.05 * S, -2.38 * S);
    const safetyCone = makeMesh('rear_safety_cone', coneGeo, matCaliper);
    safetyCone.position.set(-0.78 * S, L.beltlineY + 0.07 * S, -2.38 * S);
    chassisPivot.add(coneRack, safetyCone);
    coneGeo.dispose();

    const jackZList = [L.length * 0.5 - 0.30 * S, -L.length * 0.5 + 0.30 * S];
    for (const [zi, jz] of jackZList.entries()) {
        for (const sgn of [-1, 1]) {
            const jTag = `${zi === 0 ? 'f' : 'r'}${sgn > 0 ? 'l' : 'r'}`;
            const housing = makeMesh(`stabilizer_housing_${jTag}`, makeRoundedBox(0.14 * S, 0.42 * S, 0.14 * S, 0.016 * S, 2, 2.5), matTrim);
            housing.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.28 * S, jz);
            const rod = makeMesh(`stabilizer_rod_${jTag}`, makeRoundedBox(0.08 * S, 0.26 * S, 0.08 * S, 0.012 * S, 1, 2.5), matChrome);
            rod.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.06 * S - L.jackDeployDrop, jz);
            const pad = makeMesh(`stabilizer_pad_${jTag}`, makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.01 * S, 2, 2.5), matNosing);
            pad.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance - 0.06 * S - L.jackDeployDrop, jz);
            chassisPivot.add(housing, rod, pad);
        }
    }

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.doorRearZ - 0.08 * S, rearTopZ: L.doorRearZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.doorRearZ + 0.36 * S, hudColor: beaconHex
    }, { trim: matTrim });

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0.54 * S, L.roofY + 0.02 * S, L.doorFrontZ - 0.42 * S], {
        role: 'warning_beacon', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));
    const beaconBase = makeMesh('beacon_base', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.014 * S, 2, 2.4), matTrim);
    beaconBase.position.set(0, 0.025 * S, 0);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.11 * S], [0.044 * S, 0.14 * S], [0, 0.145 * S]], 12);
    const beaconDome = makeMesh('beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(0, 0.045 * S, 0);
    beaconPivot.add(beaconBase, beaconDome);
    beaconDomeGeo.dispose();

    const roofAnt = makeStrutBetween('cab_whip_antenna', [-0.62 * S, L.roofY - 0.01 * S, L.doorFrontZ - 0.36 * S], [-0.66 * S, L.roofY + 0.42 * S, L.doorFrontZ - 0.46 * S], [0.012 * S, 0.005 * S], matTrim, { parent: chassisPivot });
    roofAnt.castShadow = false;

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearLug = makeMesh(`stair_hinge_lug_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.30 * S, 0.02 * S, 2, 2.4)), matTrim);
        rearLug.position.set(sgn * (L.stairWidth * 0.5 + 0.06 * S), L.stairPivotY + 0.02 * S, L.stairPivotZ);
        const liftBracket = makeMesh(`lift_trunnion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matTrim);
        liftBracket.position.set(sgn * 0.62 * S, L.beltlineY + 0.06 * S, -0.36 * S);
        chassisPivot.add(rearLug, liftBracket);
    }

    const stairBoomPivot = markNamedPart(mountPivotAtLocal('stair_boom_pivot', chassisPivot, [0, L.stairPivotY, L.stairPivotZ], {
        role: 'stair_boom', axes: ['x'], limitsDeg: { x: [-10, 8] }
    }));
    const stairOffset = makeOffsetGroup(stairBoomPivot, 'stair_boom_offset', { rot: [-L.stairPitchRad, 0, 0] });

    const spineBeam = makeMesh('stair_center_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, L.stairRunLen + 0.12 * S, 0.02 * S, 2, 2.5)), matTrim);
    spineBeam.position.set(0, -0.08 * S, L.stairRunLen * 0.5);
    stairOffset.add(spineBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = makeMesh(`stair_stringer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.34 * S, L.stairRunLen + 0.16 * S, 0.016 * S, 2, 2.5)), matStairSide);
        stringer.position.set(sgn * (L.stairWidth * 0.5 + 0.04 * S), 0.06 * S, L.stairRunLen * 0.5);
        const sideFascia = makeMesh(`stair_fascia_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.44 * S, L.stairRunLen * 0.88, 0.012 * S, 2, 2.5)), matBody);
        sideFascia.position.set(sgn * (L.stairWidth * 0.5 + 0.075 * S), 0.42 * S, L.stairRunLen * 0.5);
        stairOffset.add(stringer, sideFascia);

        mountSurfaceDecal(`stair_livery_${tag}`, sideFascia, sideLiveryMat, [L.stairRunLen * 0.62, 0.34 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 });

        makeStrutBetween(`stair_handrail_top_${tag}`, [sgn * (L.stairWidth * 0.5 + 0.05 * S), L.railH, 0.06 * S], [sgn * (L.stairWidth * 0.5 + 0.05 * S), L.railH, L.stairRunLen - 0.04 * S], 0.028 * S, matSteel, { parent: stairOffset });
        makeStrutBetween(`stair_handrail_mid_${tag}`, [sgn * (L.stairWidth * 0.5 + 0.05 * S), L.railH * 0.68, 0.06 * S], [sgn * (L.stairWidth * 0.5 + 0.05 * S), L.railH * 0.68, L.stairRunLen - 0.04 * S], 0.018 * S, matSteel, { parent: stairOffset });

        for (let bi = 0; bi <= 5; bi++) {
            const bz = 0.08 * S + (bi / 5) * (L.stairRunLen - 0.16 * S);
            makeStrutBetween(`stair_post_${tag}_${bi}`, [sgn * (L.stairWidth * 0.5 + 0.05 * S), 0.18 * S, bz], [sgn * (L.stairWidth * 0.5 + 0.05 * S), L.railH + 0.01 * S, bz], 0.020 * S, matSteel, { parent: stairOffset });
        }

        const ledStrip = makeMesh(`stair_led_strip_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, L.stairRunLen * 0.90, 0.006 * S, 1, 2.4), matStepLed, false);
        ledStrip.position.set(sgn * (L.stairWidth * 0.5 - 0.018 * S), 0.19 * S, L.stairRunLen * 0.5);
        stairOffset.add(ledStrip);
    }

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth - 0.02 * S, 0.052 * S, 0.28 * S, 0.008 * S, 1, 2.5));
    const nosingGeo = makeRoundedBox(L.stairWidth - 0.03 * S, 0.022 * S, 0.045 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < stepCount; i++) {
        const t = (i + 0.5) / stepCount;
        const zStep = t * (L.stairRunLen - 0.12 * S) + 0.06 * S;
        const stepMesh = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        stepMesh.position.set(0, 0.08 * S, zStep);
        stepMesh.rotation.x = L.stairPitchRad;
        const noseMesh = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matNosing);
        noseMesh.position.set(0, 0.08 * S + 0.018 * S * Math.cos(L.stairPitchRad) - 0.125 * S * Math.sin(L.stairPitchRad), zStep - 0.125 * S * Math.cos(L.stairPitchRad) - 0.018 * S * Math.sin(L.stairPitchRad));
        noseMesh.rotation.x = L.stairPitchRad;
        stairOffset.add(stepMesh, noseMesh);
    }
    treadGeo.dispose();
    nosingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `stair_lift_piston_${tag}`,
            chassisPivot, [sgn * 0.62 * S, L.beltlineY + 0.06 * S, -0.36 * S],
            stairOffset, [sgn * 0.62 * S, -0.10 * S, 2.35 * S],
            [0.058 * S, 0.036 * S],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.03 * S, maxStrokeRatio: 2.1 }
        );
    }

    const platformPivot = markNamedPart(mountPivotAtLocal('platform_pivot', stairOffset, [0, 0.08 * S, L.stairRunLen], {
        role: 'boarding_platform', axes: ['x'], limitsDeg: { x: [-12, 12] }
    }));
    const platformOffset = makeOffsetGroup(platformPivot, 'platform_offset', { rot: [L.stairPitchRad, 0, 0] });

    const platformDeck = markNamedPart(makeMesh('boarding_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth, 0.14 * S, L.platformLen, 0.02 * S, 2, 2.5)), matTread));
    platformDeck.position.set(0, -0.02 * S, L.platformLen * 0.5 - 0.04 * S);
    const platformSkirt = makeMesh('boarding_platform_skirt', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth + 0.04 * S, 0.12 * S, L.platformLen + 0.02 * S, 0.016 * S, 2, 2.5)), matBody);
    platformSkirt.position.set(0, -0.12 * S, L.platformLen * 0.5 - 0.04 * S);
    platformOffset.add(platformDeck, platformSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.platformWidth * 0.5 - 0.04 * S);
        makeStrutBetween(`plat_rail_top_${tag}`, [px, L.railH, 0.02 * S], [px, L.railH, L.platformLen - 0.08 * S], 0.028 * S, matSteel, { parent: platformOffset });
        makeStrutBetween(`plat_rail_mid_${tag}`, [px, L.railH * 0.54, 0.02 * S], [px, L.railH * 0.54, L.platformLen - 0.08 * S], 0.018 * S, matSteel, { parent: platformOffset });
        for (const pz of [0.04 * S, L.platformLen * 0.5, L.platformLen - 0.10 * S]) {
            makeStrutBetween(`plat_post_${tag}_${Math.round(pz * 10)}`, [px, 0.02 * S, pz], [px, L.railH + 0.01 * S, pz], 0.022 * S, matSteel, { parent: platformOffset });
        }
        const sideKick = makeMesh(`plat_kickplate_${tag}`, makeRoundedBox(0.045 * S, 0.24 * S, L.platformLen - 0.10 * S, 0.01 * S, 1, 2.5), matStairSide);
        sideKick.position.set(px, 0.16 * S, L.platformLen * 0.5 - 0.04 * S);
        platformOffset.add(sideKick);
    }

    const dockBridgePivot = markNamedPart(mountPivotAtLocal('dock_bridge_pivot', platformOffset, [0, 0.02 * S, L.platformLen - 0.04 * S], {
        role: 'dock_bridge_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, L.dockSlideMax] }, defaultOpenRatio: openAmount
    }));
    const dockBridgeOffset = makeOffsetGroup(dockBridgePivot, 'dock_bridge_offset', { pos: [0, 0, openAmount * L.dockSlideMax] });
    const dockFloor = makeMesh('dock_bridge_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth * 0.92, 0.07 * S, 0.44 * S, 0.014 * S, 2, 2.5)), matTread);
    dockFloor.position.set(0, 0.01 * S, 0.04 * S);
    const dockRubberFront = makeMesh('dock_aircraft_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth * 0.96, 0.16 * S, 0.11 * S, 0.036 * S, 2, 2.2)), matTrim);
    dockRubberFront.position.set(0, 0.05 * S, 0.27 * S);
    dockBridgeOffset.add(dockFloor, dockRubberFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumperVert = makeMesh(`dock_bumper_vert_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.92 * S, 0.12 * S, 0.032 * S, 2, 2.2)), matTrim);
        bumperVert.position.set(sgn * (L.platformWidth * 0.46), 0.52 * S, 0.26 * S);
        const accordion = makeMesh(`dock_guard_panel_${tag}`, makeRoundedBox(0.04 * S, 0.78 * S, 0.36 * S, 0.01 * S, 1, 2.4), matNosing);
        accordion.position.set(sgn * (L.platformWidth * 0.46), 0.48 * S, 0.06 * S);
        dockBridgeOffset.add(bumperVert, accordion);
    }

    if (hasWeatherCanopy) {
        const canopyH = 1.98 * S;
        const stairRoof = makeMesh('stair_canopy_roof', makeRoundedBox(L.stairWidth + 0.24 * S, 0.05 * S, L.stairRunLen + 0.10 * S, 0.018 * S, 2, 2.4), matCanopyGlass, false);
        stairRoof.position.set(0, canopyH, L.stairRunLen * 0.5);
        stairOffset.add(stairRoof);

        for (let ci = 0; ci <= 4; ci++) {
            const cz = 0.14 * S + (ci / 4) * (L.stairRunLen - 0.28 * S);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                makeStrutBetween(`canopy_post_${tag}_${ci}`, [sgn * (L.stairWidth * 0.5 + 0.05 * S), L.railH - 0.02 * S, cz], [sgn * (L.stairWidth * 0.5 + 0.05 * S), canopyH, cz], 0.022 * S, matSteel, { parent: stairOffset });
            }
            const archBow = makeMesh(`canopy_bow_${ci}`, makeRoundedBox(L.stairWidth + 0.22 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.4), matSteel);
            archBow.position.set(0, canopyH - 0.025 * S, cz);
            stairOffset.add(archBow);
        }

        const platRoof = makeMesh('platform_canopy_roof', makeRoundedBox(L.platformWidth + 0.16 * S, 0.06 * S, L.platformLen + 0.10 * S, 0.02 * S, 2, 2.4), matCanopyGlass, false);
        platRoof.position.set(0, canopyH + 0.04 * S, L.platformLen * 0.5 - 0.02 * S);
        const platHeader = makeMesh('platform_canopy_header', bakeConvexEdgeHighlight(makeRoundedBox(L.platformWidth + 0.18 * S, 0.11 * S, 0.07 * S, 0.014 * S, 2, 2.4)), matBody);
        platHeader.position.set(0, canopyH + 0.02 * S, L.platformLen + 0.01 * S);
        platformOffset.add(platRoof, platHeader);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.platformWidth * 0.5 - 0.04 * S);
            for (const pz of [0.06 * S, L.platformLen - 0.10 * S]) {
                makeStrutBetween(`plat_canopy_post_${tag}_${Math.round(pz * 10)}`, [px, L.railH - 0.02 * S, pz], [px, canopyH + 0.04 * S, pz], 0.024 * S, matSteel, { parent: platformOffset });
            }
            makeStrutBetween(`plat_canopy_beam_${tag}`, [px, canopyH + 0.01 * S, 0.04 * S], [px, canopyH + 0.01 * S, L.platformLen - 0.04 * S], 0.024 * S, matSteel, { parent: platformOffset });
        }
    }

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, L.doorRearZ + 0.36 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('boarding_deck', platformOffset, [0, 0.06 * S, L.platformLen * 0.5], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_stair_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(stairOffset, { name: 'col_stair_boom', type: 'box', parentNode: stairOffset, layer: 'vehicle' });
    addAutoCollider(platformOffset, { name: 'col_boarding_platform', type: 'box', parentNode: platformOffset, layer: 'vehicle' });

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