// Asset: urban_sports_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Wide-Body GT
// Single-Root Kinematic Tree: anim_root -> chassis_pivot -> (steer_fl/fr -> wheel_fl/fr, wheel_rl/rr, door_l/r)

export const meta = {
    id: 'urban_sports_car',
    name: 'Urban Sports Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'sports_car', 'urban', 'gt_coupe', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'apex_crimson',
            options: ['apex_crimson', 'tokyo_midnight', 'cyber_pearl', 'circuit_lime']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.36, step: 0.15 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apex Crimson GT',
            values: { colorway: 'apex_crimson', accentColor: '', chassisLength: 4.08, hasRearWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Street Coupe',
            values: { colorway: 'cyber_pearl', accentColor: '', chassisLength: 3.76, hasRearWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Touring Open',
            values: { colorway: 'circuit_lime', accentColor: '', chassisLength: 4.36, hasRearWing: true, openAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Tokyo Midnight Night',
            values: { colorway: 'tokyo_midnight', accentColor: '#00E5FF', chassisLength: 4.20, hasRearWing: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Street Roadster',
            values: { colorway: 'cyber_pearl', accentColor: '#FF9E2C', chassisLength: 3.92, hasRearWing: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['urban_street_superbike', 'city_asphalt_road_straight', 'street_ev_charger_kiosk', 'urban_gt_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLoftSurface,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'tokyo_midnight', 'cyber_pearl', 'circuit_lime'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.36, 4.08);
    const hasRearWing = options.hasRearWing !== undefined ? Boolean(options.hasRearWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_crimson: { body: '#C93B4B', trim: '#22262E', rim: '#D4A24C', caliper: '#FFBE0B', light: '#00E5FF', stripe: '#FFF6E5' },
        tokyo_midnight: { body: '#24304A', trim: '#191D24', rim: '#B8C4D0', caliper: '#FF3B6B', light: '#00E5FF', stripe: '#00E5FF' },
        cyber_pearl: { body: '#EEF5FB', trim: '#252A34', rim: '#3A414A', caliper: '#C93B4B', light: '#FF9E2C', stripe: '#C93B4B' },
        circuit_lime: { body: '#4FA83D', trim: '#1E232B', rim: '#2A2F38', caliper: '#FF9E2C', light: '#00E5FF', stripe: '#1E232B' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const rough = roleProfile.roughnessLadder || { armorOrPaint: 0.18, innerFrame: 0.76, chromePiston: 0.16, rubberTire: 0.88, glassCanopy: 0.08 };

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.18 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.28 * S,
        hoodLength: 1.18 * S,
        trunkLength: 0.82 * S
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', {
        color: pal.body,
        roughness: rough.armorOrPaint,
        metalness: 0.18,
        hdrClearcoat: 0.88,
        hdrClearcoatRoughness: 0.08,
        weathering: roleProfile.weatheringPreset
    });
    const matCarbon = makeMat('mat_car_carbon', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.10,
        microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', {
        color: '#252A34',
        roughness: rough.innerFrame,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: rough.rubberTire,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', {
        color: '#6E7682',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.26,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', {
        color: '#D6DFE8',
        roughness: rough.chromePiston,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matTow = makeMat('mat_car_tow_accent', 'metal_hardware', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.42,
        hdrMetalness: 0.72
    });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: rough.glassCanopy,
        metalness: 0.16,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLight = makeMat('mat_car_light', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.50,
        nightUseAccent: false
    });

    const matHoodBadge = makeCanvasDecal('mat_decal_hood_gt', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.32);
        ctx.lineTo(w * 0.76, h * 0.88);
        ctx.lineTo(w * 0.5, h * 0.95);
        ctx.lineTo(w * 0.24, h * 0.88);
        ctx.lineTo(w * 0.12, h * 0.32);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 150px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT', w * 0.5, h * 0.54, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.25 });

    const matDoorLivery = makeCanvasDecal('mat_decal_door_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.62, w, h * 0.14);
        ctx.fillStyle = pal.caliper;
        ctx.fillRect(0, h * 0.78, w * 0.78, h * 0.07);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.10, w * 0.42, h * 0.46, 22);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('08', w * 0.29, h * 0.34, w * 0.34);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.12 });

    const matPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F9';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E3A8A';
        ctx.fillRect(0, 0, w * 0.14, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 12;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#161A22';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT-860', w * 0.56, h * 0.54, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_carbon) matByName.mat_car_carbon.color.set(p.trim);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_caliper) matByName.mat_car_caliper.color.set(p.caliper);
        if (matByName.mat_car_tow_accent) matByName.mat_car_tow_accent.color.set(p.caliper);
        if (matByName.mat_car_light) {
            matByName.mat_car_light.color.set(lx);
            setDayEmissive(matByName.mat_car_light, lx, 0.32);
            setNightEmissive(matByName.mat_car_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.05 * S,
        hoodLength: L.hoodLength,
        trunkLength: L.trunkLength,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.050 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.050 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.055 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.015 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.22 * S, 0.09 * S, 0.024 * S, 0.048 * S, 0.008 * S), matCarbon);
    grille.position.set(0, L.groundClearance + 0.21 * S, L.length * 0.5 - 0.012 * S);
    const hoodVent = makeMesh('hood_heat_vent', makeRecessedPanel(0.56 * S, 0.05 * S, 0.34 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matCarbon);
    hoodVent.position.set(0, L.beltlineY - 0.048 * S, L.length * 0.28);
    hoodVent.rotation.x = 0.08;
    chassisPivot.add(splitter, grille, hoodVent);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`splitter_rod_${tag}`, [sgn * 0.34 * S, L.groundClearance + 0.03 * S, L.length * 0.5 + 0.06 * S], [sgn * 0.32 * S, L.groundClearance + 0.18 * S, L.length * 0.5 - 0.01 * S], 0.009 * S, matChrome, { parent: chassisPivot });
        const intake = makeMesh(`front_brake_intake_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.02 * S, 0.04 * S, 0.007 * S), matCarbon);
        intake.position.set(sgn * 0.72 * S, L.groundClearance + 0.19 * S, L.length * 0.5 - 0.022 * S);
        const sideSkirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 1.56 * S, 0.014 * S, 2, 2.5)), matCarbon);
        sideSkirt.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.groundClearance + 0.03 * S, 0.02 * S);
        const sideScoop = makeMesh(`rear_quarter_scoop_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.44 * S, 0.022 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.022 * S), L.beltlineY - 0.24 * S, -0.58 * S);
        chassisPivot.add(intake, sideSkirt, sideScoop);
    }

    const towGeo = new THREE.TorusGeometry(0.045 * S, 0.014 * S, 6, 12);
    towGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('front_tow_hook_r', towGeo, matTow);
    towHook.position.set(-0.56 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.055 * S);
    towGeo.dispose();
    const towStem = makeMesh('front_tow_stem_r', makeRoundedBox(0.03 * S, 0.024 * S, 0.08 * S, 0.006 * S, 1, 2.4), matTrim);
    towStem.position.set(-0.56 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.005 * S);
    chassisPivot.add(towHook, towStem);

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0.058 * S, 0.026 * S], [0, 0.026 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('fuel_filler_cap_l', fuelCapGeo, matChrome);
    fuelCap.position.set(L.width * 0.5 - 0.008 * S, L.beltlineY - 0.12 * S, -0.96 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const gh = buildVehicleGreenhouse('car_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.18 * S,
        rearBotZ: -1.16 * S,
        rearTopZ: -0.78 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matCarbon, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, matDoorLivery, [0.58 * S, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.02 * S],
            conformToSurface: 'auto',
            parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lightHex
    }, { trim: matTrim, interior: matCarbon });

    const sharkFinGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.06 * S, 0.095 * S], [0, 0.075 * S]], 0.028 * S, 0.006 * S, { axis: 'x' });
    const sharkFin = makeMesh('roof_shark_antenna', sharkFinGeo, matCarbon);
    sharkFin.position.set(0, L.roofY - 0.006 * S, -0.76 * S);
    chassisPivot.add(sharkFin);
    sharkFinGeo.dispose();

    if (hasRearWing) {
        const roofScoop = makeMesh('roof_air_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.085 * S, 0.44 * S, 0.02 * S, 2, 2.4, 0.84)), matCarbon);
        roofScoop.position.set(0, L.roofY + 0.032 * S, -0.18 * S);
        const scoopInlet = makeMesh('roof_scoop_inlet', makeRecessedPanel(0.24 * S, 0.055 * S, 0.05 * S, 0.012 * S, 0.025 * S, 0.004 * S), matTrim);
        scoopInlet.position.set(0, L.roofY + 0.032 * S, 0.03 * S);
        chassisPivot.add(roofScoop, scoopInlet);

        const wingY = L.beltlineY + 0.32 * S;
        const wingZ = -L.length * 0.5 + 0.14 * S;
        const wingHalfW = L.width * 0.48;
        const wingGeo = makeLoftSurface(
            [[wingHalfW, wingY, wingZ], [0, wingY + 0.018 * S, wingZ - 0.015 * S], [-wingHalfW, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.038 * S, chord: 0.25 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.044 * S, chord: 0.28 * S },
                { t: 1, profile: 'airfoil', thickness: 0.038 * S, chord: 0.25 * S }
            ],
            { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        chassisPivot.add(markNamedPart(makeMesh('rear_gt_wing_blade', wingGeo, matCarbon)));
        wingGeo.dispose();

        const pylonGeo = makeBeveledExtrude([[0, 0], [0.16 * S, 0], [0.09 * S, 0.38 * S], [-0.04 * S, 0.38 * S]], 0.034 * S, 0.006 * S, { axis: 'x' });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`rear_wing_pylon_${tag}`, pylonGeo, matCarbon);
            pylon.position.set(sgn * 0.42 * S, L.beltlineY - 0.08 * S, wingZ - 0.06 * S);
            const endplate = makeMesh(`rear_wing_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.32 * S, 0.006 * S, 1, 2.5)), matBody);
            endplate.position.set(sgn * (wingHalfW + 0.01 * S), wingY + 0.01 * S, wingZ - 0.02 * S);
            const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.11 * S, 0.022 * S, 0.22 * S, 0.006 * S, 1, 2.4), matCarbon);
            canard.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.22 * S, L.length * 0.5 - 0.18 * S);
            canard.rotation.z = sgn * 0.18;
            canard.rotation.x = 0.22;
            chassisPivot.add(pylon, endplate, canard);
        }
        pylonGeo.dispose();
    } else {
        const ducktail = makeMesh('rear_ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.085 * S, 0.18 * S, 0.016 * S, 2, 2.5, 0.88)), matCarbon);
        ducktail.position.set(0, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.12 * S);
        ducktail.rotation.x = -0.22;
        chassisPivot.add(ducktail);
    }

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.15 * S, 0.20 * S, 0.016 * S, 2, 2.5)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.065 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);

    for (const xFrac of [-0.30, -0.10, 0.10, 0.30]) {
        const strake = makeMesh(`diffuser_strake_${xFrac > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xFrac) * 100)}`, makeRoundedBox(0.028 * S, 0.13 * S, 0.22 * S, 0.006 * S, 1, 2.4), matTrim);
        strake.position.set(xFrac * L.width, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.01 * S);
        chassisPivot.add(strake);
    }

    const plateRecess = makeMesh('rear_plate_recess', makeRecessedPanel(0.46 * S, 0.17 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
    plateRecess.position.set(0, L.groundClearance + 0.29 * S, -L.length * 0.5 + 0.018 * S);
    chassisPivot.add(plateRecess);
    mountSurfaceDecal('rear_license_plate', plateRecess, matPlate, [0.39 * S, 0.12 * S], {
        face: '-z',
        insideRecess: true,
        recessDepth: 0.026 * S,
        surfaceOffset: 0.0045,
        parent: chassisPivot
    });

    const tailBar = makeMesh('rear_lightbar_strip', makeRoundedBox(L.width * 0.84, 0.042 * S, 0.028 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tailBar.position.set(0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.014 * S);
    chassisPivot.add(tailBar);

    const exhaustGeo = makeLatheProfile([
        [0, 0.02 * S],
        [0.028 * S, 0.02 * S],
        [0.028 * S, 0.15 * S],
        [0.042 * S, 0.16 * S],
        [0.042 * S, 0],
        [0, 0]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, dx] of [[-0.052, 1], [0.052, 2]]) {
            const pipe = makeMesh(`exhaust_tip_${tag}_${idx}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * 0.54 * S + dx * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.065 * S);
            chassisPivot.add(pipe);
        }

        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.007 * S), matCarbon);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.016 * S);
        const hlLens = makeMesh(`headlight_drl_${tag}`, makeRoundedBox(0.31 * S, 0.058 * S, 0.026 * S, 0.009 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY + 0.012 * S, L.length * 0.5 + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S, { upAxis: '-z' }), matCarbon);
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel);
    }
    exhaustGeo.dispose();

    mountSurfaceDecal('hood_gt_badge', chassisMesh, matHoodBadge, [0.22 * S, 0.22 * S], {
        face: '+y',
        surfaceOffset: 0.005,
        offsetUV: [0, -L.length * 0.42],
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer',
                    axes: ['y'],
                    limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll',
                axes: ['x'],
                limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S,
                wheelR: L.rWheel,
                tireW: L.tireW,
                side,
                spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_1', chassisPivot, [0.54 * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', chassisPivot, [-0.54 * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.14 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_sports_car_body',
        type: 'box',
        parentNode: chassisPivot,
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