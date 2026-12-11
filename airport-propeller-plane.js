// Asset: airport_propeller_plane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Features: Open-bay lofted fuselage, single-seat cockpit + telescoping bubble canopy, spinning prop, tricycle gear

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
    affordances: ['flyable_aircraft', 'openable_canopy', 'spinning_propeller'],
    sceneTags: ['airport', 'aircraft', 'propeller_plane', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airline_ivory', options: ['airline_ivory', 'coastal_rescue', 'bush_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.6, step: 0.2 },
        hasWingTipTanks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airline Ivory', values: { colorway: 'airline_ivory', accentColor: '', wingSpan: 5.6, hasWingTipTanks: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trainer', values: { colorway: 'coastal_rescue', accentColor: '', wingSpan: 4.8, hasWingTipTanks: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Range Open', values: { colorway: 'bush_expedition', accentColor: '', wingSpan: 6.6, hasWingTipTanks: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Runway', values: { colorway: 'airline_ivory', accentColor: '#00E5FF', wingSpan: 5.8, hasWingTipTanks: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Aerobatic', values: { colorway: 'coastal_rescue', accentColor: '#FF9E2C', wingSpan: 6.0, hasWingTipTanks: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_baggage_tug', 'airport_fuel_truck', 'airport_boarding_stairs'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airline_ivory', 'coastal_rescue', 'bush_expedition'], 'airline_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 4.8, 6.6, 5.6);
    const hasWingTipTanks = options.hasWingTipTanks !== undefined ? Boolean(options.hasWingTipTanks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, hasWingTipTanks, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airline_ivory: { body: '#F2F5F8', stripe: '#2458B8', cowling: '#2A3342', trim: '#2E3440', seat: '#5A3A22', prop: '#232830', tip: '#FFBE0B', light: '#FFF3C4', code: 'MY-704' },
        coastal_rescue: { body: '#FFF6E8', stripe: '#D93829', cowling: '#C93B4B', trim: '#28303D', seat: '#3A414A', prop: '#20242C', tip: '#EEF5FB', light: '#00E5FF', code: 'SAR-12' },
        bush_expedition: { body: '#E5B84B', stripe: '#2E5B3F', cowling: '#2E5B3F', trim: '#2C3138', seat: '#6B4226', prop: '#252930', tip: '#D93829', light: '#FF9E2C', code: 'EXP-88' }
    };
    const pal = PALETTES[colorway] || PALETTES.airline_ivory;
    const lightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        wingSpan: wingSpanVal * S,
        wingHalfSpan: wingSpanVal * 0.5 * S,
        zTail: -2.46 * S,
        zNose: 1.92 * S,
        bellyY: 0.72 * S,
        beltlineY: 1.42 * S,
        cockpitRearZ: -0.44 * S,
        cockpitFrontZ: 0.74 * S,
        cockpitW: 0.88 * S,
        tubDepth: 0.42 * S,
        noseHubY: 1.08 * S,
        rSpinner: 0.20 * S,
        rProp: 0.72 * S,
        wingRootY: 0.88 * S,
        wingTipY: 1.06 * S,
        wingRootZ: 0.24 * S,
        wingTipZ: 0.14 * S,
        wingRootChord: 1.24 * S,
        wingTipChord: 0.72 * S,
        rWheelMain: 0.23 * S,
        tireWMain: 0.15 * S,
        rWheelNose: 0.19 * S,
        tireWNose: 0.13 * S,
        mainGearX: 0.88 * S,
        mainGearZ: 0.16 * S,
        noseGearZ: 1.46 * S,
        rTank: 0.125 * S
    });

    const matBody = makeMat('mat_plane_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.78, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_plane_stripe', 'primary_surface', {
        color: stripeHex, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matCowling = makeMat('mat_plane_cowling', 'secondary_trim', {
        color: pal.cowling, roughness: 0.30, metalness: 0.24, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_plane_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_plane_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matProp = makeMat('mat_plane_prop', 'secondary_trim', {
        color: pal.prop, roughness: 0.34, metalness: 0.22, aoAxis: 'radial_z'
    });
    const matPropTip = makeMat('mat_plane_prop_tip', 'primary_surface', {
        color: pal.tip, roughness: 0.28, metalness: 0.10, aoAxis: 'radial_z'
    });
    const matTire = makeMat('mat_plane_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_plane_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_plane_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_plane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLandingLight = makeMat('mat_plane_landing_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_plane_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_plane_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28, nightEmissive: '#22E568', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalTailMat = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(16, h * 0.14, w - 32, h * 0.20);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.64, w - 40);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04 });

    const decalRoundelMat = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.cowling;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.15, 0, Math.PI * 2); ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airline_ivory;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_stripe) matByName.mat_plane_stripe.color.set(sx);
        if (matByName.mat_plane_cowling) matByName.mat_plane_cowling.color.set(p.cowling);
        if (matByName.mat_plane_seat) matByName.mat_plane_seat.color.set(p.seat);
        if (matByName.mat_plane_prop_tip) matByName.mat_plane_prop_tip.color.set(p.tip);
        if (matByName.mat_plane_landing_light) {
            matByName.mat_plane_landing_light.color.set(lx);
            setDayEmissive(matByName.mat_plane_landing_light, lx, 0.25);
            setNightEmissive(matByName.mat_plane_landing_light, lx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-18, 18] }
    }));

    const zSpan = L.zNose - L.zTail;
    const fZ = [
        L.zTail, -1.46 * S, L.cockpitRearZ - 0.08 * S, L.cockpitRearZ,
        L.cockpitFrontZ, L.cockpitFrontZ + 0.08 * S, 1.48 * S, L.zNose
    ];
    const fuselagePts = fZ.map(z => [0, 0, z]);
    const fuselageStations = [
        { t: (fZ[0] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.13 * S, 1.24 * S, null, 1.02 * S, 0.06 * S, { closed: true, crownY: 1.28 * S }) },
        { t: (fZ[1] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.36 * S, 1.34 * S, null, 0.86 * S, 0.22 * S, { closed: true, crownY: 1.44 * S }) },
        { t: (fZ[2] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.58 * S, L.beltlineY, null, 0.74 * S, L.cockpitW * 0.5, { closed: true, crownY: L.beltlineY + 0.14 * S }) },
        { t: (fZ[3] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.60 * S, L.beltlineY, L.beltlineY - L.tubDepth, L.bellyY, L.cockpitW * 0.5) },
        { t: (fZ[4] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.58 * S, L.beltlineY, L.beltlineY - L.tubDepth, L.bellyY, L.cockpitW * 0.5) },
        { t: (fZ[5] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.56 * S, L.beltlineY, null, 0.74 * S, L.cockpitW * 0.5, { closed: true, crownY: L.beltlineY + 0.08 * S }) },
        { t: (fZ[6] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.47 * S, 1.33 * S, null, 0.78 * S, 0.30 * S, { closed: true, crownY: 1.39 * S }) },
        { t: (fZ[7] - L.zTail) / zSpan, profile: makeFuselageCockpitSection(0.35 * S, 1.24 * S, null, 0.86 * S, 0.22 * S, { closed: true, crownY: 1.28 * S }) }
    ];
    const fuselageGeo = makeLoftSurface(fuselagePts, fuselageStations, { tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_body', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const spineGeo = makeLoftSurface(
        [[0, L.beltlineY + 0.02 * S, L.cockpitRearZ - 0.04 * S], [0, 1.39 * S, -1.26 * S], [0, 1.25 * S, -2.02 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.42 * S },
            { t: 0.52, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.28 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.06 * S, scaleY: 0.12 * S }
        ],
        { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('dorsal_spine_fairing', spineGeo, matStripe));
    spineGeo.dispose();

    const cowlGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.05 * S], [0.33 * S, 0.18 * S], [0.24 * S, 0.26 * S], [0, 0.26 * S]
    ], 18);
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowlMesh = markNamedPart(makeMesh('engine_cowling_nose', cowlGeo, matCowling));
    cowlMesh.position.set(0, L.noseHubY, L.zNose - 0.06 * S);
    fuselagePivot.add(cowlMesh);
    cowlGeo.dispose();

    const intakeMesh = makeMesh('chin_air_intake', makeRecessedPanel(0.32 * S, 0.14 * S, 0.14 * S, 0.024 * S, 0.055 * S, 0.010 * S), matTrim);
    intakeMesh.position.set(0, 0.85 * S, L.zNose + 0.01 * S);
    fuselagePivot.add(intakeMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaustGeo = makeTaperedTube([
            [sgn * 0.34 * S, 0.90 * S, 1.54 * S],
            [sgn * 0.46 * S, 0.84 * S, 1.36 * S],
            [sgn * 0.46 * S, 0.82 * S, 1.14 * S]
        ], [0.032 * S, 0.028 * S, 0.026 * S], 10, 8);
        fuselagePivot.add(makeMesh(`engine_exhaust_${tag}`, exhaustGeo, matDarkMetal));
        exhaustGeo.dispose();

        const stripeBar = makeMesh(`fuselage_cheatline_${tag}`, makeRoundedBox(0.035 * S, 0.075 * S, 2.86 * S, 0.008 * S, 1, 2.4), matStripe);
        stripeBar.position.set(sgn * 0.47 * S, 1.09 * S, -0.32 * S);
        stripeBar.rotation.y = sgn * -0.105;
        fuselagePivot.add(stripeBar);
    }

    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.noseHubY, L.zNose + 0.18 * S], {
        role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([
        [0, 0], [L.rSpinner, 0], [L.rSpinner * 0.92, 0.12 * S], [L.rSpinner * 0.52, 0.26 * S], [0, 0.34 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    propellerPivot.add(makeMesh('prop_spinner_cone', spinnerGeo, matStripe));
    spinnerGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0, 0.05 * S, 0], [0, L.rProp * 0.45, 0], [0, L.rProp * 0.86, 0], [0, L.rProp, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.068 * S, twistDeg: 32 },
            { t: 0.45, profile: 'airfoil', thickness: 0.024 * S, chord: 0.135 * S, twistDeg: 22 },
            { t: 0.86, profile: 'airfoil', thickness: 0.015 * S, chord: 0.115 * S, twistDeg: 14 },
            { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.055 * S, twistDeg: 10 }
        ],
        { tubularSeg: 10, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const bladeTipGeo = makeRoundedBox(0.095 * S, 0.09 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const bGroup = new THREE.Group();
        bGroup.rotation.z = ang;
        bGroup.add(makeMesh(`prop_blade_${i + 1}`, bladeGeo, matProp));
        const tipCap = makeMesh(`prop_blade_tip_${i + 1}`, bladeTipGeo, matPropTip);
        tipCap.position.set(0, L.rProp * 0.90, 0);
        bGroup.add(tipCap);
        propellerPivot.add(bGroup);
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    const cockpit = buildAircraftCockpit('prop_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, { trim: matTrim, tub: matDarkMetal, interior: matTrim, seat: matSeat, dark: matDarkMetal, accent: matStripe, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('prop_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matDarkMetal, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const wingDihedralRad = Math.atan2(L.wingTipY - L.wingRootY, L.wingHalfSpan - 0.42 * S);
    let leftWingMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPts = [
            [sgn * 0.36 * S, L.wingRootY, L.wingRootZ],
            [sgn * (L.wingHalfSpan * 0.56), (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
            [sgn * L.wingHalfSpan, L.wingTipY, L.wingTipZ]
        ];
        const wGeo = makeLoftSurface(wPts, [
            { t: 0, profile: 'airfoil', thickness: 0.20 * S, chord: L.wingRootChord },
            { t: 0.55, profile: 'airfoil', thickness: 0.15 * S, chord: (L.wingRootChord + L.wingTipChord) * 0.5 },
            { t: 1.0, profile: 'airfoil', thickness: 0.105 * S, chord: L.wingTipChord }
        ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${tag}`, wGeo, matBody));
        fuselagePivot.add(wingMesh);
        if (sgn > 0) leftWingMesh = wingMesh;
        wGeo.dispose();

        const rootFairing = makeMesh(`wing_root_fairing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 1.32 * S, 0.045 * S, 2, 2.4)), matStripe);
        rootFairing.position.set(sgn * 0.52 * S, L.wingRootY + 0.02 * S, L.wingRootZ);
        fuselagePivot.add(rootFairing);

        const ailMidX = sgn * (L.wingHalfSpan * 0.72);
        const ailU = (Math.abs(ailMidX) - 0.36 * S) / (L.wingHalfSpan - 0.36 * S);
        const ailY = L.wingRootY + (L.wingTipY - L.wingRootY) * ailU;
        const ailZ = L.wingRootZ + (L.wingTipZ - L.wingRootZ) * ailU - (L.wingRootChord + (L.wingTipChord - L.wingRootChord) * ailU) * 0.44;
        const ailSpan = L.wingHalfSpan * 0.36;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${tag}_pivot`, fuselagePivot, [ailMidX, ailY, ailZ], {
            role: 'control_surface', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${tag}_offset`, { rot: [0, 0, sgn * wingDihedralRad] });
        const ailBlade = makeMesh(`aileron_blade_${tag}`, makeRoundedBox(ailSpan, 0.052 * S, 0.20 * S, 0.014 * S, 2, 2.5), matStripe);
        ailBlade.position.set(0, 0, -0.09 * S);
        ailOffset.add(ailBlade);
        for (const hOff of [-0.32, 0.32]) {
            makeStrutBetween(`aileron_hinge_${tag}_${hOff > 0 ? 'o' : 'i'}`, [ailMidX + sgn * hOff * ailSpan, ailY, ailZ + 0.07 * S], [ailMidX + sgn * hOff * ailSpan, ailY, ailZ - 0.03 * S], 0.016 * S, matDarkMetal, { parent: fuselagePivot });
        }

        const landX = sgn * (L.wingHalfSpan * 0.42);
        const landU = (Math.abs(landX) - 0.36 * S) / (L.wingHalfSpan - 0.36 * S);
        const landY = L.wingRootY + (L.wingTipY - L.wingRootY) * landU;
        const landZ = L.wingRootZ + (L.wingTipZ - L.wingRootZ) * landU + (L.wingRootChord + (L.wingTipChord - L.wingRootChord) * landU) * 0.46;
        const landBezel = makeMesh(`wing_light_bezel_${tag}`, makeRoundedBox(0.20 * S, 0.085 * S, 0.07 * S, 0.014 * S, 1, 2.5), matTrim);
        landBezel.position.set(landX, landY, landZ);
        const landLens = makeMesh(`wing_light_lens_${tag}`, makeRoundedBox(0.15 * S, 0.055 * S, 0.035 * S, 0.010 * S, 1, 2.6), matLandingLight, false);
        landLens.position.set(landX, landY, landZ + 0.025 * S);
        fuselagePivot.add(landBezel, landLens);

        if (hasWingTipTanks) {
            const tankGeo = makeLatheProfile([
                [0, -0.56 * S], [L.rTank * 0.55, -0.44 * S], [L.rTank, -0.18 * S],
                [L.rTank, 0.24 * S], [L.rTank * 0.65, 0.48 * S], [0, 0.58 * S]
            ], 14);
            tankGeo.rotateX(Math.PI * 0.5);
            const tank = makeMesh(`wingtip_tank_${tag}`, tankGeo, matStripe);
            tank.position.set(sgn * (L.wingHalfSpan + 0.04 * S), L.wingTipY, L.wingTipZ + 0.04 * S);
            fuselagePivot.add(tank);
            tankGeo.dispose();
        }

        const navMat = sgn > 0 ? matNavRed : matNavGreen;
        const navX = sgn * (L.wingHalfSpan + (hasWingTipTanks ? L.rTank + 0.045 * S : 0.02 * S));
        const navLamp = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.055 * S, 0.052 * S, 0.11 * S, 0.016 * S, 1, 2.5), navMat, false);
        navLamp.position.set(navX, L.wingTipY + 0.01 * S, L.wingTipZ + 0.14 * S);
        fuselagePivot.add(navLamp);
    }

    if (leftWingMesh) {
        mountSurfaceDecal('decal_wing_roundel_l', leftWingMesh, decalRoundelMat, [0.52 * S, 0.52 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0.35 * S, 0.02 * S], conformToSurface: 'auto'
        });
    }

    if (hasWingTipTanks) {
        const bellyPod = makeMesh('belly_cargo_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 1.56 * S, 0.08 * S, 2, 2.4)), matCowling);
        bellyPod.position.set(0, L.bellyY - 0.11 * S, -0.26 * S);
        fuselagePivot.add(bellyPod);
        for (const pz of [-0.68 * S, 0.16 * S]) {
            makeStrutBetween(`belly_pod_pylon_${pz > 0 ? 'f' : 'r'}`, [0, L.bellyY + 0.04 * S, pz], [0, L.bellyY - 0.08 * S, pz], 0.032 * S, matDarkMetal, { parent: fuselagePivot });
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hStabGeo = makeLoftSurface(
            [[sgn * 0.10 * S, 1.15 * S, -2.14 * S], [sgn * 1.16 * S, 1.16 * S, -2.28 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.64 * S },
                { t: 1, profile: 'airfoil', thickness: 0.062 * S, chord: 0.40 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${tag}`, hStabGeo, matBody));
        hStabGeo.dispose();
    }

    const finGeo = makeLoftSurface(
        [[0, 1.16 * S, -2.06 * S], [0, 2.34 * S, -2.36 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.86 * S },
            { t: 1, profile: 'airfoil', thickness: 0.075 * S, chord: 0.48 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`decal_fin_code_${face === '+x' ? 'l' : 'r'}`, finMesh, decalTailMat, [0.36 * S, 0.18 * S], {
            face, surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto'
        });
    }

    const tailBeacon = makeMesh('tail_beacon_light', makeRoundedBox(0.06 * S, 0.07 * S, 0.10 * S, 0.02 * S, 1, 2.5), matNavRed, false);
    tailBeacon.position.set(0, 2.38 * S, -2.36 * S);
    fuselagePivot.add(tailBeacon);

    const rudderSweepRad = Math.atan2(-0.14 * S, 1.12 * S);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 1.74 * S, -2.52 * S], {
        role: 'control_surface', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-rudderSweepRad, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.068 * S, 1.06 * S, 0.24 * S, 0.018 * S, 2, 2.5), matStripe);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderOffset.add(rudderBlade);
    for (const ry of [1.38 * S, 2.08 * S]) {
        makeStrutBetween(`rudder_hinge_${ry > 1.7 * S ? 't' : 'b'}`, [0, ry, -2.42 * S], [0, ry, -2.54 * S], 0.016 * S, matDarkMetal, { parent: fuselagePivot });
    }

    const noseGearPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.04 * S, L.noseGearZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 82] }
    }));
    const noseDropY = L.rWheelNose - (L.bellyY + 0.04 * S);
    makeStrutBetween('nose_gear_strut', [0, 0.02 * S, 0], [0, noseDropY + 0.16 * S, 0], [0.036 * S, 0.028 * S], matChrome, { parent: noseGearPivot });
    makeStrutBetween('nose_gear_drag_brace', [0, -0.02 * S, -0.20 * S], [0, noseDropY + 0.24 * S, 0], 0.020 * S, matDarkMetal, { parent: noseGearPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_fork_${sgn > 0 ? 'l' : 'r'}`, [0, noseDropY + 0.16 * S, 0], [sgn * (L.tireWNose * 0.68), noseDropY, 0], 0.018 * S, matDarkMetal, { parent: noseGearPivot });
    }
    makeStrutBetween('nose_gear_axle', [-L.tireWNose * 0.72, noseDropY, 0], [L.tireWNose * 0.72, noseDropY, 0], 0.022 * S, matChrome, { parent: noseGearPivot });
    const noseWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', noseGearPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', noseWheelPivot, {
        scale: S, wheelR: L.rWheelNose, tireW: L.tireWNose, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matStripe });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gAnchorY = L.wingRootY + 0.02 * S;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, gAnchorY, L.mainGearZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 80] }
        }));
        const mainDropY = L.rWheelMain - gAnchorY;
        const wheelOffX = sgn * 0.10 * S;
        makeStrutBetween(`main_gear_strut_${side}`, [0, 0.04 * S, 0], [0, mainDropY + 0.02 * S, 0], [0.042 * S, 0.032 * S], matChrome, { parent: gearPivot });
        makeStrutBetween(`main_gear_brace_${side}`, [-sgn * 0.24 * S, -0.02 * S, -0.06 * S], [0, mainDropY + 0.22 * S, 0], 0.022 * S, matDarkMetal, { parent: gearPivot });
        makeStrutBetween(`main_gear_axle_${side}`, [0, mainDropY, 0], [wheelOffX + sgn * (L.tireWMain * 0.42), mainDropY, 0], 0.026 * S, matDarkMetal, { parent: gearPivot });
        const wheelFairing = makeMesh(`main_gear_collar_${side}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.4), matCowling);
        wheelFairing.position.set(0, -0.06 * S, 0);
        gearPivot.add(wheelFairing);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [wheelOffX, mainDropY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matStripe });
    }

    const vhfAntenna = makeMesh('vhf_blade_antenna', makeRoundedBox(0.024 * S, 0.26 * S, 0.10 * S, 0.006 * S, 1, 2.4), matTrim);
    vhfAntenna.position.set(0.04 * S, 1.54 * S, -1.06 * S);
    vhfAntenna.rotation.x = -0.26;
    const pitotTube = makeStrutBetween('pitot_tube_l', [1.46 * S, 0.90 * S, 0.68 * S], [1.46 * S, 0.90 * S, 1.04 * S], [0.014 * S, 0.008 * S], matChrome, { parent: fuselagePivot });
    const boardingStep = makeMesh('boarding_step_r', makeRoundedBox(0.16 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    boardingStep.position.set(-0.56 * S, 0.72 * S, -0.58 * S);
    const baggageHatch = makeMesh('baggage_hatch_r', makeRecessedPanel(0.04 * S, 0.30 * S, 0.42 * S, 0.02 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    baggageHatch.position.set(-0.51 * S, 1.08 * S, -0.84 * S);
    fuselagePivot.add(vhfAntenna, boardingStep, baggageHatch);
    void pitotTube;

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propellerPivot, [0, 0, 0.26 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [L.wingHalfSpan * 0.54, (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
        halfExtents: [L.wingHalfSpan * 0.48, 0.11 * S, L.wingRootChord * 0.46],
        rot: [0, 0, wingDihedralRad]
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [-L.wingHalfSpan * 0.54, (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
        halfExtents: [L.wingHalfSpan * 0.48, 0.11 * S, L.wingRootChord * 0.46],
        rot: [0, 0, -wingDihedralRad]
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, 1.75 * S, -2.24 * S],
        halfExtents: [0.10 * S, 0.60 * S, 0.42 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wingSpan: Number(L.wingSpan.toFixed(4)), wheelRadius: Number(L.rWheelMain.toFixed(4)) }
    });
}