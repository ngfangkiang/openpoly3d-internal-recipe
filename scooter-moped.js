// Asset: scooter_moped | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech | SubArchetype: 16A_wheeled_aircraft | RigClass: wheeled_vehicle
// Designed with a premium vinyl_chibi Pop Mart aesthetic, clean round bevels, and cohesive 60-30-10 coloring.

export const meta = {
    id: 'scooter_moped',
    name: 'Scooter Moped',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'scooter', 'moped', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_cozy', options: ['mint_cozy', 'vespa_crimson', 'vintage_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 1.60, min: 1.40, max: 1.80, step: 0.10 },
        hasFrontBasket: { type: 'boolean', group: 'structure', default: true },
        hasWindshield: { type: 'boolean', group: 'structure', default: true },
        steerAngle: { type: 'number', group: 'state', default: 0.0, min: -35.0, max: 35.0, step: 5.0 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Cozy', values: { colorway: 'mint_cozy', accentColor: '', chassisLength: 1.60, hasFrontBasket: true, hasWindshield: true, steerAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vespa Crimson Minimal', values: { colorway: 'vespa_crimson', accentColor: '', chassisLength: 1.40, hasFrontBasket: false, hasWindshield: false, steerAngle: -10.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Vintage Cream Grand', values: { colorway: 'vintage_cream', accentColor: '', chassisLength: 1.80, hasFrontBasket: true, hasWindshield: true, steerAngle: 15.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Explorer', values: { colorway: 'mint_cozy', accentColor: '#00E5FF', chassisLength: 1.60, hasFrontBasket: false, hasWindshield: true, steerAngle: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Cruiser', values: { colorway: 'vespa_crimson', accentColor: '#FF9E2C', chassisLength: 1.70, hasFrontBasket: true, hasWindshield: false, steerAngle: 25.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_vinyl_ranger', 'scooter_helmet_prop', 'retro_fuel_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_cozy', 'vespa_crimson', 'vintage_cream'], 'mint_cozy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 1.40, 1.80, 1.60);
    const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
    const hasWindshield = options.hasWindshield !== undefined ? Boolean(options.hasWindshield) : true;
    const steerAngle = clamp(options.steerAngle, -35.0, 35.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasFrontBasket, hasWindshield, steerAngle, nightMode, scale: S });

    const PALETTES = {
        mint_cozy: { body: '#A2D2C4', trim: '#2E333B', rim: '#B8C4D0', seat: '#9C6B3F', light: '#FFF6E5' },
        vespa_crimson: { body: '#C93B4B', trim: '#1F232A', rim: '#D4A24C', seat: '#5A3A22', light: '#00E5FF' },
        vintage_cream: { body: '#FFF6E5', trim: '#3A414A', rim: '#D4A24C', seat: '#6E4726', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_cozy;
    const lightHex = resolveHex(accentColor, pal.light);

    // Layout configuration scaled to a cozy chibi moped (seated height around 1.15m)
    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 0.65 * S,
        groundClearance: 0.16 * S,
        seatY: 0.74 * S,
        handlebarY: 1.05 * S,
        rWheel: 0.22 * S,
        tireW: 0.12 * S,
        frontAxleZ: chassisLength * 0.44 * S,
        rearAxleZ: -chassisLength * 0.38 * S,
        footboardY: 0.32 * S
    });

    // Semantic and PBR roughness ladder setup
    const matBody = makeMat('mat_moped_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.60 });
    const matTrim = makeMat('mat_moped_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'rubber' });
    const matRim = makeMat('mat_moped_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_moped_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matSeat = makeMat('mat_moped_seat', 'wood_natural', { color: pal.seat, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matTire = makeMat('mat_moped_tire', 'secondary_trim', { color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_moped_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_moped_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_moped_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_cozy;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_moped_body) matByName.mat_moped_body.color.set(p.body);
        if (matByName.mat_moped_rim) matByName.mat_moped_rim.color.set(p.rim);
        if (matByName.mat_moped_seat) matByName.mat_moped_seat.color.set(p.seat);
        if (matByName.mat_moped_light) {
            matByName.mat_moped_light.color.set(lx);
            setDayEmissive(matByName.mat_moped_light, lx, 0.35);
            setNightEmissive(matByName.mat_moped_light, lx, 1.6);
        }
    });

    // Physical structural single-root chassis
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // --- 1. Central Body Framework ---
    // Footboard (Chibi platform floor)
    const footboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, 0.06 * S, L.length * 0.56, 0.03 * S, 2, 2.2));
    const footboard = makeMesh('moped_footboard', footboardGeo, matTrim);
    footboard.position.set(0, L.footboardY, 0.02 * S);
    chassisPivot.add(footboard);
    footboardGeo.dispose();

    // Central frame spline connecting rear engine shroud to front shield
    const frameGeo = makeTaperedTube([
        [0, L.footboardY + 0.02 * S, L.rearAxleZ + 0.15 * S],
        [0, L.footboardY + 0.02 * S, L.frontAxleZ - 0.25 * S],
        [0, L.handlebarY - 0.15 * S, L.frontAxleZ - 0.12 * S]
    ], 0.09 * S, 12, 8, { profile: 'round' });
    const centralFrame = makeMesh('moped_frame', frameGeo, matTrim);
    chassisPivot.add(centralFrame);
    frameGeo.dispose();

    // Rear engine deck shroud and side panels (rounded Pop Mart style bulge)
    const rearShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.45 * S, L.length * 0.48, 0.08 * S, 2, 2.4, {
        taper: 0.85, taperAnchor: 'bottom'
    }));
    const rearShroud = makeMesh('moped_rear_shroud', rearShroudGeo, matBody);
    rearShroud.position.set(0, L.footboardY + 0.22 * S, L.rearAxleZ + 0.22 * S);
    chassisPivot.add(rearShroud);
    rearShroudGeo.dispose();

    // Front vertical apron shield (stylized leg shield curve)
    const frontShieldPoints = [
        [0.26 * S, 0.0 * S],
        [0.22 * S, 0.60 * S],
        [-0.22 * S, 0.60 * S],
        [-0.26 * S, 0.0 * S]
    ];
    const frontShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontShieldPoints, 0.025 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.05 * S, cornerSegments: 3
    }));
    const frontShield = makeMesh('moped_front_shield', frontShieldGeo, matBody);
    frontShield.position.set(0, L.footboardY + 0.02 * S, L.frontAxleZ - 0.15 * S);
    chassisPivot.add(frontShield);
    frontShieldGeo.dispose();

    // --- 2. Rear Wheel, Suspension, and Drive ---
    // Rear engine case/arm block (swingarm mock)
    const swingarmGeo = makeRoundedBox(0.14 * S, 0.15 * S, L.length * 0.38, 0.025 * S, 2, 2.3);
    const swingarm = makeMesh('moped_swingarm', swingarmGeo, matTrim);
    swingarm.position.set(-0.16 * S, L.rWheel, L.rearAxleZ + 0.12 * S);
    chassisPivot.add(swingarm);
    swingarmGeo.dispose();

    // Rear exhaust chrome pipe (curved cylinder)
    const exhaustGeo = makeTaperedTube([
        [-0.18 * S, L.footboardY + 0.04 * S, -0.05 * S],
        [-0.18 * S, L.footboardY + 0.09 * S, L.rearAxleZ + 0.15 * S],
        [-0.18 * S, L.footboardY + 0.14 * S, L.rearAxleZ - 0.12 * S]
    ], [0.03 * S, 0.044 * S, 0.038 * S], 8, 8, { profile: 'round' });
    const exhaust = makeMesh('moped_exhaust', exhaustGeo, matChrome);
    chassisPivot.add(exhaust);
    exhaustGeo.dispose();

    // Rear wheel setup (fixed axis roll)
    const wRearPivot = mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_rear', wRearPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r' }, {
        tire: matTire, rim: matRim, rotor: matTrim, caliper: matChrome
    });

    // --- 3. Steering Fork, Handlebars, and Front Wheel ---
    // Front steering column pivot with explicit limits
    const steerPivot = mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.handlebarY - 0.25 * S, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-steerAngle || -32, steerAngle || 32] }
    });

    // Steering column shaft running down to front wheel
    const forkShaftGeo = makeTaperedTube([
        [0, 0.22 * S, -0.05 * S],
        [0, -0.35 * S, 0.02 * S]
    ], 0.045 * S, 4, 8, { profile: 'round' });
    const forkShaft = makeMesh('moped_fork_shaft', forkShaftGeo, matChrome);
    steerPivot.add(forkShaft);
    forkShaftGeo.dispose();

    // Front wheel fender (mudguard hugging wheel top)
    const fenderGeo = makeLatheProfile([[0.0 * S, 0.08 * S], [L.rWheel + 0.04 * S, 0.08 * S], [L.rWheel + 0.04 * S, 0.16 * S], [0.0 * S, 0.16 * S]], 10);
    fenderGeo.rotateZ(Math.PI * 0.5);
    const frontFender = makeMesh('moped_front_fender', fenderGeo, matBody);
    frontFender.position.set(0, -L.handlebarY + L.rWheel + 0.52 * S, L.frontAxleZ);
    steerPivot.add(frontFender);
    fenderGeo.dispose();

    // Front wheel setup (parented under steering column pivot)
    const wFrontPivot = mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, -L.handlebarY + L.rWheel + 0.25 * S, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_front', wFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l' }, {
        tire: matTire, rim: matRim, rotor: matTrim, caliper: matChrome
    });

    // --- 4. Handlebars and Headlight console ---
    const handlebarPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.1, 0.10 * S, 0.15 * S, 0.03 * S, 2, 2.5));
    const handlebarPod = makeMesh('moped_handlebar_pod', handlebarPodGeo, matBody);
    handlebarPod.position.set(0, 0.24 * S, -0.02 * S);
    steerPivot.add(handlebarPod);
    handlebarPodGeo.dispose();

    // Grab grips (ends of handlebars)
    for (const side of [-1, 1]) {
        const sideTag = side > 0 ? 'l' : 'r';
        const gripGeo = makeRoundedBox(0.12 * S, 0.035 * S, 0.035 * S, 0.008 * S, 2, 2.2);
        const grip = makeMesh(`moped_grip_${sideTag}`, gripGeo, matTrim);
        grip.position.set(side * (L.width * 0.58 * S), 0.24 * S, -0.02 * S);
        steerPivot.add(grip);
        gripGeo.dispose();
    }

    // Centered retro round Headlight
    const headlightBezelGeo = makeLatheProfile([[0.05 * S, 0], [0.08 * S, 0.02 * S], [0.08 * S, 0.08 * S], [0.0 * S, 0.08 * S]], 12);
    headlightBezelGeo.rotateX(Math.PI * 0.5);
    const headlightBezel = makeMesh('moped_headlight_bezel', headlightBezelGeo, matChrome);
    headlightBezel.position.set(0, 0.24 * S, 0.075 * S);
    const headlightLensGeo = makeRoundedBox(0.13 * S, 0.13 * S, 0.02 * S, 0.06 * S, 2, 2.2);
    const headlightLens = makeMesh('moped_headlight_lens', headlightLensGeo, matLight, false);
    headlightLens.position.set(0, 0.24 * S, 0.09 * S);
    steerPivot.add(headlightBezel, headlightLens);
    headlightBezelGeo.dispose();
    headlightLensGeo.dispose();

    // --- 5. Ergonomic Saddles, Mirrors and Props ---
    // Retro banana seat (curved double saddle)
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.11 * S, L.length * 0.44, 0.045 * S, 2, 2.4, {
        taper: 0.90, taperAnchor: 'center'
    }));
    const mainSeat = makeMesh('moped_seat', seatGeo, matSeat);
    mainSeat.position.set(0, L.seatY + 0.055 * S, L.rearAxleZ + 0.28 * S);
    chassisPivot.add(mainSeat);
    seatGeo.dispose();

    // Rear grab rail (classic chrome pipe behind seat)
    const grabRailGeo = makeTaperedTube([
        [-0.16 * S, L.seatY + 0.02 * S, L.rearAxleZ + 0.08 * S],
        [0.0 * S, L.seatY + 0.14 * S, L.rearAxleZ + 0.02 * S],
        [0.16 * S, L.seatY + 0.02 * S, L.rearAxleZ + 0.08 * S]
    ], 0.022 * S, 12, 6, { profile: 'round' });
    const grabRail = makeMesh('moped_grab_rail', grabRailGeo, matChrome);
    chassisPivot.add(grabRail);
    grabRailGeo.dispose();

    // Retro circular chrome mirrors
    for (const side of [-1, 1]) {
        const sideTag = side > 0 ? 'l' : 'r';
        const mirrorStemGeo = makeTaperedTube([
            [side * (L.width * 0.32 * S), 0.26 * S, -0.01 * S],
            [side * (L.width * 0.44 * S), 0.46 * S, 0.04 * S]
        ], 0.012 * S, 4, 6, { profile: 'round' });
        const mirrorStem = makeMesh(`moped_mirror_stem_${sideTag}`, mirrorStemGeo, matChrome);

        const mirrorPodGeo = makeLatheProfile([[0.04 * S, 0], [0.07 * S, 0.01 * S], [0.07 * S, 0.02 * S], [0.0 * S, 0.02 * S]], 10);
        mirrorPodGeo.rotateX(-Math.PI * 0.5);
        const mirrorPod = makeMesh(`moped_mirror_pod_${sideTag}`, mirrorPodGeo, matBody);
        mirrorPod.position.set(side * (L.width * 0.44 * S), 0.46 * S, 0.04 * S);

        const mirrorGlassGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.01 * S, 0.06 * S, 2, 2.1);
        const mirrorGlass = makeMesh(`moped_mirror_glass_${sideTag}`, mirrorGlassGeo, matGlass);
        mirrorGlass.position.set(side * (L.width * 0.44 * S), 0.46 * S, 0.05 * S);

        steerPivot.add(mirrorStem, mirrorPod, mirrorGlass);
        mirrorStemGeo.dispose();
        mirrorPodGeo.dispose();
        mirrorGlassGeo.dispose();
    }

    // Optional Front wicker/wire cargo basket
    if (hasFrontBasket) {
        const basketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.22 * S, 0.25 * S, 0.02 * S, 2, 2.3));
        const basket = makeMesh('moped_front_basket', basketGeo, matTrim);
        basket.position.set(0, L.footboardY + 0.32 * S, L.frontAxleZ + 0.04 * S);
        chassisPivot.add(basket);
        basketGeo.dispose();

        // Support struts connecting basket to the apron
        const strutL = makeMesh('strut_basket_l', makeRoundedBox(0.014 * S, 0.20 * S, 0.014 * S, 0.002 * S, 1, 2.0), matChrome);
        strutL.position.set(-0.10 * S, L.footboardY + 0.20 * S, L.frontAxleZ - 0.06 * S);
        const strutR = makeMesh('strut_basket_r', makeRoundedBox(0.014 * S, 0.20 * S, 0.014 * S, 0.002 * S, 1, 2.0), matChrome);
        strutR.position.set(0.10 * S, L.footboardY + 0.20 * S, L.frontAxleZ - 0.06 * S);
        chassisPivot.add(strutL, strutR);
    }

    // Optional front high-glass Windshield
    if (hasWindshield) {
        const windshieldShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.38 * S, 0.02 * S, 0.04 * S, 2, 2.2));
        const windshield = makeMesh('moped_windshield', windshieldShieldGeo, matGlass);
        windshield.position.set(0, 0.44 * S, 0.06 * S);
        steerPivot.add(windshield);
        windshieldShieldGeo.dispose();

        // Support struts to handlebar pod
        const leftMirrorArm = makeMesh('windshield_post_l', makeRoundedBox(0.012 * S, 0.15 * S, 0.012 * S, 0.002 * S, 1, 2.0), matChrome);
        leftMirrorArm.position.set(-0.12 * S, 0.30 * S, 0.03 * S);
        const rightMirrorArm = makeMesh('windshield_post_r', makeRoundedBox(0.012 * S, 0.15 * S, 0.012 * S, 0.002 * S, 1, 2.0), matChrome);
        rightMirrorArm.position.set(0.12 * S, 0.30 * S, 0.03 * S);
        steerPivot.add(leftMirrorArm, rightMirrorArm);
    }

    // Tail Brake light mounted on rear deck center
    const tailBezelGeo = makeRoundedBox(0.12 * S, 0.08 * S, 0.04 * S, 0.01 * S, 2, 2.1);
    const tailBezel = makeMesh('moped_taillight_bezel', tailBezelGeo, matTrim);
    tailBezel.position.set(0, L.footboardY + 0.35 * S, L.rearAxleZ - 0.01 * S);
    const tailLensGeo = makeRoundedBox(0.09 * S, 0.05 * S, 0.015 * S, 0.008 * S, 1, 2.2);
    const tailLens = makeMesh('moped_taillight_lens', tailLensGeo, matTailLight, false);
    tailLens.position.set(0, L.footboardY + 0.35 * S, L.rearAxleZ - 0.032 * S);
    chassisPivot.add(tailBezel, tailLens);
    tailBezelGeo.dispose();
    tailLensGeo.dispose();

    // License plate bracket
    const plateGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.008 * S, 0.004 * S, 1, 2.0);
    const licensePlate = makeMesh('moped_license_plate', plateGeo, matTrim);
    licensePlate.position.set(0, L.footboardY + 0.24 * S, L.rearAxleZ - 0.012 * S);
    chassisPivot.add(licensePlate);
    plateGeo.dispose();

    // Character mount socket contracts
    addSocket('driver_seat', chassisPivot, [0.0 * S, L.seatY + 0.14 * S, L.rearAxleZ + 0.28 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_moped_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}