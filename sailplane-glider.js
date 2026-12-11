// Asset: sailplane_glider | Pack: airport_port | OpenPoly3D V1.0 Recipe
// High-aspect-ratio competition sailplane glider with open-bay cockpit, bubble canopy, T-tail, and monowheel gear.

export const meta = {
    id: 'sailplane_glider',
    name: 'Sailplane Glider',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_gear'],
    sceneTags: ['aircraft', 'glider', 'sailplane', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_white', options: ['alpine_white', 'rescue_orange', 'carbon_competition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 7.6, min: 6.2, max: 9.2, step: 0.6 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Competition', values: { colorway: 'alpine_white', accentColor: '', wingSpan: 7.6, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Trainer', values: { colorway: 'rescue_orange', accentColor: '', wingSpan: 6.2, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Open-Class Canopy Up', values: { colorway: 'alpine_white', accentColor: '', wingSpan: 9.2, hasWinglets: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Carbon Twilight', values: { colorway: 'carbon_competition', accentColor: '#00E5FF', wingSpan: 8.2, hasWinglets: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Patrol Open', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', wingSpan: 7.0, hasWinglets: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_runway_strip', 'hangar_tug_tractor', 'windsock_beacon_tower', 'aviator_pilot_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_white', 'rescue_orange', 'carbon_competition'], 'alpine_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 6.2, 9.2, 7.6);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, hasWinglets, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_white: { body: '#F2F6FA', accent: '#2F6FD6', trim: '#282E38', seat: '#363E4A', light: '#00E5FF' },
        rescue_orange: { body: '#F6F4EF', accent: '#E85D2A', trim: '#252A32', seat: '#3A322C', light: '#FF9E2C' },
        carbon_competition: { body: '#2C323D', accent: '#00C2D1', trim: '#1B1F26', seat: '#242933', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_white;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wingSpan: wingSpanVal * S,
        wingHalfSpan: wingSpanVal * 0.5 * S,
        noseZ: 2.35 * S,
        tailZ: -3.05 * S,
        cockpitFrontZ: 1.44 * S,
        cockpitRearZ: 0.06 * S,
        cockpitW: 0.72 * S,
        beltlineY: 0.76 * S,
        tubDepth: 0.34 * S,
        bellyY: 0.28 * S,
        wingRootY: 0.78 * S,
        wingRootZ: -0.18 * S,
        wingDihedralY: 0.26 * S,
        wingSweepZ: -0.18 * S,
        wingRootChord: 0.86 * S,
        wingTipChord: 0.28 * S,
        rWheel: 0.22 * S,
        tireW: 0.14 * S,
        mainWheelZ: -0.12 * S,
        rTailWheel: 0.085 * S,
        tailWheelZ: -2.74 * S,
        finBaseZ: -2.42 * S,
        finBaseY: 0.52 * S,
        finTopY: 1.78 * S,
        finSweepZ: -0.44 * S,
        hStabSpan: 2.08 * S,
        hStabY: 1.72 * S,
        hasWinglets
    });

    const matBody = makeMat('mat_glider_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.10, hdrClearcoat: 0.85, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_glider_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_glider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_glider_interior', 'secondary_trim', {
        color: '#2B303A', roughness: 0.84, metalness: 0.04
    });
    const matSeat = makeMat('mat_glider_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_glider_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_glider_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_glider_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_glider_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_glider_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_glider_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_glider_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const tailDecalMat = makeCanvasDecal('decal_glider_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.36);
        ctx.lineTo(w * 0.88, h * 0.22);
        ctx.lineTo(w * 0.82, h * 0.44);
        ctx.lineTo(w * 0.08, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GL-07', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 512, transparent: true, roughness: 0.26 });

    const wingDecalMat = makeCanvasDecal('decal_glider_wing', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.12);
        ctx.fillStyle = colorway === 'carbon_competition' ? '#EEF5FB' : '#1E242E';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GL-07', w * 0.5, h * 0.62, w * 0.86);
    }, { width: 512, height: 256, transparent: true, roughness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_white;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_glider_body) matByName.mat_glider_body.color.set(p.body);
        if (matByName.mat_glider_accent) matByName.mat_glider_accent.color.set(ax);
        if (matByName.mat_glider_trim) matByName.mat_glider_trim.color.set(p.trim);
        if (matByName.mat_glider_seat) matByName.mat_glider_seat.color.set(p.seat);
        if (matByName.mat_glider_beacon) {
            matByName.mat_glider_beacon.color.set(lx);
            setDayEmissive(matByName.mat_glider_beacon, lx, 0.25);
            setNightEmissive(matByName.mat_glider_beacon, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-15, 15], z: [-32, 32] }
    }));

    const zStart = L.tailZ;
    const zEnd = L.noseZ;
    const zLen = zEnd - zStart;
    const cockpitFloorY = L.beltlineY - L.tubDepth;
    const cockpitHalfW = L.cockpitW * 0.5;
    const fuseDefs = [
        { z: zStart, hw: 0.045 * S, topY: 0.58 * S, flY: 0.58 * S, belY: 0.44 * S, closed: true, crownY: 0.62 * S },
        { z: -2.42 * S, hw: 0.085 * S, topY: 0.62 * S, flY: 0.62 * S, belY: 0.36 * S, closed: true, crownY: 0.68 * S },
        { z: -1.45 * S, hw: 0.175 * S, topY: 0.74 * S, flY: 0.74 * S, belY: 0.32 * S, closed: true, crownY: 0.84 * S },
        { z: -0.45 * S, hw: 0.34 * S, topY: 0.86 * S, flY: 0.86 * S, belY: L.bellyY, closed: true, crownY: 0.96 * S },
        { z: L.cockpitRearZ - 0.08 * S, hw: 0.40 * S, topY: L.beltlineY, flY: L.beltlineY, belY: L.bellyY, closed: true, crownY: L.beltlineY + 0.14 * S },
        { z: L.cockpitRearZ, hw: 0.41 * S, topY: L.beltlineY, flY: cockpitFloorY, belY: L.bellyY, closed: false, cw: cockpitHalfW },
        { z: 0.76 * S, hw: 0.42 * S, topY: L.beltlineY, flY: cockpitFloorY, belY: L.bellyY, closed: false, cw: cockpitHalfW },
        { z: L.cockpitFrontZ, hw: 0.36 * S, topY: L.beltlineY, flY: cockpitFloorY + 0.04 * S, belY: L.bellyY + 0.02 * S, closed: false, cw: cockpitHalfW * 0.84 },
        { z: L.cockpitFrontZ + 0.08 * S, hw: 0.34 * S, topY: L.beltlineY - 0.02 * S, flY: L.beltlineY - 0.02 * S, belY: L.bellyY + 0.04 * S, closed: true, crownY: L.beltlineY + 0.06 * S },
        { z: 1.98 * S, hw: 0.21 * S, topY: 0.64 * S, flY: 0.64 * S, belY: 0.38 * S, closed: true, crownY: 0.70 * S },
        { z: zEnd, hw: 0.055 * S, topY: 0.52 * S, flY: 0.52 * S, belY: 0.44 * S, closed: true, crownY: 0.54 * S }
    ];
    const fusePath = fuseDefs.map((d) => [0, 0, d.z]);
    const fuseStations = fuseDefs.map((d) => ({
        t: (d.z - zStart) / zLen,
        profile: makeFuselageCockpitSection(d.hw, d.topY, d.flY, d.belY, d.cw || d.hw * 0.82, {
            closed: d.closed,
            crownY: d.crownY || d.topY + 0.04 * S
        })
    }));
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: lodSeg(34, 18), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('glider_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    const spineGeo = makeLoftSurface(
        [[0, 0.86 * S, -0.02 * S], [0, 0.84 * S, -0.62 * S], [0, 0.66 * S, -1.65 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.28 * S },
            { t: 0.42, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.26 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.06 * S, scaleY: 0.11 * S }
        ],
        { tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    fuselagePivot.add(makeMesh('dorsal_spine_fairing', spineGeo, matBody));
    spineGeo.dispose();

    const noseCapGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0.015 * S], [0.056 * S, 0.08 * S], [0.022 * S, 0.14 * S], [0, 0.155 * S]
    ], lodSeg(12, 8));
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = makeMesh('nose_cone_cap', noseCapGeo, matAccent);
    noseCap.position.set(0, 0.49 * S, L.noseZ - 0.04 * S);
    fuselagePivot.add(noseCap);
    noseCapGeo.dispose();

    const towHousing = makeMesh('nose_tow_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.07 * S, 0.16 * S, 0.014 * S, 2, 2.4)), matTrim);
    towHousing.position.set(0, L.bellyY + 0.08 * S, 1.88 * S);
    const towRingGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12);
    towRingGeo.rotateY(Math.PI * 0.5);
    const towRing = makeMesh('nose_tow_ring', towRingGeo, matBrass);
    towRing.position.set(0, L.bellyY + 0.055 * S, 1.97 * S);
    const noseSkid = makeMesh('nose_belly_skid', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.045 * S, 0.42 * S, 0.014 * S, 2, 2.4)), matTrim);
    noseSkid.position.set(0, L.bellyY + 0.015 * S, 1.48 * S);
    fuselagePivot.add(towHousing, towRing, noseSkid);
    towRingGeo.dispose();

    const noseLightBezel = makeMesh('nose_light_bezel', makeRecessedPanel(0.14 * S, 0.085 * S, 0.06 * S, 0.014 * S, 0.025 * S, 0.005 * S), matTrim);
    noseLightBezel.position.set(0, 0.44 * S, 2.18 * S);
    const noseLightLens = makeMesh('nose_light_lens', makeRoundedBox(0.095 * S, 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.6), matBeacon, false);
    noseLightLens.position.set(0, 0.44 * S, 2.205 * S);
    fuselagePivot.add(noseLightBezel, noseLightLens);

    const nosePitot = makeMesh('asymmetric_nose_pitot', makeTaperedTube(
        [[-0.22 * S, 0.56 * S, 1.72 * S], [-0.28 * S, 0.56 * S, 1.78 * S], [-0.28 * S, 0.56 * S, 1.98 * S]],
        [0.012 * S, 0.009 * S, 0.005 * S], 10, 8
    ), matBrass);
    fuselagePivot.add(nosePitot);

    const cockpit = buildAircraftCockpit('glider', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, {
        trim: matTrim, tub: matInterior, interior: matInterior, seat: matSeat,
        dark: matTrim, accent: matAccent, glass: matGlass, body: matBody
    });

    const canopy = buildVehicleCanopy('glider_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1],
        seatHeadrestTopY: cockpit.seatHeadrestTopY, openAmount, hasRollArch: false, style: 'bubble'
    }, { glass: matGlass, trim: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.12 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.016 * S, 0.010 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const dorsalBeaconBase = makeMesh('dorsal_beacon_base', makeRoundedBox(0.08 * S, 0.045 * S, 0.14 * S, 0.012 * S, 2, 2.4), matTrim);
    dorsalBeaconBase.position.set(0, 0.98 * S, -0.46 * S);
    const dorsalBeaconLens = makeMesh('dorsal_beacon_lens', makeRoundedBox(0.055 * S, 0.042 * S, 0.095 * S, 0.014 * S, 2, 2.4), matBeacon, false);
    dorsalBeaconLens.position.set(0, 1.015 * S, -0.46 * S);
    fuselagePivot.add(dorsalBeaconBase, dorsalBeaconLens);

    const wingWellBay = makeMesh('main_gear_bay', makeRecessedPanel(0.28 * S, 0.12 * S, 0.56 * S, 0.024 * S, 0.08 * S, 0.008 * S, { upAxis: '-y' }), matTrim);
    wingWellBay.position.set(0, L.bellyY + 0.01 * S, L.mainWheelZ);
    fuselagePivot.add(wingWellBay);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gDoor = makeMesh(`main_gear_door_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.025 * S, 0.14 * S, 0.48 * S, 0.006 * S, 1, 2.4)), matBody);
        gDoor.position.set(sgn * 0.145 * S, L.bellyY - 0.055 * S, L.mainWheelZ);
        gDoor.rotation.z = sgn * 0.18;
        fuselagePivot.add(gDoor);
    }

    const gearMainPivot = markNamedPart(mountPivotAtLocal('gear_main_pivot', fuselagePivot, [0, L.bellyY + 0.06 * S, L.mainWheelZ + 0.08 * S], {
        role: 'gear_retract', axes: ['x'], limitsDeg: { x: [0, 82] }
    }));
    const wheelMainRelY = L.rWheel - (L.bellyY + 0.06 * S);
    const wheelMainRelZ = -0.08 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `main_gear_fork_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.065 * S, 0.02 * S, 0],
            [sgn * 0.092 * S, wheelMainRelY, wheelMainRelZ],
            0.018 * S, matChrome, { embed: 0.016 * S, parent: gearMainPivot }
        );
    }
    makeStrutBetween('main_gear_axle', [-0.10 * S, wheelMainRelY, wheelMainRelZ], [0.10 * S, wheelMainRelY, wheelMainRelZ], 0.016 * S, matChrome, { embed: 0.01 * S, parent: gearMainPivot });
    const wheelMainPivot = markNamedPart(mountPivotAtLocal('wheel_main_pivot', gearMainPivot, [0, wheelMainRelY, wheelMainRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_main', wheelMainPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matChrome, rotor: matTrim, caliper: matAccent });

    const tailSkidFairing = makeMesh('tail_gear_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.28 * S, 0.018 * S, 2, 2.4)), matBody);
    tailSkidFairing.position.set(0, 0.34 * S, L.tailWheelZ + 0.04 * S);
    fuselagePivot.add(tailSkidFairing);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `tail_gear_fork_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.035 * S, 0.32 * S, L.tailWheelZ + 0.02 * S],
            [sgn * 0.042 * S, L.rTailWheel, L.tailWheelZ],
            0.011 * S, matChrome, { embed: 0.014 * S, parent: fuselagePivot }
        );
    }
    const wheelTailPivot = markNamedPart(mountPivotAtLocal('wheel_tail_pivot', fuselagePivot, [0, L.rTailWheel, L.tailWheelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_tail', wheelTailPivot, {
        scale: S * 0.65, wheelR: L.rTailWheel, tireW: 0.055 * S, side: 'l', spokeCount: 4
    }, { tire: matTire, rim: matChrome, rotor: matTrim, caliper: matAccent });

    let leftWingMesh = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootX = sgn * 0.24 * S;
        const midX = sgn * (L.wingHalfSpan * 0.56);
        const tipX = sgn * L.wingHalfSpan;
        const midY = L.wingRootY + L.wingDihedralY * 0.48;
        const tipY = L.wingRootY + L.wingDihedralY;
        const midZ = L.wingRootZ + L.wingSweepZ * 0.45;
        const tipZ = L.wingRootZ + L.wingSweepZ;

        const fillet = makeMesh(`wing_root_fillet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, L.wingRootChord * 1.18, 0.045 * S, 2, 2.4)), matBody);
        fillet.position.set(sgn * 0.30 * S, L.wingRootY - 0.01 * S, L.wingRootZ);
        fuselagePivot.add(fillet);

        const wingGeo = makeLoftSurface(
            [[rootX, L.wingRootY, L.wingRootZ], [midX, midY, midZ], [tipX, tipY, tipZ]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.135 * S, chord: L.wingRootChord },
                { t: 0.54, profile: 'airfoil', thickness: 0.092 * S, chord: L.wingRootChord * 0.68 },
                { t: 1.0, profile: 'airfoil', thickness: 0.046 * S, chord: L.wingTipChord }
            ],
            {
                tubularSeg: lodSeg(18, 10), radialSeg: lodSeg(14, 10),
                normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
                planarAirfoil: true, mirrorSide: side, smoothCapNormals: true
            }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        if (side === 'l') leftWingMesh = wingMesh;
        wingGeo.dispose();

        const abX = sgn * (L.wingHalfSpan * 0.34);
        const abY = L.wingRootY + L.wingDihedralY * 0.28 + 0.048 * S;
        const abZ = L.wingRootZ + L.wingSweepZ * 0.28 - 0.02 * S;
        const abWell = makeMesh(`airbrake_well_${side}`, makeRecessedPanel(0.74 * S, 0.032 * S, 0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matTrim);
        abWell.position.set(abX, abY, abZ);
        abWell.rotation.z = sgn * 0.065;
        const abBlade = makeMesh(`airbrake_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.022 * S, 0.068 * S, 0.005 * S, 1, 2.4)), matAccent);
        abBlade.position.set(abX, abY + 0.014 * S, abZ);
        abBlade.rotation.z = sgn * 0.065;
        fuselagePivot.add(abWell, abBlade);

        const ailInnerX = sgn * (L.wingHalfSpan * 0.56);
        const ailOuterX = sgn * (L.wingHalfSpan * 0.94);
        const ailMidX = (ailInnerX + ailOuterX) * 0.5;
        const ailLen = Math.abs(ailOuterX - ailInnerX);
        const ailY = L.wingRootY + L.wingDihedralY * 0.74;
        const ailZ = L.wingRootZ + L.wingSweepZ * 0.74 - 0.25 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailMidX, ailY, ailZ], {
            role: 'control_aileron', axes: ['x'], limitsDeg: { x: [-22, 22] }
        }));
        const ailOff = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, sgn * 0.04, sgn * 0.068] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(ailLen, 0.036 * S, 0.14 * S, 0.008 * S, 2, 2.4)), matAccent);
        ailBlade.position.set(0, 0, -0.055 * S);
        ailOff.add(ailBlade);
        for (const hFrac of [-0.34, 0.34]) {
            makeStrutBetween(`aileron_hinge_${side}_${hFrac > 0 ? 'a' : 'b'}`, [hFrac * ailLen, -0.012 * S, 0.045 * S], [hFrac * ailLen, -0.004 * S, -0.02 * S], 0.012 * S, matTrim, { embed: 0.012 * S, parent: ailOff });
        }

        const navMat = side === 'l' ? matNavPort : matNavStbd;
        if (L.hasWinglets) {
            const wletGeo = makeLoftSurface(
                [
                    [tipX - sgn * 0.02 * S, tipY - 0.01 * S, tipZ],
                    [tipX + sgn * 0.06 * S, tipY + 0.18 * S, tipZ - 0.08 * S],
                    [tipX + sgn * 0.10 * S, tipY + 0.44 * S, tipZ - 0.18 * S]
                ],
                [
                    { t: 0.0, profile: 'airfoil', thickness: 0.042 * S, chord: L.wingTipChord * 0.96 },
                    { t: 0.48, profile: 'airfoil', thickness: 0.034 * S, chord: L.wingTipChord * 0.72 },
                    { t: 1.0, profile: 'airfoil', thickness: 0.020 * S, chord: L.wingTipChord * 0.38 }
                ],
                {
                    tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(10, 8),
                    normalHint: [1, 0, 0], binormalHint: [0, 0, 1],
                    planarAirfoil: true, smoothCapNormals: true
                }
            );
            fuselagePivot.add(makeMesh(`winglet_${side}`, wletGeo, matAccent));
            wletGeo.dispose();

            const tipSkid = makeMesh(`wingtip_skid_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.048 * S, 0.22 * S, 0.010 * S, 2, 2.4)), matTrim);
            tipSkid.position.set(tipX - sgn * 0.02 * S, tipY - 0.032 * S, tipZ - 0.02 * S);
            const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.062 * S, 0.008 * S, 1, 2.4), navMat, false);
            navLens.position.set(tipX + sgn * 0.04 * S, tipY + 0.09 * S, tipZ + 0.05 * S);
            fuselagePivot.add(tipSkid, navLens);
        } else {
            const tipCap = makeMesh(`wingtip_fairing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.055 * S, L.wingTipChord * 0.94, 0.016 * S, 2, 2.4)), matAccent);
            tipCap.position.set(tipX + sgn * 0.01 * S, tipY, tipZ);
            const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.4), navMat, false);
            navLens.position.set(tipX + sgn * 0.036 * S, tipY, tipZ + L.wingTipChord * 0.26);
            fuselagePivot.add(tipCap, navLens);
        }
    }

    const finGeo = makeLoftSurface(
        [
            [0, L.finBaseY, L.finBaseZ],
            [0, (L.finBaseY + L.finTopY) * 0.52, L.finBaseZ + L.finSweepZ * 0.52],
            [0, L.finTopY, L.finBaseZ + L.finSweepZ]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.115 * S, chord: 0.72 * S },
            { t: 0.52, profile: 'airfoil', thickness: 0.088 * S, chord: 0.56 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.062 * S, chord: 0.42 * S }
        ],
        {
            tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(12, 8),
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1],
            planarAirfoil: true, smoothCapNormals: true
        }
    );
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    const finH = L.finTopY - L.finBaseY;
    const rudderSweepRad = Math.atan2(-L.finSweepZ * 0.62, finH);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.finBaseY + finH * 0.46, L.finBaseZ + L.finSweepZ * 0.46 - 0.24 * S], {
        role: 'control_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-rudderSweepRad, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, finH * 0.84, 0.20 * S, 0.012 * S, 2, 2.4)), matAccent);
    rudderBlade.position.set(0, 0, -0.085 * S);
    rudderOff.add(rudderBlade);
    for (const hY of [-finH * 0.26, finH * 0.26]) {
        makeStrutBetween(`rudder_hinge_${hY > 0 ? 'top' : 'bot'}`, [0, hY, 0.055 * S], [0, hY, -0.02 * S], 0.014 * S, matTrim, { embed: 0.012 * S, parent: rudderOff });
    }

    const teProbe = makeMesh('te_pitot_probe', makeTaperedTube(
        [[0.02 * S, L.finTopY - 0.28 * S, L.finBaseZ + L.finSweepZ + 0.16 * S],
         [0.09 * S, L.finTopY - 0.16 * S, L.finBaseZ + L.finSweepZ + 0.24 * S],
         [0.09 * S, L.finTopY - 0.16 * S, L.finBaseZ + L.finSweepZ + 0.56 * S]],
        [0.011 * S, 0.008 * S, 0.005 * S], 10, 8
    ), matChrome);
    fuselagePivot.add(teProbe);

    const tBulletGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.04 * S], [0.062 * S, 0.18 * S], [0.056 * S, 0.42 * S], [0.022 * S, 0.54 * S], [0, 0.56 * S]
    ], lodSeg(12, 8));
    tBulletGeo.rotateX(Math.PI * 0.5);
    const tBullet = makeMesh('t_tail_bullet_fairing', tBulletGeo, matTrim);
    tBullet.position.set(0, L.hStabY + 0.01 * S, L.finBaseZ + L.finSweepZ - 0.28 * S);
    fuselagePivot.add(tBullet);
    tBulletGeo.dispose();

    const hStabZ = L.finBaseZ + L.finSweepZ + 0.02 * S;
    const hStabGeo = makeLoftSurface(
        [[-L.hStabSpan * 0.5, L.hStabY, hStabZ - 0.05 * S], [0, L.hStabY, hStabZ], [L.hStabSpan * 0.5, L.hStabY, hStabZ - 0.05 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.056 * S, chord: 0.38 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
        ],
        {
            tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(12, 8),
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
            planarAirfoil: true, smoothCapNormals: true
        }
    );
    fuselagePivot.add(markNamedPart(makeMesh('horizontal_stabilizer', hStabGeo, matBody)));
    hStabGeo.dispose();

    const elevPivot = markNamedPart(mountPivotAtLocal('elevator_pivot', fuselagePivot, [0, L.hStabY, hStabZ - 0.16 * S], {
        role: 'control_elevator', axes: ['x'], limitsDeg: { x: [-22, 22] }
    }));
    const elevBlade = makeMesh('elevator_blade', bakeConvexEdgeHighlight(makeRoundedBox(L.hStabSpan * 0.92, 0.032 * S, 0.13 * S, 0.008 * S, 2, 2.4)), matAccent);
    elevBlade.position.set(0, 0, -0.055 * S);
    elevPivot.add(elevBlade);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`elevator_hinge_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.hStabSpan * 0.28, -0.006 * S, 0.045 * S], [sgn * L.hStabSpan * 0.28, -0.004 * S, -0.02 * S], 0.011 * S, matTrim, { embed: 0.012 * S, parent: elevPivot });
    }

    mountSurfaceDecal('decal_fin_l', finMesh, tailDecalMat, [0.28 * S, 0.28 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, -0.08 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    if (leftWingMesh) {
        mountSurfaceDecal('decal_wing_top_l', leftWingMesh, wingDecalMat, [0.88 * S, 0.34 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [-0.24 * S, 0.02 * S], conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('wingtip_trail_l', fuselagePivot, [L.wingHalfSpan, L.wingRootY + L.wingDihedralY, L.wingRootZ + L.wingSweepZ - 0.12 * S], [0, 0, 0], { accepts: ['vfx_trail'] });
    addSocket('wingtip_trail_r', fuselagePivot, [-L.wingHalfSpan, L.wingRootY + L.wingDihedralY, L.wingRootZ + L.wingSweepZ - 0.12 * S], [0, 0, 0], { accepts: ['vfx_trail'] });

    const wingDihedralRad = Math.atan2(L.wingDihedralY, L.wingHalfSpan);
    addCollider({ name: 'col_glider_fuselage', type: 'box', parentNode: fuselagePivot, center: [0, 0.68 * S, -0.25 * S], halfExtents: [0.46 * S, 0.56 * S, 2.65 * S], layer: 'vehicle' });
    addCollider({ name: 'col_glider_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.wingHalfSpan * 0.52, L.wingRootY + L.wingDihedralY * 0.5, L.wingRootZ + L.wingSweepZ * 0.5], halfExtents: [L.wingHalfSpan * 0.48, 0.12 * S, 0.42 * S], rot: [0, 0, wingDihedralRad], layer: 'vehicle' });
    addCollider({ name: 'col_glider_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.wingHalfSpan * 0.52, L.wingRootY + L.wingDihedralY * 0.5, L.wingRootZ + L.wingSweepZ * 0.5], halfExtents: [L.wingHalfSpan * 0.48, 0.12 * S, 0.42 * S], rot: [0, 0, -wingDihedralRad], layer: 'vehicle' });
    addCollider({ name: 'col_glider_tail', type: 'box', parentNode: fuselagePivot, center: [0, 1.32 * S, L.finBaseZ + L.finSweepZ * 0.5], halfExtents: [1.04 * S, 0.52 * S, 0.42 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}