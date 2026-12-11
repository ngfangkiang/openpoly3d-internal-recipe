// Asset: southeast_asia_tuk_tuk | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'southeast_asia_tuk_tuk',
    name: 'Three-Wheeled Tuk Tuk',
    pack: 'southeast_asia',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'tuktuk', 'rickshaw', 'southeast_asia', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bangkok_blue', options: ['bangkok_blue', 'phuket_yellow', 'retro_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.80, min: 2.5, max: 3.1, step: 0.15 },
        hasRoofCanvas: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bangkok Classic Blue', values: { colorway: 'bangkok_blue', accentColor: '', chassisLength: 2.80, hasRoofCanvas: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Phuket Sunny Yellow', values: { colorway: 'phuket_yellow', accentColor: '', chassisLength: 2.50, hasRoofCanvas: true, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cruiser Tuk Tuk', values: { colorway: 'bangkok_blue', accentColor: '', chassisLength: 3.10, hasRoofCanvas: true, openAmount: 0.5, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Neon Racer', values: { colorway: 'retro_green', accentColor: '#FF3B6B', chassisLength: 2.80, hasRoofCanvas: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Canvas Cab', values: { colorway: 'retro_green', accentColor: '#FF9E2C', chassisLength: 2.95, hasRoofCanvas: true, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_vinyl_ranger', 'golden_solar_obelisk', 'golden_interactive_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bangkok_blue', 'phuket_yellow', 'retro_green'], 'bangkok_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.5, 3.1, 2.80);
    const hasRoofCanvas = options.hasRoofCanvas !== undefined ? Boolean(options.hasRoofCanvas) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofCanvas, openAmount, nightMode, scale: S });

    const PALETTES = {
        bangkok_blue: { body: '#2F6FD6', trim: '#FFF6E5', rim: '#B8C4D0', canvas: '#C93B4B', light: '#FF9E2C' },
        phuket_yellow: { body: '#FFBE0B', trim: '#252A34', rim: '#D4A24C', canvas: '#2F6FD6', light: '#00E5FF' },
        retro_green: { body: '#2E6F40', trim: '#FFF6E5', rim: '#B8C4D0', canvas: '#FF9E2C', light: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.bangkok_blue;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S, length: chassisLength * S, width: 1.30 * S, groundClearance: 0.18 * S,
        beltlineY: 0.78 * S, roofY: 1.58 * S, rWheel: 0.28 * S, tireW: 0.18 * S,
        frontAxleZ: chassisLength * 0.40 * S, rearAxleZ: -chassisLength * 0.34 * S,
        trackHalfW: 0.52 * S, doorFrontZ: 0.30 * S, doorRearZ: -0.40 * S
    });

    // Materials Configuration
    const matBody = makeMat('mat_car_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.08, hdrClearcoat: 0.85 });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', { color: pal.trim, roughness: 0.45, metalness: 0.05 });
    const matCanvas = makeMat('mat_car_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.82, metalness: 0.02 });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', { color: '#22262E', roughness: 0.85, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', { color: pal.rim, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', { color: '#707884', roughness: 0.32, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', { color: '#C93B4B', roughness: 0.25, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', { color: '#D2DAE2', roughness: 0.15, metalness: 0.60, hdrMetalness: 0.95 });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', { color: '#A5E3FC', roughness: 0.05, metalness: 0.10, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    
    const matLight = makeMat('mat_car_light', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.8 : 0.4,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.4, nightEmissive: lightHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bangkok_blue;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_trim) matByName.mat_car_trim.color.set(p.trim);
        if (matByName.mat_car_canvas) matByName.mat_car_canvas.color.set(p.canvas);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_light) {
            matByName.mat_car_light.color.set(lx);
            setDayEmissive(matByName.mat_car_light, lx, 0.4);
            setNightEmissive(matByName.mat_car_light, lx, 1.8);
        }
    });

    // Primary Chassis Base
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // Modified three-wheeled well layout
    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY * 0.90,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.08 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW * 0.8 },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('tuktuk_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Round front shield panel & mudguard
    const mudguard = makeMesh('front_mudguard', makeRoundedBox(L.width * 0.65, L.beltlineY * 0.60, 0.32 * S, 0.03 * S, 2, 2.2), matBody);
    mudguard.position.set(0, L.groundClearance + L.rWheel + 0.08 * S, L.frontAxleZ);
    chassisPivot.add(mudguard);

    // Grab bar/Bumper front details
    const bumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.05 * S, 0.16 * S, 0.015 * S, 2, 2.5)), matChrome);
    bumper.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5);
    chassisPivot.add(bumper);

    // Front Windshield Frame (Retro Curved)
    const glassPanel = makeMesh('windshield_glass', makeRoundedBox(L.width * 0.85, 0.58 * S, 0.02 * S, 0.015 * S, 1, 2.2), matGlass);
    glassPanel.position.set(0, L.beltlineY + 0.28 * S, L.length * 0.25);
    glassPanel.rotation.x = -0.15; // Slightly slanted retro windshield
    const windFrame = makeMesh('windshield_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.61 * S, 0.04 * S, 0.02 * S, 2, 2.5)), matTrim);
    windFrame.position.set(0, L.beltlineY + 0.28 * S, L.length * 0.25);
    windFrame.rotation.x = -0.15;
    chassisPivot.add(glassPanel, windFrame);

    // Front steering fork / handle column
    const forkCol = makeMesh('front_fork_column', makeRoundedBox(0.12 * S, 0.65 * S, 0.12 * S, 0.02 * S, 2, 2.2), matChrome);
    forkCol.position.set(0, L.groundClearance + 0.35 * S, L.frontAxleZ);
    forkCol.rotation.x = 0.20; // fork angle
    chassisPivot.add(forkCol);

    // Seat layouts & interior cabin
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.95, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Rear bench passenger seat (Chibi comfy cushion style)
    const passengerBench = makeMesh('passenger_bench', makeRoundedBox(L.width * 0.92, 0.25 * S, 0.45 * S, 0.03 * S, 2, 2.2), matTrim);
    passengerBench.position.set(0, L.groundClearance + 0.28 * S, L.rearAxleZ + 0.10 * S);
    const passengerBackrest = makeMesh('passenger_backrest', makeRoundedBox(L.width * 0.92, 0.35 * S, 0.12 * S, 0.03 * S, 2, 2.2), matTrim);
    passengerBackrest.position.set(0, L.groundClearance + 0.58 * S, L.rearAxleZ - 0.12 * S);
    chassisPivot.add(passengerBench, passengerBackrest);

    // Headlight setup (One dominant round retro headlamp on nose center)
    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.24 * S, 0.24 * S, 0.12 * S, 0.025 * S, 0.05 * S, 0.01 * S), matChrome);
    hlBezel.position.set(0, L.groundClearance + 0.45 * S, L.length * 0.46);
    hlBezel.rotation.x = -0.05;
    const hlLens = makeMesh('headlight_lens', makeRoundedBox(0.18 * S, 0.18 * S, 0.04 * S, 0.012 * S, 1, 2.5), matLight, false);
    hlLens.position.set(0, L.groundClearance + 0.45 * S, L.length * 0.50);
    chassisPivot.add(hlBezel, hlLens);

    // Mini auxiliary decorative grille lines
    const miniGrille = makeMesh('nose_grille', makeRecessedPanel(0.35 * S, 0.10 * S, 0.03 * S, 0.01 * S, 0.02 * S, 0.005 * S), matTrim);
    miniGrille.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.48);
    chassisPivot.add(miniGrille);

    // Rear taillight brackets (Retro circles)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`taillight_bracket_${sideTag}`, makeRoundedBox(0.12 * S, 0.12 * S, 0.05 * S, 0.015 * S, 1, 2.2), matTrim);
        bracket.position.set(sgn * 0.52 * S, L.groundClearance + 0.32 * S, L.rearAxleZ - 0.42 * S);
        const lens = makeMesh(`taillight_lens_${sideTag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.02 * S, 0.01 * S, 1, 2.5), matTailLight, false);
        lens.position.set(sgn * 0.52 * S, L.groundClearance + 0.32 * S, L.rearAxleZ - 0.44 * S);
        chassisPivot.add(bracket, lens);
    }

    // Tuk Tuk Roof structure
    if (hasRoofCanvas) {
        // Curved Vinyl Canopy Top covering the front & rear seating area
        const canopy = makeMesh('roof_canvas', makeRoundedBox(L.width * 0.98, 0.15 * S, L.length * 0.72 * S, 0.06 * S, 2, 2.5), matCanvas);
        canopy.position.set(0, L.roofY - 0.05 * S, -L.length * 0.06);
        chassisPivot.add(canopy);

        // Thin Chrome supportive pillars (4-corner struts)
        const pillarH = L.roofY - L.beltlineY - 0.12 * S;
        makeStrutBetween('roof_pillar_fl', [L.width * 0.42, L.beltlineY, L.length * 0.25], [L.width * 0.44, L.roofY - 0.12 * S, L.length * 0.22], 0.016 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween('roof_pillar_fr', [-L.width * 0.42, L.beltlineY, L.length * 0.25], [-L.width * 0.44, L.roofY - 0.12 * S, L.length * 0.22], 0.016 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween('roof_pillar_rl', [L.width * 0.44, L.beltlineY - 0.10 * S, L.rearAxleZ], [L.width * 0.46, L.roofY - 0.12 * S, L.rearAxleZ], 0.016 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween('roof_pillar_rr', [-L.width * 0.44, L.beltlineY - 0.10 * S, L.rearAxleZ], [-L.width * 0.46, L.roofY - 0.12 * S, L.rearAxleZ], 0.016 * S, matChrome, { parent: chassisPivot });
    }

    // Kinematics: 3 Wheels Architecture
    // 1. Single Front Wheel (Steerable)
    const frontForkPivot = mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-45, 45] }
    });
    const frontWheelPivot = mountPivotAtLocal('wheel_f_pivot', frontForkPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_f', frontWheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW * 0.85, side: 'l' }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // 2. Rear Axle Wheel Shaft & Dual Rear Wheels
    makeStrutBetween('axle_shaft_rear', [-L.trackHalfW, L.rWheel, L.rearAxleZ], [L.trackHalfW, L.rWheel, L.rearAxleZ], 0.035 * S, matTrim, { parent: chassisPivot });
    
    // Fender flare arches
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.045 * S, 0.03 * S, 6, 12, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flare = makeMesh(`fender_flare_r${side}`, flareGeo, matTrim);
        flare.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.rWheel, L.rearAxleZ);
        chassisPivot.add(flare);

        const wPivot = mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_r${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    flareGeo.dispose();

    // Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.28 * S, L.length * 0.04], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_tuktuk_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}