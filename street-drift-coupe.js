// Asset: street_drift_coupe | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Features: Widebody arch-cutout chassis, openable doors, LHD drift cockpit, exposed intercooler, optional GT carbon wing.

export const meta = {
    id: 'street_drift_coupe',
    name: 'Street Drift Coupe',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'drift_aero'],
    sceneTags: ['vehicle', 'drift_car', 'jdm', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_crimson', options: ['midnight_crimson', 'touge_panda', 'neon_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.76, max: 4.32, step: 0.14 },
        hasGtWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Crimson GT',
            values: { colorway: 'midnight_crimson', accentColor: '', chassisLength: 4.04, hasGtWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Touge Street',
            values: { colorway: 'touge_panda', accentColor: '', chassisLength: 3.76, hasGtWing: false, openAmount: 0.0, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Pro Drift Showcase Open',
            values: { colorway: 'midnight_crimson', accentColor: '#FF9E2C', chassisLength: 4.32, hasGtWing: true, openAmount: 0.75, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Neon Night Runner',
            values: { colorway: 'neon_cyber', accentColor: '#00E5FF', chassisLength: 4.04, hasGtWing: true, openAmount: 0.0, nightMode: true, scale: 1.04 }
        },
        alt_silhouette: {
            label: 'Clean Street Coupe Open',
            values: { colorway: 'touge_panda', accentColor: '#FF3B6B', chassisLength: 3.90, hasGtWing: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['racing_pit_garage', 'drift_tire_barrier', 'racing_pit_driver', 'racing_start_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_crimson', 'touge_panda', 'neon_cyber'], 'midnight_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.32, 4.04);
    const hasGtWing = options.hasGtWing !== undefined ? Boolean(options.hasGtWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasGtWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_crimson: { body: '#C93B4B', trim: '#1E222A', carbon: '#252A33', rim: '#D4A24C', caliper: '#FF3B30', accent: '#FF9E2C', light: '#FFF6E5', stripe: '#FFF6E5' },
        touge_panda: { body: '#EEF5FB', trim: '#1B1F26', carbon: '#232830', rim: '#3A414A', caliper: '#C93B4B', accent: '#C93B4B', light: '#FFF6E5', stripe: '#1B1F26' },
        neon_cyber: { body: '#283044', trim: '#171B22', carbon: '#1F2530', rim: '#B8C4D0', caliper: '#00E5FF', accent: '#00E5FF', light: '#00E5FF', stripe: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.98 * S,
        halfW: 0.99 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.38 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.34 * S,
        rearBotZ: -chassisLength * 0.305 * S,
        rearTopZ: -chassisLength * 0.21 * S,
        hoodSlopeDrop: 0.13 * S,
        trunkSlopeDrop: 0.06 * S,
        decalRes: roleProfile.decalRes || 512,
        hasGtWing
    });

    const matBody = makeMat('mat_drift_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.16,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08, weathering: 'subtle'
    });
    const matCarbon = makeMat('mat_drift_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.42, metalness: 0.14,
        microKind: 'carbon_weave', hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_drift_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_drift_interior', 'cloth_accent', {
        color: '#232730', roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matAccent = makeMat('mat_drift_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.32, metalness: 0.44, hdrMetalness: 0.76
    });
    const matTire = makeMat('mat_drift_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_drift_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_drift_rotor', 'metal_hardware', {
        color: '#727A86', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_drift_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_drift_chrome', 'metal_hardware', {
        color: '#CDD6E0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTitanium = makeMat('mat_drift_titanium', 'metal_hardware', {
        color: '#8EA6C8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_drift_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_drift_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_drift_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalDoorMat = makeCanvasDecal('mat_decal_door_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.roundRect(w * 0.06, h * 0.14, w * 0.88, h * 0.72, 22);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1B1F26';
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX DRIFT', w * 0.5, h * 0.24, w * 0.78);
        ctx.fillStyle = '#1B1F26';
        ctx.font = '900 180px sans-serif';
        ctx.fillText('86', w * 0.5, h * 0.59, w * 0.76);
    }, { width: L.decalRes, height: L.decalRes, roughness: 0.36, metalness: 0.04 });

    const decalHoodMat = makeCanvasDecal('mat_decal_hood_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.22, h * 0.04, w * 0.16, h * 0.92);
        ctx.fillRect(w * 0.62, h * 0.04, w * 0.16, h * 0.92);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.42, h * 0.04, w * 0.06, h * 0.92);
        ctx.fillRect(w * 0.52, h * 0.04, w * 0.06, h * 0.92);
    }, { width: L.decalRes, height: L.decalRes, roughness: 0.34, metalness: 0.05 });

    const decalPlateMat = makeCanvasDecal('mat_decal_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#252A34';
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2E6F40';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOUGE 300', w * 0.5, h * 0.28, w * 0.84);
        ctx.fillStyle = '#1B1F26';
        ctx.font = '900 96px sans-serif';
        ctx.fillText('DRFT-86', w * 0.5, h * 0.68, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_crimson;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_drift_body) matByName.mat_drift_body.color.set(p.body);
        if (matByName.mat_drift_carbon) matByName.mat_drift_carbon.color.set(p.carbon);
        if (matByName.mat_drift_rim) matByName.mat_drift_rim.color.set(p.rim);
        if (matByName.mat_drift_caliper) matByName.mat_drift_caliper.color.set(p.caliper);
        if (matByName.mat_drift_accent) matByName.mat_drift_accent.color.set(ax);
        if (matByName.mat_drift_headlight) {
            matByName.mat_drift_headlight.color.set(lx);
            setDayEmissive(matByName.mat_drift_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_drift_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop,
        trunkSlopeDrop: L.trunkSlopeDrop,
        hoodLength: L.length * 0.34,
        trunkLength: L.length * 0.24,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('drift_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Front Splitter, Exposed Turbo Intercooler & Bumper Ducts
    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.5)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.018 * S, L.halfL - 0.03 * S);
    const intakeBay = makeMesh('front_intake_bay', makeRecessedPanel(L.width * 0.56, 0.24 * S, 0.10 * S, 0.022 * S, 0.065 * S, 0.008 * S), matTrim);
    intakeBay.position.set(0, L.groundClearance + 0.19 * S, L.halfL - 0.015 * S);
    const intercoolerCore = makeMesh('intercooler_core', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.44, 0.18 * S, 0.06 * S, 0.008 * S, 1, 2.4)), matChrome);
    intercoolerCore.position.set(0, L.groundClearance + 0.19 * S, L.halfL - 0.022 * S);
    chassisPivot.add(splitter, intakeBay, intercoolerCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tank = makeMesh(`intercooler_tank_${tag}`, makeRoundedBox(0.065 * S, 0.18 * S, 0.072 * S, 0.014 * S, 2, 2.3), matChrome);
        tank.position.set(sgn * (L.width * 0.24), L.groundClearance + 0.19 * S, L.halfL - 0.024 * S);
        const sideDuct = makeMesh(`front_brake_duct_${tag}`, makeRecessedPanel(0.24 * S, 0.15 * S, 0.07 * S, 0.018 * S, 0.036 * S, 0.006 * S), matCarbon);
        sideDuct.position.set(sgn * (L.halfW - 0.24 * S), L.groundClearance + 0.18 * S, L.halfL - 0.025 * S);
        chassisPivot.add(tank, sideDuct);

        makeStrutBetween(
            `splitter_rod_${tag}`,
            [sgn * 0.36 * S, L.groundClearance + 0.03 * S, L.halfL + 0.08 * S],
            [sgn * 0.34 * S, L.groundClearance + 0.28 * S, L.halfL - 0.02 * S],
            0.008 * S, matChrome, { parent: chassisPivot, embed: 0.012 * S }
        );
    }

    // Asymmetric Front Tow Hook (Passenger Side -X)
    const towRingGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 14);
    towRingGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('front_tow_hook', towRingGeo, matAccent);
    towHook.position.set(-0.66 * S, L.groundClearance + 0.12 * S, L.halfL + 0.045 * S);
    chassisPivot.add(towHook);
    towRingGeo.dispose();

    // Hood Heat-Extractor Vent + Racing Livery Stripes
    const hoodVent = makeMesh('hood_heat_vent', makeRecessedPanel(0.54 * S, 0.055 * S, 0.42 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matCarbon);
    hoodVent.position.set(0, L.beltlineY - 0.048 * S, L.frontAxleZ - 0.02 * S);
    hoodVent.rotation.x = 0.085;
    chassisPivot.add(hoodVent);
    mountSurfaceDecal('decal_hood_livery', chassisMesh, decalHoodMat, [0.92 * S, 0.96 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -(L.frontAxleZ * 0.98)], conformToSurface: 'auto', parent: chassisPivot
    });

    // Greenhouse, Openable Doors, Side Mirrors & LHD Drift Interior
    const gh = buildVehicleGreenhouse('drift_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.16 * S,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matCarbon, interior: matInterior, glass: matGlass, accent: matAccent });
        buildVehicleSideMirror(side, door, { body: matCarbon, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, decalDoorMat, [0.46 * S, 0.40 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: accentHex
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matChrome });

    // Drift Roll Cage Main Hoop & Hydraulic Handbrake Lever
    const cagePts = [
        [-0.58 * S, L.groundClearance + 0.18 * S, L.doorRearZ - 0.08 * S],
        [-0.54 * S, L.roofY - 0.14 * S, L.doorRearZ - 0.14 * S],
        [0, L.roofY - 0.11 * S, L.doorRearZ - 0.14 * S],
        [0.54 * S, L.roofY - 0.14 * S, L.doorRearZ - 0.14 * S],
        [0.58 * S, L.groundClearance + 0.18 * S, L.doorRearZ - 0.08 * S]
    ];
    const rollCage = makeMesh('drift_roll_cage', makeTaperedTube(cagePts, 0.024 * S, 18, 8), matAccent);
    const handbrakeBase = makeMesh('drift_handbrake_base', makeRoundedBox(0.06 * S, 0.08 * S, 0.14 * S, 0.01 * S, 1, 2.4), matTrim);
    handbrakeBase.position.set(0.08 * S, L.groundClearance + 0.34 * S, 0.14 * S);
    const handbrakeLever = makeMesh('drift_handbrake_lever', makeTaperedTube([[0, 0, 0], [0, 0.24 * S, -0.05 * S]], [0.012 * S, 0.016 * S], 6, 8), matAccent);
    handbrakeLever.position.set(0.08 * S, L.groundClearance + 0.36 * S, 0.14 * S);
    chassisPivot.add(rollCage, handbrakeBase, handbrakeLever);

    // Side Skirts, Fender Vents & Asymmetric Left Fuel Filler Cap
    const skirtLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, skirtLen, 0.014 * S, 2, 2.5)), matCarbon);
        skirt.position.set(sgn * (L.halfW + 0.018 * S), L.groundClearance + 0.04 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        const sideVent = makeMesh(`fender_side_vent_${tag}`, makeRecessedPanel(0.045 * S, 0.22 * S, 0.16 * S, 0.018 * S, 0.025 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideVent.position.set(sgn * (L.halfW - 0.008 * S), L.beltlineY - 0.28 * S, L.doorFrontZ + 0.15 * S);
        chassisPivot.add(skirt, sideVent);
    }

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.062 * S, 0.016 * S], [0.052 * S, 0.022 * S], [0, 0.022 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('fuel_filler_cap_l', fuelCapGeo, matChrome);
    fuelCap.position.set(L.halfW - 0.005 * S, L.beltlineY - 0.12 * S, L.rearAxleZ + 0.06 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    // Headlights & Full-Width JDM Taillight Bar
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.13 * S, 0.08 * S, 0.02 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.halfL - 0.018 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.31 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.halfL + 0.01 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.14 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.14 * S, -L.halfL + 0.016 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.34 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.14 * S, -L.halfL - 0.012 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }
    const tailCenterBar = makeMesh('taillight_center_bar', makeRoundedBox(0.84 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    tailCenterBar.position.set(0, L.beltlineY - 0.14 * S, -L.halfL - 0.01 * S);
    chassisPivot.add(tailCenterBar);

    const rearPlateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.36 * S, 0.18 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBacking.position.set(0, L.groundClearance + 0.34 * S, -L.halfL - 0.004 * S);
    chassisPivot.add(rearPlateBacking);
    mountSurfaceDecal('decal_rear_plate', rearPlateBacking, decalPlateMat, [0.33 * S, 0.155 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    // Rear Carbon Diffuser, Strakes & Angled JDM Titanium Shotgun Exhaust (-X)
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(diffuser);
    for (const fx of [-0.48, -0.18, 0.18, 0.48]) {
        const fin = makeMesh(`diffuser_fin_${fx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(fx) * 100)}`, makeRoundedBox(0.022 * S, 0.15 * S, 0.24 * S, 0.005 * S, 1, 2.4), matTrim);
        fin.position.set(fx * S, L.groundClearance + 0.068 * S, -L.halfL + 0.01 * S);
        chassisPivot.add(fin);
    }

    const rExhaust = 0.064 * S;
    const exhaustGeo = makeLatheProfile([[rExhaust * 0.84, 0], [rExhaust, 0.018 * S], [rExhaust, 0.26 * S], [rExhaust * 0.78, 0.26 * S]], 14);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustTip = makeMesh('exhaust_shotgun_r', exhaustGeo, matTitanium);
    exhaustTip.position.set(-0.56 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.05 * S);
    exhaustTip.rotation.set(0.14, -0.22, 0);
    chassisPivot.add(exhaustTip);
    exhaustGeo.dispose();

    // Optional GT Carbon Drift Wing, Front Canards & Roof Shark Fin (Structure Knob)
    let wingBladeMesh = null;
    if (L.hasGtWing) {
        const wingHalfW = L.halfW * 0.96;
        const wingY = L.roofY - 0.06 * S;
        const wingZ = -L.halfL + 0.16 * S;
        const wingGeo = makeLoftSurface(
            [[-wingHalfW, wingY, wingZ], [0, wingY - 0.02 * S, wingZ + 0.03 * S], [wingHalfW, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.048 * S, chord: 0.33 * S },
                { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        wingBladeMesh = markNamedPart(makeMesh('gt_wing_blade', wingGeo, matCarbon));
        chassisPivot.add(wingBladeMesh);
        wingGeo.dispose();

        const pylonPts = [[0, 0], [0.18 * S, 0], [0.10 * S, 0.44 * S], [-0.06 * S, 0.62 * S], [-0.14 * S, 0.62 * S], [-0.04 * S, 0.36 * S]];
        const pylonGeo = makeBeveledExtrude(pylonPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const endplatePts = [[-0.22 * S, -0.09 * S], [0.22 * S, -0.07 * S], [0.20 * S, 0.13 * S], [-0.18 * S, 0.11 * S]];
        const endplateGeo = makeBeveledExtrude(endplatePts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`gt_wing_pylon_${tag}`, pylonGeo, matTrim);
            pylon.position.set(sgn * 0.44 * S, L.beltlineY - 0.06 * S, wingZ + 0.06 * S);
            const endplate = makeMesh(`gt_wing_endplate_${tag}`, endplateGeo, matCarbon);
            endplate.position.set(sgn * (wingHalfW + 0.006 * S), wingY + 0.01 * S, wingZ);
            const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.12 * S, 0.022 * S, 0.24 * S, 0.006 * S, 1, 2.4), matCarbon);
            canard.position.set(sgn * (L.halfW + 0.015 * S), L.groundClearance + 0.22 * S, L.halfL - 0.14 * S);
            canard.rotation.set(0.22, sgn * -0.18, sgn * 0.16);
            chassisPivot.add(pylon, endplate, canard);
        }
        pylonGeo.dispose();
        endplateGeo.dispose();

        const sharkFinPts = [[-0.12 * S, 0], [0.12 * S, 0], [-0.08 * S, 0.09 * S]];
        const sharkFin = makeMesh('roof_shark_fin', makeBeveledExtrude(sharkFinPts, 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), matCarbon);
        sharkFin.position.set(0, L.roofY - 0.01 * S, L.rearTopZ + 0.14 * S);
        chassisPivot.add(sharkFin);
    }

    // Widebody Fender Flares, Structural Axles & 6-Spoke Drift Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.044 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`widebody_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.halfW + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const steerHost = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, steerHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [-0.62 * S, L.groundClearance + 0.11 * S, -L.halfL - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_drift_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (wingBladeMesh) {
        addAutoCollider(wingBladeMesh, { name: 'col_drift_wing', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    }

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