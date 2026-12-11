// Asset: bush_float_seaplane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | High-Wing Amphibious Floatplane
// Primary: Open-bay lofted fuselage, high airfoil wing, twin stepped pontoons, radial engine & 3-blade prop

export const meta = {
    id: 'bush_float_seaplane',
    name: 'Bush Float Seaplane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'amphibious_floats'],
    sceneTags: ['aircraft', 'seaplane', 'floatplane', 'airport_port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'island_rescue', options: ['island_rescue', 'arctic_bush', 'pacific_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.2, min: 5.4, max: 7.2, step: 0.3 },
        hasCargoPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Island Rescue', values: { colorway: 'island_rescue', accentColor: '', wingSpan: 6.2, hasCargoPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Vintage', values: { colorway: 'pacific_vintage', accentColor: '', wingSpan: 5.4, hasCargoPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Arctic Bush Open', values: { colorway: 'arctic_bush', accentColor: '', wingSpan: 7.2, hasCargoPods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'island_rescue', accentColor: '#00E5FF', wingSpan: 6.5, hasCargoPods: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Touring', values: { colorway: 'pacific_vintage', accentColor: '#FF9E2C', wingSpan: 6.6, hasCargoPods: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_pier', 'airport_control_tower', 'coast_guard_rescue_boat', 'bush_pilot_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['island_rescue', 'arctic_bush', 'pacific_vintage'], 'island_rescue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 5.4, 7.2, 6.2);
    const hasCargoPods = options.hasCargoPods !== undefined ? Boolean(options.hasCargoPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasCargoPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        island_rescue: { body: '#F4F7FA', stripe: '#D93B3B', floatMain: '#E8EEF4', floatBottom: '#2B3440', trim: '#252B33', brass: '#D4A24C', leather: '#6B4226', light: '#FF9E2C', code: 'MY-07' },
        arctic_bush: { body: '#EEF5FB', stripe: '#E86A17', floatMain: '#DDE6F0', floatBottom: '#222A36', trim: '#202630', brass: '#C49A45', leather: '#5A3620', light: '#00E5FF', code: 'AR-42' },
        pacific_vintage: { body: '#2F6FD6', stripe: '#F4C430', floatMain: '#E9EEF2', floatBottom: '#243042', trim: '#262C36', brass: '#D4A24C', leather: '#784828', light: '#FF9E2C', code: 'PC-19' }
    };
    const pal = PALETTES[colorway] || PALETTES.island_rescue;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wingSpan: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        fuselageLen: 4.90 * S,
        bellyY: 1.06 * S,
        beltlineY: 1.68 * S,
        cockpitFloorY: 1.24 * S,
        cockpitRearZ: -0.18 * S,
        cockpitFrontZ: 1.14 * S,
        cockpitW: 0.90 * S,
        cockpitHalfW: 0.45 * S,
        fuselageHalfW: 0.62 * S,
        wingY: 1.98 * S,
        wingZ: -0.46 * S,
        wingRootChord: 1.12 * S,
        wingTipChord: 0.76 * S,
        floatSpanX: 0.88 * S,
        floatKeelY: 0.14 * S,
        floatDeckY: 0.54 * S,
        floatHalfW: 0.25 * S,
        floatFrontZ: 1.88 * S,
        floatRearZ: -1.68 * S,
        rWheel: 0.18 * S,
        tireW: 0.13 * S,
        rFrontWheel: 0.13 * S,
        frontTireW: 0.10 * S,
        mainWheelZ: -0.24 * S,
        frontWheelZ: 1.46 * S,
        cowlZ: 2.02 * S,
        propZ: 2.40 * S,
        propY: 1.44 * S,
        rCowl: 0.42 * S,
        tailZ: -2.22 * S,
        finBaseY: 1.56 * S,
        finTopY: 2.74 * S,
        hStabY: 1.76 * S,
        hStabHalfSpan: 1.08 * S,
        hasCargoPods
    });

    const matBody = makeMat('mat_seaplane_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24,
        metalness: 0.14, hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_seaplane_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matFloat = makeMat('mat_seaplane_float', 'primary_surface', {
        color: pal.floatMain, roughness: 0.28, metalness: 0.18, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matHull = makeMat('mat_seaplane_hull', 'secondary_trim', {
        color: pal.floatBottom, roughness: 0.52, metalness: 0.12
    });
    const matTrim = makeMat('mat_seaplane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08
    });
    const matMetal = makeMat('mat_seaplane_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_seaplane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_seaplane_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_seaplane_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matTire = makeMat('mat_seaplane_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_seaplane_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_seaplane_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_seaplane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLandingLight = makeMat('mat_seaplane_landing_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.7 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_seaplane_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_seaplane_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_seaplane_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.12, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_seaplane_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.34, w, h * 0.24);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, h * 0.62, w, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.46, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.08 });

    const decalTailMat = makeCanvasDecal('decal_seaplane_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fillStyle = pal.stripe;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.fillStyle = pal.brass;
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.island_rescue;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_seaplane_body) matByName.mat_seaplane_body.color.set(p.body);
        if (matByName.mat_seaplane_stripe) matByName.mat_seaplane_stripe.color.set(p.stripe);
        if (matByName.mat_seaplane_float) matByName.mat_seaplane_float.color.set(p.floatMain);
        if (matByName.mat_seaplane_hull) matByName.mat_seaplane_hull.color.set(p.floatBottom);
        if (matByName.mat_seaplane_brass) matByName.mat_seaplane_brass.color.set(p.brass);
        if (matByName.mat_seaplane_leather) matByName.mat_seaplane_leather.color.set(p.leather);
        if (matByName.mat_seaplane_beacon) {
            matByName.mat_seaplane_beacon.color.set(lx);
            setDayEmissive(matByName.mat_seaplane_beacon, lx, 0.30);
            setNightEmissive(matByName.mat_seaplane_beacon, lx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    // 1. Open-Bay Fuselage (identical 10-vertex topology across all stations)
    const fPts = [
        [0, 0, -2.56 * S],
        [0, 0, -1.72 * S],
        [0, 0, -0.78 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 1.66 * S],
        [0, 0, L.cowlZ]
    ];
    const fStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.11 * S, 1.64 * S, null, 1.44 * S, 0.06 * S, { closed: true, crownY: 1.70 * S }) },
        { t: 0.18, profile: makeFuselageCockpitSection(0.32 * S, 1.66 * S, null, 1.24 * S, 0.20 * S, { closed: true, crownY: 1.78 * S }) },
        { t: 0.39, profile: makeFuselageCockpitSection(0.54 * S, 1.68 * S, null, 1.10 * S, 0.38 * S, { closed: true, crownY: 1.84 * S }) },
        { t: 0.50, profile: makeFuselageCockpitSection(0.60 * S, L.beltlineY, null, 1.07 * S, L.cockpitHalfW, { closed: true, crownY: 1.84 * S }) },
        { t: 0.52, profile: makeFuselageCockpitSection(L.fuselageHalfW, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW, { chineY: 1.32 * S }) },
        { t: 0.66, profile: makeFuselageCockpitSection(0.64 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitHalfW, { chineY: 1.30 * S }) },
        { t: 0.81, profile: makeFuselageCockpitSection(0.59 * S, L.beltlineY, L.cockpitFloorY, 1.08 * S, 0.43 * S, { chineY: 1.32 * S }) },
        { t: 0.83, profile: makeFuselageCockpitSection(0.57 * S, 1.66 * S, null, 1.10 * S, 0.42 * S, { closed: true, crownY: 1.78 * S }) },
        { t: 0.92, profile: makeFuselageCockpitSection(0.49 * S, 1.60 * S, null, 1.14 * S, 0.34 * S, { closed: true, crownY: 1.72 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.41 * S, 1.54 * S, null, 1.20 * S, 0.26 * S, { closed: true, crownY: 1.64 * S }) }
    ];
    const fuselageGeo = makeLoftSurface(fPts, fStations, {
        tubularSeg: lodSeg(26, 16), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('seaplane_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    // Ventral keel strake under fuselage belly
    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 2.55 * S, 0.024 * S, 2, 2.4));
    const keelMesh = makeMesh('fuselage_ventral_keel', keelGeo, matStripe);
    keelMesh.position.set(0, L.bellyY - 0.02 * S, 0.18 * S);
    fuselagePivot.add(keelMesh);
    keelGeo.dispose();

    // 2. Single-Seat Aircraft Cockpit + Hinged Canopy + Telescoping Piston
    const cockpit = buildAircraftCockpit('seaplane', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.beltlineY - L.cockpitFloorY, hudColor: lightHex
    }, { trim: matTrim, seat: matLeather, accent: matStripe, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('seaplane_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matStripe, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.18 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 3. Radial Engine Cowling, Cylinders, Exhaust Stacks & 3-Blade Spinning Propeller
    const cowlGeo = makeLatheProfile([
        [0, 0], [L.rCowl * 0.98, 0.01 * S], [L.rCowl * 1.04, 0.12 * S],
        [L.rCowl * 1.00, 0.28 * S], [L.rCowl * 0.86, 0.36 * S],
        [L.rCowl * 0.66, 0.36 * S], [L.rCowl * 0.62, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(18, 12));
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowlMesh = markNamedPart(makeMesh('engine_cowling', cowlGeo, matStripe));
    cowlMesh.position.set(0, L.propY, L.cowlZ - 0.04 * S);
    fuselagePivot.add(cowlMesh);
    cowlGeo.dispose();

    const cowlRingGeo = new THREE.TorusGeometry(L.rCowl * 0.80, 0.024 * S, 6, lodSeg(16, 10));
    const cowlRing = makeMesh('engine_cowl_lip', cowlRingGeo, matBrass);
    cowlRing.position.set(0, L.propY, L.cowlZ + 0.31 * S);
    fuselagePivot.add(cowlRing);
    cowlRingGeo.dispose();

    const cylGeo = makeRoundedBox(0.08 * S, 0.20 * S, 0.10 * S, 0.016 * S, 1, 2.4);
    for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        const cyl = makeMesh(`radial_cylinder_${i + 1}`, cylGeo, matMetal);
        cyl.position.set(Math.sin(ang) * 0.22 * S, L.propY + Math.cos(ang) * 0.22 * S, L.cowlZ + 0.25 * S);
        cyl.rotation.z = -ang;
        fuselagePivot.add(cyl);
    }
    cylGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhGeo = makeTaperedTube([
            [sgn * 0.36 * S, L.propY - 0.12 * S, L.cowlZ + 0.08 * S],
            [sgn * 0.48 * S, L.propY - 0.16 * S, L.cowlZ - 0.18 * S],
            [sgn * 0.54 * S, L.propY - 0.18 * S, L.cowlZ - 0.58 * S]
        ], [0.034 * S, 0.032 * S, 0.028 * S], 10, 8);
        fuselagePivot.add(makeMesh(`engine_exhaust_${tag}`, exhGeo, matTrim));
        exhGeo.dispose();
    }

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.propY, L.propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([
        [0, -0.06 * S], [0.14 * S, -0.05 * S], [0.13 * S, 0.04 * S],
        [0.08 * S, 0.15 * S], [0.025 * S, 0.22 * S], [0, 0.24 * S]
    ], lodSeg(14, 10));
    spinnerGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_spinner', spinnerGeo, matChrome));
    spinnerGeo.dispose();

    const bladeGeo = makeLoftSurface([
        [0, 0.06 * S, 0], [0, 0.42 * S, 0], [0, 0.78 * S, 0], [0, 0.92 * S, 0]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.09 * S, twistDeg: 28 },
        { t: 0.42, profile: 'airfoil', thickness: 0.026 * S, chord: 0.14 * S, twistDeg: 22 },
        { t: 0.85, profile: 'airfoil', thickness: 0.018 * S, chord: 0.11 * S, twistDeg: 14 },
        { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.05 * S, twistDeg: 10 }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });
    const tipGeo = makeRoundedBox(0.095 * S, 0.09 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    for (let b = 0; b < 3; b++) {
        const bWrap = makeGroup(`prop_blade_wrap_${b + 1}`);
        bWrap.rotation.z = (b / 3) * Math.PI * 2;
        bWrap.add(makeMesh(`prop_blade_${b + 1}`, bladeGeo, matTrim));
        const tip = makeMesh(`prop_blade_tip_${b + 1}`, tipGeo, matBrass);
        tip.position.set(0, 0.86 * S, 0);
        tip.rotation.y = 0.22;
        bWrap.add(tip);
        propPivot.add(bWrap);
    }
    bladeGeo.dispose();
    tipGeo.dispose();

    // 4. Dorsal Wing-Root Pylon + High Airfoil Wings + Ailerons + Struts
    const spineGeo = makeLoftSurface([
        [0, L.beltlineY + 0.02 * S, -1.52 * S],
        [0, L.wingY - 0.06 * S, -0.82 * S],
        [0, L.wingY - 0.05 * S, -0.18 * S],
        [0, L.beltlineY + 0.04 * S, L.cockpitRearZ + 0.04 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.20 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.42 * S },
        { t: 0.80, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.42 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.30 * S }
    ], { tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_wing_pylon', spineGeo, matBody)));
    spineGeo.dispose();

    const wingMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dihedralY = 0.14 * S;
        const wGeo = makeLoftSurface([
            [sgn * 0.06 * S, L.wingY, L.wingZ],
            [sgn * (L.halfSpan * 0.48), L.wingY + dihedralY * 0.48, L.wingZ - 0.04 * S],
            [sgn * L.halfSpan, L.wingY + dihedralY, L.wingZ - 0.10 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.17 * S, chord: L.wingRootChord },
            { t: 0.5, profile: 'airfoil', thickness: 0.14 * S, chord: (L.wingRootChord + L.wingTipChord) * 0.5 },
            { t: 1.0, profile: 'airfoil', thickness: 0.095 * S, chord: L.wingTipChord }
        ], { tubularSeg: lodSeg(14, 10), radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const wMesh = markNamedPart(makeMesh(`wing_${side}`, wGeo, matBody));
        fuselagePivot.add(wMesh);
        wingMeshes[side] = wMesh;
        wGeo.dispose();

        // Wingtip fairing + aviation navigation light
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, L.wingTipChord * 0.96, 0.032 * S, 2, 2.4));
        const tipCap = makeMesh(`wingtip_cap_${side}`, tipCapGeo, matStripe);
        tipCap.position.set(sgn * (L.halfSpan + 0.04 * S), L.wingY + dihedralY, L.wingZ - 0.10 * S);
        fuselagePivot.add(tipCap);
        tipCapGeo.dispose();

        const navLensGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.12 * S, 0.018 * S, 1, 2.6);
        const navLens = makeMesh(`wingtip_nav_light_${side}`, navLensGeo, side === 'l' ? matNavRed : matNavGreen, false);
        navLens.position.set(sgn * (L.halfSpan + 0.095 * S), L.wingY + dihedralY + 0.01 * S, L.wingZ + 0.18 * S);
        fuselagePivot.add(navLens);
        navLensGeo.dispose();

        // Articulated Aileron on outboard trailing edge
        const ailX = sgn * (L.halfSpan * 0.68);
        const ailY = L.wingY + dihedralY * 0.68 - 0.01 * S;
        const ailZ = L.wingZ - 0.07 * S - L.wingTipChord * 0.52;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const ailGeo = makeRoundedBox(L.halfSpan * 0.42, 0.045 * S, 0.18 * S, 0.010 * S, 1, 2.6);
        const ailMesh = makeMesh(`aileron_blade_${side}`, ailGeo, matStripe);
        ailMesh.position.set(0, 0, -0.08 * S);
        ailPivot.add(ailMesh);
        ailGeo.dispose();

        // Twin V-Bracing Wing Struts (fuselage chine -> mid-wing underside)
        const strutMidX = sgn * (L.halfSpan * 0.44);
        const strutMidY = L.wingY + dihedralY * 0.44 - 0.04 * S;
        makeStrutBetween(`wing_strut_fwd_${side}`, [sgn * 0.52 * S, L.bellyY + 0.12 * S, 0.10 * S], [strutMidX, strutMidY, L.wingZ + 0.16 * S], 0.028 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`wing_strut_aft_${side}`, [sgn * 0.52 * S, L.bellyY + 0.12 * S, -0.34 * S], [strutMidX, strutMidY, L.wingZ - 0.22 * S], 0.024 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });

        // Optional Underwing Rescue/Supply Cargo Pods (structure knob)
        if (L.hasCargoPods) {
            const podX = sgn * (L.halfSpan * 0.44);
            const podY = L.wingY + dihedralY * 0.44 - 0.26 * S;
            const podZ = L.wingZ + 0.02 * S;
            const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.24 * S, 0.46 * S, 0.012 * S, 1, 2.4));
            const pylon = makeMesh(`cargo_pylon_${side}`, pylonGeo, matTrim);
            pylon.position.set(podX, podY + 0.14 * S, podZ);
            fuselagePivot.add(pylon);
            pylonGeo.dispose();

            const podGeo = makeLatheProfile([
                [0, -0.58 * S], [0.09 * S, -0.50 * S], [0.13 * S, -0.22 * S],
                [0.13 * S, 0.26 * S], [0.09 * S, 0.48 * S], [0, 0.56 * S]
            ], 12);
            podGeo.rotateX(Math.PI * 0.5);
            const podMesh = makeMesh(`cargo_pod_${side}`, podGeo, matStripe);
            podMesh.position.set(podX, podY, podZ);
            fuselagePivot.add(podMesh);
            podGeo.dispose();

            const bandGeo = new THREE.TorusGeometry(0.132 * S, 0.014 * S, 6, 12);
            for (const bz of [-0.18 * S, 0.18 * S]) {
                const band = makeMesh(`cargo_pod_band_${side}_${bz > 0 ? 'f' : 'r'}`, bandGeo, matBrass);
                band.position.set(podX, podY, podZ + bz);
                fuselagePivot.add(band);
            }
            bandGeo.dispose();
        }
    }

    // 5. Twin Stepped Pontoon Floats, N-Struts, Cross-Spreader Bars, Water Rudders & Amphibious Wheels
    const floatMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fx = sgn * L.floatSpanX;
        const floatPts = [
            [fx, 0, L.floatRearZ],
            [fx, 0, -0.22 * S],
            [fx, 0, -0.10 * S],
            [fx, 0, 0.92 * S],
            [fx, 0, 1.56 * S],
            [fx, 0, L.floatFrontZ]
        ];
        const floatStations = [
            { t: 0.00, profile: makeFuselageCockpitSection(0.06 * S, 0.50 * S, null, 0.34 * S, 0.03 * S, { closed: true, crownY: 0.52 * S }) },
            { t: 0.41, profile: makeFuselageCockpitSection(0.22 * S, L.floatDeckY, null, 0.21 * S, 0.12 * S, { closed: true, crownY: L.floatDeckY + 0.03 * S }) },
            { t: 0.45, profile: makeFuselageCockpitSection(L.floatHalfW, L.floatDeckY, null, L.floatKeelY, 0.14 * S, { closed: true, crownY: L.floatDeckY + 0.04 * S }) },
            { t: 0.73, profile: makeFuselageCockpitSection(L.floatHalfW, L.floatDeckY, null, L.floatKeelY, 0.14 * S, { closed: true, crownY: L.floatDeckY + 0.04 * S }) },
            { t: 0.91, profile: makeFuselageCockpitSection(0.16 * S, 0.52 * S, null, 0.20 * S, 0.08 * S, { closed: true, crownY: 0.54 * S }) },
            { t: 1.00, profile: makeFuselageCockpitSection(0.03 * S, 0.48 * S, null, 0.36 * S, 0.01 * S, { closed: true, crownY: 0.50 * S }) }
        ];
        const floatGeo = makeLoftSurface(floatPts, floatStations, {
            tubularSeg: lodSeg(20, 14), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const floatMesh = markNamedPart(makeMesh(`pontoon_float_${side}`, floatGeo, matFloat));
        fuselagePivot.add(floatMesh);
        floatMeshes[side] = floatMesh;
        floatGeo.dispose();

        // Dark anti-fouling lower keel bumper strip along float underside
        const keelPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 1.85 * S, 0.012 * S, 1, 2.4));
        const keelPad = makeMesh(`float_keel_bumper_${side}`, keelPadGeo, matHull);
        keelPad.position.set(fx, L.floatKeelY + 0.01 * S, 0.62 * S);
        fuselagePivot.add(keelPad);
        keelPadGeo.dispose();

        // Non-slip walk tread on top of each float
        const treadGeo = makeRoundedBox(0.18 * S, 0.018 * S, 1.56 * S, 0.006 * S, 1, 2.6);
        const tread = makeMesh(`float_walk_tread_${side}`, treadGeo, matTrim);
        tread.position.set(fx, L.floatDeckY + 0.038 * S, 0.36 * S);
        fuselagePivot.add(tread);
        treadGeo.dispose();

        // Heavy N-struts connecting fuselage belly to pontoon deck
        makeStrutBetween(`float_strut_fwd_${side}`, [sgn * 0.44 * S, L.bellyY + 0.08 * S, 0.92 * S], [fx, L.floatDeckY - 0.02 * S, 0.96 * S], 0.036 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`float_strut_aft_${side}`, [sgn * 0.44 * S, L.bellyY + 0.08 * S, -0.32 * S], [fx, L.floatDeckY - 0.02 * S, -0.36 * S], 0.036 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`float_strut_diag_${side}`, [sgn * 0.44 * S, L.bellyY + 0.08 * S, 0.88 * S], [fx, L.floatDeckY - 0.02 * S, -0.32 * S], 0.024 * S, matMetal, { embed: 0.04 * S, parent: fuselagePivot });

        // Stern Water Rudder
        const wRudPivot = markNamedPart(mountPivotAtLocal(`water_rudder_${side}_pivot`, fuselagePivot, [fx, 0.38 * S, L.floatRearZ - 0.02 * S], {
            role: 'water_rudder', axes: ['y'], limitsDeg: { y: [-30, 30] }
        }));
        const wRudGeo = makeRoundedBox(0.028 * S, 0.24 * S, 0.20 * S, 0.008 * S, 1, 2.5);
        const wRud = makeMesh(`water_rudder_blade_${side}`, wRudGeo, matStripe);
        wRud.position.set(0, -0.06 * S, -0.10 * S);
        wRudPivot.add(wRud);
        wRudGeo.dispose();

        // Amphibious Main Wheel (mid-float, fork-mounted outside keel so zero clipping)
        const mainGearPivot = markNamedPart(mountPivotAtLocal(`gear_r${side}_pivot`, fuselagePivot, [fx, 0.34 * S, L.mainWheelZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [-85, 0] }
        }));
        makeStrutBetween(`main_gear_fork_in_${side}`, [-sgn * 0.09 * S, 0.02 * S, 0], [-sgn * 0.09 * S, L.rWheel - 0.34 * S, 0], 0.020 * S, matChrome, { embed: 0.02 * S, parent: mainGearPivot });
        makeStrutBetween(`main_gear_fork_out_${side}`, [sgn * 0.09 * S, 0.02 * S, 0], [sgn * 0.09 * S, L.rWheel - 0.34 * S, 0], 0.020 * S, matChrome, { embed: 0.02 * S, parent: mainGearPivot });
        makeStrutBetween(`main_gear_axle_${side}`, [-0.10 * S, L.rWheel - 0.34 * S, 0], [0.10 * S, L.rWheel - 0.34 * S, 0], 0.018 * S, matMetal, { parent: mainGearPivot });
        const mainWheelPivot = mountPivotAtLocal(`wheel_r${side}_pivot`, mainGearPivot, [0, L.rWheel - 0.34 * S, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_r${side}`, mainWheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matStripe
        });

        // Amphibious Bow Caster Wheel (front of float)
        const frontGearPivot = markNamedPart(mountPivotAtLocal(`gear_f${side}_pivot`, fuselagePivot, [fx, 0.30 * S, L.frontWheelZ], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [-80, 0] }
        }));
        makeStrutBetween(`front_gear_fork_in_${side}`, [-sgn * 0.07 * S, 0.02 * S, 0], [-sgn * 0.07 * S, L.rFrontWheel - 0.30 * S, 0], 0.016 * S, matChrome, { embed: 0.02 * S, parent: frontGearPivot });
        makeStrutBetween(`front_gear_fork_out_${side}`, [sgn * 0.07 * S, 0.02 * S, 0], [sgn * 0.07 * S, L.rFrontWheel - 0.30 * S, 0], 0.016 * S, matChrome, { embed: 0.02 * S, parent: frontGearPivot });
        makeStrutBetween(`front_gear_axle_${side}`, [-0.08 * S, L.rFrontWheel - 0.30 * S, 0], [0.08 * S, L.rFrontWheel - 0.30 * S, 0], 0.015 * S, matMetal, { parent: frontGearPivot });
        const frontWheelPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, frontGearPivot, [0, L.rFrontWheel - 0.30 * S, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_f${side}`, frontWheelPivot, { scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matStripe
        });
    }

    // Horizontal cross-spreader bars bridging twin pontoons
    makeStrutBetween('float_spreader_fwd', [-L.floatSpanX, L.floatDeckY - 0.04 * S, 0.96 * S], [L.floatSpanX, L.floatDeckY - 0.04 * S, 0.96 * S], 0.034 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });
    makeStrutBetween('float_spreader_aft', [-L.floatSpanX, L.floatDeckY - 0.04 * S, -0.36 * S], [L.floatSpanX, L.floatDeckY - 0.04 * S, -0.36 * S], 0.034 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });

    // 6. Empennage: Swept Vertical Tail Fin, Rudder, Horizontal Stabilizer & Elevator
    const vFinGeo = makeLoftSurface([
        [0, L.finBaseY, L.tailZ + 0.14 * S],
        [0, (L.finBaseY + L.finTopY) * 0.5, L.tailZ - 0.04 * S],
        [0, L.finTopY, L.tailZ - 0.22 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.96 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.095 * S, chord: 0.76 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.52 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.finBaseY + 0.56 * S, L.tailZ - 0.36 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.14, 0, 0] });
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 1.08 * S, 0.28 * S, 0.016 * S, 2, 2.4));
    const rudderMesh = makeMesh('rudder_blade', rudderGeo, matStripe);
    rudderMesh.position.set(0, 0, -0.14 * S);
    rudderOffset.add(rudderMesh);
    rudderGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hGeo = makeLoftSurface([
            [sgn * 0.04 * S, L.hStabY, L.tailZ - 0.04 * S],
            [sgn * L.hStabHalfSpan, L.hStabY, L.tailZ - 0.12 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.085 * S, chord: 0.62 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.42 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`h_stabilizer_${side}`, hGeo, matBody));
        hGeo.dispose();
    }

    const elevPivot = markNamedPart(mountPivotAtLocal('elevator_pivot', fuselagePivot, [0, L.hStabY, L.tailZ - 0.36 * S], {
        role: 'control_surface', axes: ['x'], limitsDeg: { x: [-22, 22] }
    }));
    const elevGeo = makeRoundedBox(L.hStabHalfSpan * 1.88, 0.042 * S, 0.18 * S, 0.010 * S, 1, 2.5);
    const elevMesh = makeMesh('elevator_blade', elevGeo, matStripe);
    elevMesh.position.set(0, 0, -0.09 * S);
    elevPivot.add(elevMesh);
    elevGeo.dispose();

    // 7. Hero Asymmetry Details (Port Landing Light & Pitot, Starboard Boarding Stirrup & Cleat, Dorsal Antenna/Beacon)
    const landBezel = makeMesh('port_landing_light_bezel', makeRecessedPanel(0.22 * S, 0.10 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
    landBezel.position.set(L.halfSpan * 0.30, L.wingY + 0.04 * S, L.wingZ + L.wingRootChord * 0.46);
    const landLens = makeMesh('port_landing_light_lens', makeRoundedBox(0.16 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.8), matLandingLight, false);
    landLens.position.set(L.halfSpan * 0.30, L.wingY + 0.04 * S, L.wingZ + L.wingRootChord * 0.49);
    fuselagePivot.add(landBezel, landLens);

    // Port Pitot Tube Probe on wing strut
    makeStrutBetween('port_pitot_probe', [L.halfSpan * 0.38, L.wingY - 0.14 * S, L.wingZ + 0.06 * S], [L.halfSpan * 0.38, L.wingY - 0.14 * S, L.wingZ + 0.34 * S], 0.010 * S, matChrome, { parent: fuselagePivot });

    // Starboard Boarding Stirrup & Grab Handle
    makeStrutBetween('boarding_step_bar', [-0.58 * S, 0.84 * S, 0.24 * S], [-0.58 * S, 0.84 * S, 0.46 * S], 0.016 * S, matChrome, { parent: fuselagePivot });
    makeStrutBetween('boarding_step_arm_f', [-0.46 * S, L.bellyY + 0.02 * S, 0.46 * S], [-0.58 * S, 0.84 * S, 0.46 * S], 0.014 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('boarding_step_arm_r', [-0.46 * S, L.bellyY + 0.02 * S, 0.24 * S], [-0.58 * S, 0.84 * S, 0.24 * S], 0.014 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });

    // Starboard Mooring Cleat on right float bow
    const cleatGeo = makeRoundedBox(0.05 * S, 0.04 * S, 0.14 * S, 0.008 * S, 1, 2.4);
    const cleat = makeMesh('mooring_cleat_r', cleatGeo, matBrass);
    cleat.position.set(-L.floatSpanX, L.floatDeckY + 0.045 * S, 1.32 * S);
    fuselagePivot.add(cleat);
    cleatGeo.dispose();

    // Offset Rear Dorsal Whip Antenna
    makeStrutBetween('dorsal_whip_antenna', [0.06 * S, 1.72 * S, -1.28 * S], [0.08 * S, 2.24 * S, -1.46 * S], [0.012 * S, 0.005 * S], matChrome, { embed: 0.03 * S, parent: fuselagePivot });

    // Tail Strobe Light + Optional Dorsal Rescue Beacon Mast
    const tailStrobe = makeMesh('tail_strobe_light', makeRoundedBox(0.05 * S, 0.065 * S, 0.065 * S, 0.016 * S, 1, 2.6), matBeacon, false);
    tailStrobe.position.set(0, L.finTopY + 0.025 * S, L.tailZ - 0.20 * S);
    fuselagePivot.add(tailStrobe);

    if (L.hasCargoPods) {
        const mastGeo = makeRoundedBox(0.06 * S, 0.16 * S, 0.12 * S, 0.014 * S, 1, 2.4);
        const mast = makeMesh('dorsal_beacon_mast', mastGeo, matTrim);
        mast.position.set(0, L.wingY + 0.12 * S, L.wingZ - 0.08 * S);
        const beaconDome = makeMesh('dorsal_rescue_beacon', makeRoundedBox(0.085 * S, 0.075 * S, 0.085 * S, 0.022 * S, 2, 2.5), matBeacon, false);
        beaconDome.position.set(0, L.wingY + 0.21 * S, L.wingZ - 0.08 * S);
        fuselagePivot.add(mast, beaconDome);
        mastGeo.dispose();
    }

    // 8. 512px Livery Decals (Fuselage Flanks & Vertical Tail Roundels)
    mountSurfaceDecal('livery_fuselage_l', fuselageMesh, decalSideMat, [1.18 * S, 0.34 * S], {
        face: '+x', offsetUV: [-0.95 * S, 0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('livery_fuselage_r', fuselageMesh, decalSideMat, [1.18 * S, 0.34 * S], {
        face: '-x', offsetUV: [0.95 * S, 0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('roundel_tail_l', vFinMesh, decalTailMat, [0.34 * S, 0.34 * S], {
        face: '+x', shape: 'circle', offsetUV: [0.0, 0.04 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('roundel_tail_r', vFinMesh, decalTailMat, [0.34 * S, 0.34 * S], {
        face: '-x', shape: 'circle', offsetUV: [0.0, 0.04 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: fuselagePivot
    });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', fuselagePivot, [0, L.propY, L.propZ + 0.24 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_seaplane_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_seaplane_wings', type: 'box', parentNode: fuselagePivot,
        center: [0, L.wingY + 0.07 * S, L.wingZ - 0.04 * S],
        halfExtents: [L.halfSpan + 0.08 * S, 0.14 * S, L.wingRootChord * 0.52],
        layer: 'vehicle'
    });
    addAutoCollider(floatMeshes.l, { name: 'col_float_l', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(floatMeshes.r, { name: 'col_float_r', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wingSpan: Number(L.wingSpan.toFixed(4)), wheelRadius: Number(L.rWheel.toFixed(4)) }
    });
}