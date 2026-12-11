// Asset: airport_propeller_plane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized single-engine low-wing airport propeller aircraft with open-bay cockpit, framed hinged canopy,
// hydraulic actuator, spinning 3-blade prop, swept tail surfaces, retractable tricycle gear, and 512px aviation livery.

export const meta = {
    id: 'airport_propeller_plane',
    name: 'Airport Propeller Plane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_canopy', 'spinning_propeller'],
    sceneTags: ['airport', 'aircraft', 'propeller_plane', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airfield_ivory', options: ['airfield_ivory', 'bush_rescue', 'aerobatic_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.0, step: 0.4 },
        hasWheelFairings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airfield Ivory', values: { colorway: 'airfield_ivory', accentColor: '', wingSpan: 6.2, hasWheelFairings: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bush Trainer', values: { colorway: 'aerobatic_crimson', accentColor: '', wingSpan: 5.4, hasWheelFairings: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'airfield_ivory', accentColor: '', wingSpan: 7.0, hasWheelFairings: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Rescue Patrol', values: { colorway: 'bush_rescue', accentColor: '#FF9E2C', wingSpan: 6.2, hasWheelFairings: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aerobatic Sport Open', values: { colorway: 'aerobatic_crimson', accentColor: '#00E5FF', wingSpan: 5.8, hasWheelFairings: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_fuel_truck', 'airport_baggage_tug', 'airport_hangar_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airfield_ivory', 'bush_rescue', 'aerobatic_crimson'], 'airfield_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 5.4, 7.0, 6.2);
    const hasWheelFairings = options.hasWheelFairings !== undefined ? Boolean(options.hasWheelFairings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, hasWheelFairings, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airfield_ivory: { body: '#EEF5FB', stripe: '#2F6FD6', trim: '#2A303B', leather: '#6E4726', tip: '#FF9E2C', light: '#FFF6E5' },
        bush_rescue: { body: '#E89D24', stripe: '#262C36', trim: '#222730', leather: '#5A3A22', tip: '#EEF5FB', light: '#FF9E2C' },
        aerobatic_crimson: { body: '#C93B4B', stripe: '#EEF5FB', trim: '#232832', leather: '#3B281E', tip: '#D4A24C', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.airfield_ivory;
    const lightHex = resolveHex(accentColor, pal.light);

    const wingSpan = wingSpanRaw * S;
    const wingHalfSpan = wingSpan * 0.5;
    const rMainWheel = (hasWheelFairings ? 0.24 : 0.29) * S;
    const rNoseWheel = (hasWheelFairings ? 0.19 : 0.23) * S;

    const L = strictLayout({
        S,
        wingSpan,
        wingHalfSpan,
        rMainWheel,
        rNoseWheel,
        mainTireW: (hasWheelFairings ? 0.14 : 0.19) * S,
        noseTireW: (hasWheelFairings ? 0.12 : 0.16) * S,
        beltlineY: 1.24 * S,
        cockpitFloorY: 0.82 * S,
        bellyY: 0.66 * S,
        cockpitRearZ: -0.58 * S,
        cockpitFrontZ: 0.72 * S,
        cockpitW: 0.78 * S,
        cockpitHalfW: 0.39 * S,
        propY: 0.96 * S,
        propZ: 2.16 * S,
        rSpinner: 0.20 * S,
        rProp: 0.82 * S,
        wingRootY: 0.77 * S,
        wingRootZ: 0.24 * S,
        wingTipY: 0.93 * S,
        wingTipZ: 0.06 * S,
        mainGearX: 1.04 * S,
        mainGearZ: 0.26 * S,
        noseGearZ: 1.56 * S,
        tailStabY: 1.15 * S,
        tailStabZ: -2.20 * S,
        tailFinBaseY: 1.16 * S,
        tailFinTopY: 2.18 * S,
        tailFinBaseZ: -2.06 * S,
        tailFinTopZ: -2.38 * S,
        hasWheelFairings
    });

    const matBody = makeMat('mat_plane_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.14, hdrClearcoat: 0.78
    });
    const matStripe = makeMat('mat_plane_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.68
    });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_plane_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_plane_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matProp = makeMat('mat_plane_prop', 'secondary_trim', {
        color: '#2B313B', roughness: 0.34, metalness: 0.16, aoAxis: 'radial_z'
    });
    const matPropTip = makeMat('mat_plane_proptip', 'primary_surface', {
        color: pal.tip, roughness: 0.32, metalness: 0.12, aoAxis: 'radial_z'
    });
    const matLeather = makeMat('mat_plane_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_plane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matLandingLight = makeMat('mat_plane_landing_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_plane_beacon_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.32, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_plane_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.30, nightEmissive: '#00E676', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matRoundelDecal = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.44;
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.tip;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.05 });

    const matTailCodeDecal = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.18);
        ctx.fillStyle = pal.tip;
        ctx.fillRect(w * 0.06, h * 0.38, w * 0.88, h * 0.08);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MY-04', w * 0.5, h * 0.72, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airfield_ivory;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_stripe) matByName.mat_plane_stripe.color.set(p.stripe);
        if (matByName.mat_plane_trim) matByName.mat_plane_trim.color.set(p.trim);
        if (matByName.mat_plane_leather) matByName.mat_plane_leather.color.set(p.leather);
        if (matByName.mat_plane_proptip) matByName.mat_plane_proptip.color.set(p.tip);
        if (matByName.mat_plane_landing_light) {
            matByName.mat_plane_landing_light.color.set(lx);
            setDayEmissive(matByName.mat_plane_landing_light, lx, 0.28);
            setNightEmissive(matByName.mat_plane_landing_light, lx, 1.65);
        }
    });

    // ---- 1. Single-Root Fuselage Hierarchy ----
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    // Unified 10-vertex open-bay fuselage loft (+Z, identical station topology)
    const fusePts = [
        [0, 0, -2.54 * S],
        [0, 0, -1.68 * S],
        [0, 0, -0.98 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 0.08 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 1.54 * S],
        [0, 0, 2.06 * S]
    ];
    const fuseStations = [
        { t: 0.0, profile: makeFuselageCockpitSection(0.11 * S, 1.24 * S, 1.24 * S, 1.00 * S, 0.08 * S, { closed: true, crownY: 1.27 * S }) },
        { t: 0.19, profile: makeFuselageCockpitSection(0.26 * S, 1.25 * S, 1.25 * S, 0.82 * S, 0.20 * S, { closed: true, crownY: 1.31 * S }) },
        { t: 0.34, profile: makeFuselageCockpitSection(0.44 * S, 1.25 * S, 1.25 * S, 0.68 * S, 0.34 * S, { closed: true, crownY: 1.33 * S }) },
        { t: 0.41, profile: makeFuselageCockpitSection(0.50 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitHalfW, { closed: true, crownY: L.beltlineY + 0.05 * S }) },
        { t: 0.43, profile: makeFuselageCockpitSection(0.52 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW) },
        { t: 0.57, profile: makeFuselageCockpitSection(0.54 * S, L.beltlineY, L.cockpitFloorY, L.bellyY - 0.01 * S, L.cockpitHalfW) },
        { t: 0.71, profile: makeFuselageCockpitSection(0.51 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW * 0.94) },
        { t: 0.73, profile: makeFuselageCockpitSection(0.50 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitHalfW * 0.94, { closed: true, crownY: L.beltlineY + 0.04 * S }) },
        { t: 0.89, profile: makeFuselageCockpitSection(0.44 * S, 1.19 * S, 1.19 * S, 0.70 * S, 0.32 * S, { closed: true, crownY: 1.23 * S }) },
        { t: 1.0, profile: makeFuselageCockpitSection(0.30 * S, 1.09 * S, 1.09 * S, 0.78 * S, 0.22 * S, { closed: true, crownY: 1.12 * S }) }
    ];
    const fuselageGeo = makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('plane_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    // Dorsal spine fairing behind cockpit (d_trim upward: normalHint [0,1,0], scaleX = +Y height, scaleY = +X half-width)
    const spineGeo = makeLoftSurface(
        [[0, L.beltlineY + 0.01 * S, L.cockpitRearZ - 0.06 * S], [0, 1.24 * S, -1.45 * S], [0, 1.22 * S, -2.22 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.32 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.20 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.08 * S }
        ],
        { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('dorsal_spine_fairing', spineGeo, matStripe));
    spineGeo.dispose();

    // Nose engine cowling ring, anti-glare hood strip, recessed chin intake & exhaust stacks
    const cowlGeo = makeLatheProfile([
        [0, -0.04 * S], [0.31 * S, -0.04 * S], [0.33 * S, 0.03 * S],
        [0.27 * S, 0.14 * S], [0.20 * S, 0.16 * S], [0, 0.16 * S]
    ], 16);
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowlRing = markNamedPart(makeMesh('engine_cowling_nose', cowlGeo, matStripe));
    cowlRing.position.set(0, L.propY, 2.00 * S);
    fuselagePivot.add(cowlRing);
    cowlGeo.dispose();

    const antiGlare = makeMesh('anti_glare_panel', makeRoundedBox(0.46 * S, 0.035 * S, 0.86 * S, 0.012 * S, 2, 2.4), matTrim);
    antiGlare.position.set(0, 1.22 * S, 1.22 * S);
    antiGlare.rotation.x = 0.09;
    const chinIntake = makeMesh('chin_oil_cooler', makeRecessedPanel(0.32 * S, 0.13 * S, 0.14 * S, 0.022 * S, 0.055 * S, 0.008 * S), matTrim);
    chinIntake.position.set(0, 0.74 * S, 1.98 * S);
    fuselagePivot.add(antiGlare, chinIntake);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exPts = [[sgn * 0.24 * S, 0.78 * S, 1.72 * S], [sgn * 0.34 * S, 0.73 * S, 1.48 * S], [sgn * 0.34 * S, 0.71 * S, 1.18 * S]];
        const exGeo = makeTaperedTube(exPts, [0.032 * S, 0.028 * S, 0.026 * S], 8, 8);
        fuselagePivot.add(makeMesh(`exhaust_stack_${tag}`, exGeo, matChrome));
        exGeo.dispose();
        const louver = makeMesh(`cowl_vent_${tag}`, makeRecessedPanel(0.05 * S, 0.14 * S, 0.32 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * 0.45 * S, 0.96 * S, 1.48 * S);
        fuselagePivot.add(louver);
    }

    // ---- 2. Open-Bay Aircraft Cockpit, Hinged Canopy & Telescoping Actuator ----
    const cockpit = buildAircraftCockpit('prop_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.beltlineY - L.cockpitFloorY, hudColor: lightHex
    }, { trim: matTrim, tub: matTrim, seat: matLeather, accent: matStripe, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('prop_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matBody, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // ---- 3. Spinning 3-Blade Propeller Assembly ----
    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.propY, L.propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([
        [0, 0], [L.rSpinner, 0], [L.rSpinner * 0.94, 0.08 * S],
        [L.rSpinner * 0.62, 0.22 * S], [L.rSpinner * 0.22, 0.34 * S], [0, 0.37 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    propPivot.add(markNamedPart(makeMesh('propeller_spinner', spinnerGeo, matChrome)));
    spinnerGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0, 0.08 * S, 0.06 * S], [0, 0.38 * S, 0.06 * S], [0, L.rProp * 0.84, 0.06 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.044 * S, chord: 0.10 * S, twistDeg: 24 },
            { t: 0.45, profile: 'airfoil', thickness: 0.028 * S, chord: 0.15 * S, twistDeg: 14 },
            { t: 1.0, profile: 'airfoil', thickness: 0.016 * S, chord: 0.11 * S, twistDeg: 6 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const bladeTipGeo = makeLoftSurface(
        [[0, L.rProp * 0.82, 0.06 * S], [0, L.rProp, 0.06 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.016 * S, chord: 0.11 * S, twistDeg: 6 },
            { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.065 * S, twistDeg: 4 }
        ],
        { tubularSeg: 4, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const bGroup = makeOffsetGroup(propPivot, `prop_blade_holder_${i + 1}`, { rot: [0, 0, ang] });
        bGroup.add(makeMesh(`prop_blade_${i + 1}`, bladeGeo, matProp));
        bGroup.add(makeMesh(`prop_blade_tip_${i + 1}`, bladeTipGeo, matPropTip));
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    // ---- 4. Low-Wing Airfoil Main Wings, Ailerons, Wingtip Lights & Optional Ferry Pods ----
    const aileronGeo = makeLoftSurface(
        [[-0.46 * S, 0, 0], [0.46 * S, 0, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.24 * S },
            { t: 1, profile: 'airfoil', thickness: 0.040 * S, chord: 0.19 * S }
        ],
        { tubularSeg: 4, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.36 * S, L.wingRootY, L.wingRootZ],
            [sgn * L.wingHalfSpan * 0.56, L.wingRootY + 0.09 * S, L.wingRootZ - 0.08 * S],
            [sgn * L.wingHalfSpan, L.wingTipY, L.wingTipZ]
        ];
        const wingGeo = makeLoftSurface(wingPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.19 * S, chord: 1.32 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.14 * S, chord: 1.04 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.085 * S, chord: 0.72 * S }
        ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        // Wing root aerodynamic fillet
        const fillet = makeMesh(`wing_fillet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 1.38 * S, 0.045 * S, 2, 2.3)), matStripe);
        fillet.position.set(sgn * 0.48 * S, L.wingRootY + 0.03 * S, L.wingRootZ);
        fuselagePivot.add(fillet);

        // Wingtip fairing & port(red) / starboard(green) navigation lights
        const tipCap = makeMesh(`wingtip_fairing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.76 * S, 0.038 * S, 2, 2.4)), matStripe);
        tipCap.position.set(sgn * (L.wingHalfSpan + 0.04 * S), L.wingTipY + 0.01 * S, L.wingTipZ);
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.055 * S, 0.048 * S, 0.12 * S, 0.018 * S, 1, 2.4), sgn > 0 ? matBeaconRed : matNavGreen, false);
        navLight.position.set(sgn * (L.wingHalfSpan + 0.095 * S), L.wingTipY + 0.015 * S, L.wingTipZ + 0.22 * S);
        fuselagePivot.add(tipCap, navLight);

        // Upper wing 512px roundel decal
        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, matRoundelDecal, [0.54 * S, 0.54 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
            offsetUV: [sgn * 0.22 * S, 0.04 * S]
        });

        // Articulated aileron along outboard trailing edge
        const ailX = sgn * L.wingHalfSpan * 0.68;
        const ailY = L.wingRootY + 0.11 * S;
        const ailZ = L.wingRootZ - 0.56 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailMesh = makeMesh(`aileron_blade_${side}`, aileronGeo, matStripe);
        ailMesh.position.set(0, 0, -0.09 * S);
        ailPivot.add(ailMesh);
        makeStrutBetween(`aileron_hinge_${side}1`, [ailX - 0.28 * S, ailY, ailZ + 0.08 * S], [ailX - 0.28 * S, ailY, ailZ - 0.02 * S], 0.016 * S, matChrome, { parent: fuselagePivot });
        makeStrutBetween(`aileron_hinge_${side}2`, [ailX + 0.28 * S, ailY, ailZ + 0.08 * S], [ailX + 0.28 * S, ailY, ailZ - 0.02 * S], 0.016 * S, matChrome, { parent: fuselagePivot });

        // Structure knob: streamlined underwing ferry pods when fairings enabled
        if (hasWheelFairings) {
            const podX = sgn * 1.62 * S;
            const podY = L.wingRootY - 0.13 * S;
            const pylon = makeMesh(`wing_pylon_${side}`, makeRoundedBox(0.06 * S, 0.14 * S, 0.42 * S, 0.012 * S, 1, 2.4), matTrim);
            pylon.position.set(podX, podY + 0.11 * S, L.wingRootZ + 0.02 * S);
            const podGeo = makeLatheProfile([
                [0, -0.46 * S], [0.065 * S, -0.34 * S], [0.105 * S, -0.10 * S],
                [0.105 * S, 0.22 * S], [0.068 * S, 0.40 * S], [0, 0.46 * S]
            ], 12);
            podGeo.rotateX(Math.PI * 0.5);
            const podMesh = makeMesh(`ferry_pod_${side}`, podGeo, matStripe);
            podMesh.position.set(podX, podY - 0.02 * S, L.wingRootZ + 0.06 * S);
            fuselagePivot.add(pylon, podMesh);
            podGeo.dispose();
        }
    }
    aileronGeo.dispose();

    // ---- 5. Empennage: Horizontal Stabilizers, Elevator, Swept Vertical Fin & Rudder ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stabGeo = makeLoftSurface(
            [[sgn * 0.12 * S, L.tailStabY, L.tailStabZ], [sgn * 1.18 * S, L.tailStabY + 0.02 * S, L.tailStabZ - 0.14 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.085 * S, chord: 0.64 * S },
                { t: 1, profile: 'airfoil', thickness: 0.052 * S, chord: 0.38 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`horiz_stab_${side}`, stabGeo, matBody));
        stabGeo.dispose();
    }

    const elevPivot = markNamedPart(mountPivotAtLocal('elevator_pivot', fuselagePivot, [0, L.tailStabY + 0.01 * S, L.tailStabZ - 0.34 * S], {
        role: 'control_surface', axes: ['x'], limitsDeg: { x: [-22, 22] }
    }));
    const elevGeo = makeLoftSurface(
        [[-1.06 * S, 0, 0], [1.06 * S, 0, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.044 * S, chord: 0.20 * S },
            { t: 1, profile: 'airfoil', thickness: 0.044 * S, chord: 0.20 * S }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const elevMesh = makeMesh('elevator_blade', elevGeo, matStripe);
    elevMesh.position.set(0, 0, -0.09 * S);
    elevPivot.add(elevMesh);
    elevGeo.dispose();

    // Swept Vertical Tail Fin (+Y)
    const finGeo = makeLoftSurface(
        [[0, L.tailFinBaseY, L.tailFinBaseZ], [0, L.tailFinTopY, L.tailFinTopZ]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.92 * S },
            { t: 1, profile: 'airfoil', thickness: 0.062 * S, chord: 0.48 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    // Tail registration code decals on both sides of vertical fin (sized <= 0.50 * local chord)
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_code_${face === '+x' ? 'l' : 'r'}`, finMesh, matTailCodeDecal, [0.40 * S, 0.20 * S], {
            face, surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
        });
    }

    // Swept Rudder aligned to vertical fin trailing edge sweep angle
    const finSweepRad = Math.atan2(L.tailFinBaseZ - L.tailFinTopZ, L.tailFinTopY - L.tailFinBaseY);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.tailFinBaseY + 0.04 * S, L.tailFinBaseZ - 0.44 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-finSweepRad, 0, 0] });
    const rudderGeo = makeLoftSurface(
        [[0, 0, 0], [0, 0.98 * S, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.072 * S, chord: 0.30 * S },
            { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.22 * S }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const rudderMesh = makeMesh('rudder_blade', rudderGeo, matStripe);
    rudderMesh.position.set(0, 0, -0.13 * S);
    rudderOffset.add(rudderMesh);
    rudderGeo.dispose();

    // Tail top anti-collision strobe beacon
    const beaconBase = makeMesh('tail_beacon_base', makeRoundedBox(0.068 * S, 0.04 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
    beaconBase.position.set(0, L.tailFinTopY + 0.01 * S, L.tailFinTopZ - 0.02 * S);
    const beaconDome = makeMesh('tail_beacon_dome', makeRoundedBox(0.048 * S, 0.056 * S, 0.08 * S, 0.020 * S, 2, 2.2), matBeaconRed, false);
    beaconDome.position.set(0, L.tailFinTopY + 0.052 * S, L.tailFinTopZ - 0.02 * S);
    fuselagePivot.add(beaconBase, beaconDome);

    // ---- 6. Tricycle Landing Gear (Fork/Axle Stubs, Zero Tire Slicing, Clean Retraction) ----
    // Nose Gear (aft of chin oil cooler, fork yoke straddling tire)
    const noseGearPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, 0.72 * S, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 86] }
    }));
    const noseAxleY = L.rNoseWheel - 0.72 * S;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, noseAxleY + L.rNoseWheel + 0.06 * S, 0], 0.042 * S, matTrim, { parent: noseGearPivot });
    makeStrutBetween('nose_oleo_piston', [0, noseAxleY + L.rNoseWheel + 0.08 * S, 0], [0, noseAxleY + L.rNoseWheel * 0.85, 0], 0.028 * S, matChrome, { parent: noseGearPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkX = sgn * (L.noseTireW * 0.5 + 0.036 * S);
        makeStrutBetween(`nose_fork_${tag}`, [0, noseAxleY + L.rNoseWheel + 0.06 * S, 0], [forkX, noseAxleY, 0], 0.022 * S, matTrim, { parent: noseGearPivot });
    }
    makeStrutBetween('nose_axle_pin', [-(L.noseTireW * 0.5 + 0.036 * S), noseAxleY, 0], [L.noseTireW * 0.5 + 0.036 * S, noseAxleY, 0], 0.020 * S, matChrome, { parent: noseGearPivot });
    const noseWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', noseGearPivot, [0, noseAxleY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', noseWheelPivot, {
        scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matTrim, caliper: matStripe });

    if (hasWheelFairings) {
        const spatGeo = makeLatheProfile([
            [0, -0.34 * S], [0.09 * S, -0.22 * S], [0.125 * S, 0.0],
            [0.115 * S, 0.18 * S], [0.075 * S, 0.28 * S], [0, 0.31 * S]
        ], 12, [0.95, 1.0, 1.0]);
        spatGeo.rotateX(Math.PI * 0.5);
        const noseSpat = makeMesh('nose_wheel_fairing', spatGeo, matBody);
        noseSpat.position.set(0, noseAxleY + 0.04 * S, -0.02 * S);
        noseGearPivot.add(noseSpat);
        spatGeo.dispose();
    }

    // Main Landing Gear (wing underside mounts, retracting cleanly aft around X)
    const mainMountY = L.wingRootY - 0.02 * S;
    const mainAxleY = L.rMainWheel - mainMountY;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainMountY, L.mainGearZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 86] }
        }));
        const stubOutX = sgn * (L.mainTireW * 0.5 + 0.055 * S);
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.05 * S, 0], [0, mainAxleY + 0.14 * S, 0], 0.046 * S, matTrim, { parent: gPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, mainAxleY + 0.16 * S, 0], [0, mainAxleY, 0], 0.032 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_drag_brace_${side}`, [0, 0.03 * S, -0.18 * S], [0, mainAxleY + 0.14 * S, 0], 0.024 * S, matTrim, { parent: gPivot });
        makeStrutBetween(`main_axle_stub_${side}`, [0, mainAxleY, 0], [stubOutX, mainAxleY, 0], 0.026 * S, matChrome, { parent: gPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [stubOutX, mainAxleY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rMainWheel, tireW: L.mainTireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matTrim, caliper: matStripe });

        if (hasWheelFairings) {
            const mSpatGeo = makeLatheProfile([
                [0, -0.44 * S], [0.11 * S, -0.28 * S], [0.155 * S, 0.0],
                [0.145 * S, 0.22 * S], [0.095 * S, 0.34 * S], [0, 0.39 * S]
            ], 12, [0.92, 1.0, 1.0]);
            mSpatGeo.rotateX(Math.PI * 0.5);
            const mSpat = makeMesh(`main_wheel_fairing_${side}`, mSpatGeo, matBody);
            mSpat.position.set(stubOutX, mainAxleY + 0.05 * S, -0.02 * S);
            gPivot.add(mSpat);
            mSpatGeo.dispose();
        }
    }

    // ---- 7. Hero Asymmetry Details (Port Landing Light, Boarding Step, Starboard Pitot Tube, Dorsal Antenna) ----
    const landHousing = makeMesh('port_landing_light_housing', makeRecessedPanel(0.26 * S, 0.11 * S, 0.10 * S, 0.018 * S, 0.038 * S, 0.008 * S), matTrim);
    landHousing.position.set(1.36 * S, L.wingRootY + 0.05 * S, L.wingRootZ + 0.58 * S);
    const landLens = makeMesh('port_landing_light_lens', makeRoundedBox(0.19 * S, 0.068 * S, 0.025 * S, 0.010 * S, 1, 2.4), matLandingLight, false);
    landLens.position.set(1.36 * S, L.wingRootY + 0.05 * S, L.wingRootZ + 0.615 * S);
    fuselagePivot.add(landHousing, landLens);

    // Port-side boarding step behind wing root
    makeStrutBetween('boarding_step_strut', [0.42 * S, 0.72 * S, -0.52 * S], [0.62 * S, 0.50 * S, -0.52 * S], 0.018 * S, matTrim, { parent: fuselagePivot });
    const stepPad = makeMesh('boarding_step_pad', makeRoundedBox(0.16 * S, 0.03 * S, 0.12 * S, 0.008 * S, 1, 2.4), matChrome);
    stepPad.position.set(0.64 * S, 0.50 * S, -0.52 * S);
    fuselagePivot.add(stepPad);

    // Starboard-side pitot tube under wing
    const pitotGeo = makeTaperedTube([[-1.48 * S, L.wingRootY + 0.01 * S, L.wingRootZ + 0.10 * S], [-1.48 * S, L.wingRootY - 0.09 * S, L.wingRootZ + 0.14 * S], [-1.48 * S, L.wingRootY - 0.09 * S, L.wingRootZ + 0.44 * S]], [0.014 * S, 0.012 * S, 0.007 * S], 6, 6);
    fuselagePivot.add(makeMesh('starboard_pitot_tube', pitotGeo, matChrome));
    pitotGeo.dispose();

    // Offset dorsal VHF whip antenna
    makeStrutBetween('vhf_whip_antenna', [0.04 * S, 1.32 * S, -1.24 * S], [0.04 * S, 1.66 * S, -1.38 * S], [0.014 * S, 0.006 * S], matTrim, { parent: fuselagePivot });

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propPivot, [0, 0, 0.12 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 0.96 * S, -0.18 * S], halfExtents: [0.56 * S, 0.62 * S, 2.48 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_main_wing', type: 'box', parentNode: fuselagePivot,
        center: [0, L.wingRootY + 0.08 * S, L.wingRootZ - 0.06 * S], halfExtents: [L.wingHalfSpan + 0.08 * S, 0.16 * S, 0.68 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.66 * S, -2.26 * S], halfExtents: [0.14 * S, 0.56 * S, 0.52 * S], layer: 'vehicle'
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
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4))
        }
    });
}