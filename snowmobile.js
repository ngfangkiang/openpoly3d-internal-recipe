// Asset: snowmobile | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Arctic Snowmobile
// Features: Caterpillar track, articulated twin skis + A-arms, hinged engine hood, handlebar steering, expedition rack

export const meta = {
    id: 'snowmobile',
    name: 'Arctic Trail Snowmobile',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hood', 'steerable_skis'],
    sceneTags: ['vehicle', 'snowmobile', 'arctic', 'winter', 'tracked', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_rescue', options: ['arctic_rescue', 'alpine_cobalt', 'stealth_summit'] },
        chassisLength: { type: 'number', group: 'proportion', default: 2.78, min: 2.55, max: 3.05, step: 0.1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        windshieldStyle: { type: 'select', group: 'structure', default: 'tall_touring', options: ['tall_touring', 'sport_low', 'none'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arctic Rescue', values: { colorway: 'arctic_rescue', chassisLength: 2.78, scale: 1.0, hasCargoRack: true, windshieldStyle: 'tall_touring', openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Snocross Racer', values: { colorway: 'alpine_cobalt', chassisLength: 2.55, scale: 0.9, hasCargoRack: false, windshieldStyle: 'none', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Expedition Service Open', values: { colorway: 'arctic_rescue', chassisLength: 3.05, scale: 1.1, hasCargoRack: true, windshieldStyle: 'tall_touring', openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Night Summit Patrol', values: { colorway: 'stealth_summit', chassisLength: 2.85, scale: 1.0, hasCargoRack: true, windshieldStyle: 'sport_low', openAmount: 0.0, nightMode: true } },
        alt_silhouette: { label: 'Alpine Trail Sport', values: { colorway: 'alpine_cobalt', chassisLength: 2.68, scale: 1.0, hasCargoRack: false, windshieldStyle: 'sport_low', openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['arctic_research_outpost', 'snow_plow_truck', 'winter_expedition_ranger', 'ice_fishing_sled'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_rescue', 'alpine_cobalt', 'stealth_summit'], 'arctic_rescue');
    const chassisLength = clamp(options.chassisLength, 2.55, 3.05, 2.78);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const windshieldStyle = pick(options.windshieldStyle, ['tall_touring', 'sport_low', 'none'], 'tall_touring');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, chassisLength, scale: S, hasCargoRack, windshieldStyle, openAmount, nightMode });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_rescue: { body: '#E85D2A', accent: '#FFF6E5', trim: '#252B34', metal: '#B8C4D0', spring: '#FFBE0B', light: '#FFF3D6', beacon: '#FF9E2C', code: 'SAR-04' },
        alpine_cobalt: { body: '#2F6FD6', accent: '#00E5FF', trim: '#222730', metal: '#C2CDD8', spring: '#00E5FF', light: '#E6F9FF', beacon: '#00E5FF', code: 'ALP-12' },
        stealth_summit: { body: '#2E3440', accent: '#FF9E2C', trim: '#191D24', metal: '#7E8896', spring: '#FF9E2C', light: '#00E5FF', beacon: '#FF3B6B', code: 'SMT-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_rescue;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        tunnelW: 0.48 * S,
        boardOuterW: 0.76 * S,
        cowlW: 0.74 * S,
        tunnelTopY: 0.44 * S,
        boardY: 0.30 * S,
        rDrive: 0.155 * S,
        beltThick: 0.030 * S,
        trackY: 0.190 * S,
        trackW: 0.40 * S,
        trackFrontZ: 0.22 * S,
        trackRearZ: -chassisLength * 0.43 * S,
        noseZ: chassisLength * 0.44 * S,
        frontSkiZ: chassisLength * 0.34 * S,
        skiHalfW: 0.49 * S,
        skiPivotY: 0.105 * S,
        hoodRearZ: 0.32 * S,
        hoodPivotY: 0.72 * S,
        seatZ: -0.34 * S,
        seatTopY: 0.76 * S,
        barPivotY: 0.80 * S,
        barPivotZ: 0.24 * S,
        rBar: 0.017 * S,
        rShock: 0.024 * S
    });

    const matBody = makeMat('mat_snow_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.78 });
    const matAccent = makeMat('mat_snow_accent', 'primary_surface', { color: pal.accent, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.52 });
    const matSpring = makeMat('mat_snow_spring', 'primary_surface', { color: pal.spring, roughness: 0.30, metalness: 0.22 });
    const matTrim = makeMat('mat_snow_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'carbon_weave' });
    const matTrack = makeMat('mat_snow_track', 'secondary_trim', { color: '#1E2229', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matGrip = makeMat('mat_snow_grip', 'secondary_trim', { color: '#1D2026', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip' });
    const matSeat = makeMat('mat_snow_seat', 'cloth_accent', { color: '#262B33', roughness: 0.68, metalness: 0.03, microKind: 'leather' });
    const matMetal = makeMat('mat_snow_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matMetalWheel = makeMat('mat_snow_wheel_metal', 'metal_hardware', { color: '#8F9AA8', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_snow_chrome', 'metal_hardware', { color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matJerrycan = makeMat('mat_snow_jerrycan', 'primary_surface', { color: '#C93B4B', roughness: 0.44, metalness: 0.04 });
    const matGlass = makeMat('mat_snow_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_snow_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.3, nightEmissive: pal.light, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_snow_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_snow_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matDashDecal = makeCanvasDecal('mat_snow_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.56, h * 0.32, Math.PI * 0.78, Math.PI * 2.22);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#E0F7FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('74', w * 0.28, h * 0.62, w * 0.28);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#94A3B8';
        ctx.fillText('KM/H', w * 0.28, h * 0.78, w * 0.24);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(w * 0.54, h * 0.20, w * 0.38, h * 0.60);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.58, h * 0.66);
        ctx.lineTo(w * 0.68, h * 0.44);
        ctx.lineTo(w * 0.78, h * 0.52);
        ctx.lineTo(w * 0.88, h * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('GPS -14C', w * 0.73, h * 0.74, w * 0.34);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.32,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.32, nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    const matHoodDecal = makeCanvasDecal('mat_snow_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.12);
        ctx.lineTo(w * 0.76, h * 0.28);
        ctx.lineTo(w * 0.24, h * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1A202C';
        ctx.fillRect(w * 0.20, h * 0.36, w * 0.60, h * 0.30);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.20, h * 0.36, w * 0.60, h * 0.30);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w * 0.54);
        ctx.fillStyle = pal.spring;
        ctx.fillRect(w * 0.28, h * 0.74, w * 0.44, h * 0.10);
    }, { width: 512, height: 256, transparent: true, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_rescue;
        if (matByName.mat_snow_body) matByName.mat_snow_body.color.set(p.body);
        if (matByName.mat_snow_accent) matByName.mat_snow_accent.color.set(p.accent);
        if (matByName.mat_snow_spring) matByName.mat_snow_spring.color.set(p.spring);
        if (matByName.mat_snow_trim) matByName.mat_snow_trim.color.set(p.trim);
        if (matByName.mat_snow_metal) matByName.mat_snow_metal.color.set(p.metal);
        if (matByName.mat_snow_headlight) {
            matByName.mat_snow_headlight.color.set(p.light);
            setDayEmissive(matByName.mat_snow_headlight, p.light, 0.3);
            setNightEmissive(matByName.mat_snow_headlight, p.light, 1.6);
        }
        if (matByName.mat_snow_beacon) {
            matByName.mat_snow_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_snow_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_snow_beacon, p.beacon, 1.4);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Rear Aluminum Tunnel, Running Boards & Snow Flap
    const tunnelLen = L.trackFrontZ - L.trackRearZ + 0.16 * S;
    const tunnelCenterZ = (L.trackFrontZ + L.trackRearZ) * 0.5 - 0.04 * S;
    const tunnelDeck = markNamedPart(makeMesh(
        'tunnel_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW, 0.09 * S, tunnelLen, 0.022 * S, 2, 2.4)),
        matMetal
    ));
    tunnelDeck.position.set(0, L.tunnelTopY + 0.03 * S, tunnelCenterZ);
    chassisPivot.add(tunnelDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`tunnel_skirt_${tag}`, makeRoundedBox(0.036 * S, 0.18 * S, tunnelLen * 0.96, 0.01 * S, 2, 2.4), matMetal);
        skirt.position.set(sgn * (L.tunnelW * 0.5 + 0.008 * S), L.tunnelTopY - 0.055 * S, tunnelCenterZ);
        const board = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.038 * S, tunnelLen * 0.72, 0.012 * S, 2, 2.4)), matTrim);
        board.position.set(sgn * (L.tunnelW * 0.5 + 0.082 * S), L.boardY, tunnelCenterZ + 0.12 * S);
        const edgeRail = makeMesh(`board_edge_rail_${tag}`, makeRoundedBox(0.026 * S, 0.034 * S, tunnelLen * 0.68, 0.008 * S, 1, 2.4), matAccent);
        edgeRail.position.set(sgn * (L.boardOuterW * 0.5 - 0.012 * S), L.boardY + 0.022 * S, tunnelCenterZ + 0.12 * S);
        const stirrup = makeMesh(`footwell_stirrup_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.16 * S, 0.016 * S, 2, 2.4), matTrim);
        stirrup.position.set(sgn * (L.tunnelW * 0.5 + 0.075 * S), L.boardY + 0.045 * S, L.trackFrontZ + 0.08 * S);
        chassisPivot.add(skirt, board, edgeRail, stirrup);
    }

    const snowFlap = makeMesh('rear_snow_flap', makeRoundedBox(L.tunnelW * 0.88, 0.24 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim);
    snowFlap.rotation.x = -0.24;
    snowFlap.position.set(0, L.tunnelTopY - 0.10 * S, L.trackRearZ - 0.14 * S);
    chassisPivot.add(snowFlap);

    const rearBumperTube = makeMesh(
        'rear_grab_bumper',
        makeTaperedTube([
            [-L.tunnelW * 0.48, L.tunnelTopY + 0.03 * S, L.trackRearZ + 0.12 * S],
            [-L.tunnelW * 0.48, L.tunnelTopY + 0.03 * S, L.trackRearZ - 0.15 * S],
            [0, L.tunnelTopY + 0.03 * S, L.trackRearZ - 0.18 * S],
            [L.tunnelW * 0.48, L.tunnelTopY + 0.03 * S, L.trackRearZ - 0.15 * S],
            [L.tunnelW * 0.48, L.tunnelTopY + 0.03 * S, L.trackRearZ + 0.12 * S]
        ], 0.019 * S, 18, 8),
        matTrim
    );
    chassisPivot.add(rearBumperTube);

    // 2. Caterpillar Track Assembly & Internal Drive/Idler Wheels
    const trackGroup = markNamedPart(buildTrackAssembly(
        'rear_track_assembly', chassisPivot,
        L.trackFrontZ, L.trackRearZ, L.trackY, L.rDrive, L.trackW, L.beltThick, 12,
        matTrack, matTrim
    ));
    void trackGroup;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slideRail = makeMesh(`track_slide_rail_${tag}`, makeRoundedBox(0.032 * S, 0.055 * S, (L.trackFrontZ - L.trackRearZ) * 0.82, 0.008 * S, 1, 2.4), matMetal);
        slideRail.position.set(sgn * 0.13 * S, L.trackY - 0.065 * S, (L.trackFrontZ + L.trackRearZ) * 0.5);
        chassisPivot.add(slideRail);
    }
    makeStrutBetween('track_shock_front', [0, L.tunnelTopY - 0.02 * S, L.trackFrontZ - 0.24 * S], [0, L.trackY - 0.05 * S, L.trackFrontZ - 0.46 * S], L.rShock, matSpring, { parent: chassisPivot });
    makeStrutBetween('track_shock_rear', [0, L.tunnelTopY - 0.02 * S, L.trackRearZ + 0.42 * S], [0, L.trackY - 0.05 * S, L.trackRearZ + 0.20 * S], L.rShock, matSpring, { parent: chassisPivot });

    const wheelGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rDrive * 0.82, -0.15 * S], [L.rDrive * 0.88, -0.11 * S],
        [L.rDrive * 0.88, 0.11 * S], [L.rDrive * 0.82, 0.15 * S], [0, 0.15 * S]
    ], 14);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const wheelDrivePivot = markNamedPart(mountPivotAtLocal('wheel_rl_pivot', chassisPivot, [0, L.trackY, L.trackFrontZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    wheelDrivePivot.add(makeMesh('track_drive_sprocket', wheelGeo, matMetalWheel));
    const wheelIdlerPivot = markNamedPart(mountPivotAtLocal('wheel_rr_pivot', chassisPivot, [0, L.trackY, L.trackRearZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    wheelIdlerPivot.add(makeMesh('track_rear_idler', wheelGeo, matMetalWheel));
    wheelGeo.dispose();

    // 3. Front Bulkhead, Sloped Belly Pan, Bullbar Bumper & Headlights
    const bellyPan = markNamedPart(makeMesh(
        'front_belly_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW * 0.84, 0.26 * S, L.noseZ - 0.16 * S, 0.05 * S, 2, 2.3, 0.86)),
        matTrim
    ));
    bellyPan.position.set(0, 0.36 * S, (L.noseZ + 0.16 * S) * 0.5);
    chassisPivot.add(bellyPan);

    const skidPlate = makeMesh('front_skid_plate', makeRoundedBox(L.cowlW * 0.56, 0.045 * S, 0.44 * S, 0.015 * S, 2, 2.4), matMetal);
    skidPlate.rotation.x = -0.52;
    skidPlate.position.set(0, 0.27 * S, L.noseZ - 0.12 * S);
    chassisPivot.add(skidPlate);

    const frontFascia = makeMesh('front_nose_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW * 0.72, 0.22 * S, 0.20 * S, 0.04 * S, 2, 2.4)), matTrim);
    frontFascia.position.set(0, 0.48 * S, L.noseZ - 0.05 * S);
    chassisPivot.add(frontFascia);

    const bullbar = markNamedPart(makeMesh(
        'front_bullbar_bumper',
        makeTaperedTube([
            [-L.cowlW * 0.38, 0.38 * S, L.noseZ - 0.14 * S],
            [-L.cowlW * 0.32, 0.39 * S, L.noseZ + 0.11 * S],
            [0, 0.42 * S, L.noseZ + 0.15 * S],
            [L.cowlW * 0.32, 0.39 * S, L.noseZ + 0.11 * S],
            [L.cowlW * 0.38, 0.38 * S, L.noseZ - 0.14 * S]
        ], 0.022 * S, 18, 8),
        matTrim
    ));
    chassisPivot.add(bullbar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.095 * S, 0.06 * S, 0.016 * S, 0.03 * S, 0.006 * S), matTrim);
        hlBezel.rotation.y = sgn * 0.18;
        hlBezel.position.set(sgn * 0.165 * S, 0.51 * S, L.noseZ + 0.035 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.135 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.rotation.y = sgn * 0.18;
        hlLens.position.set(sgn * 0.168 * S, 0.51 * S, L.noseZ + 0.056 * S);
        chassisPivot.add(hlBezel, hlLens);
    }

    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.24 * S, 0.075 * S, 0.05 * S, 0.014 * S, 0.024 * S, 0.005 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.tunnelTopY + 0.08 * S, L.trackRearZ - 0.11 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.19 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    tlLens.position.set(0, L.tunnelTopY + 0.08 * S, L.trackRearZ - 0.132 * S);
    chassisPivot.add(tlBezel, tlLens);

    // 4. Recessed Engine Bay (Visible When Hood Opens) & Asymmetric Exhaust Exit
    const engineBlock = makeMesh('engine_block', makeRoundedBox(0.28 * S, 0.18 * S, 0.30 * S, 0.025 * S, 2, 2.4), matMetal);
    engineBlock.position.set(0, 0.48 * S, L.hoodRearZ + 0.32 * S);
    const airbox = makeMesh('engine_airbox', makeRoundedBox(0.24 * S, 0.11 * S, 0.16 * S, 0.02 * S, 2, 2.4), matTrim);
    airbox.position.set(0, 0.56 * S, L.hoodRearZ + 0.12 * S);
    chassisPivot.add(engineBlock, airbox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cylHead = makeMesh(`engine_cyl_head_${tag}`, makeRoundedBox(0.105 * S, 0.095 * S, 0.11 * S, 0.014 * S, 2, 2.4), matChrome);
        cylHead.position.set(sgn * 0.075 * S, 0.60 * S, L.hoodRearZ + 0.33 * S);
        const sparkCap = makeMesh(`engine_spark_cap_${tag}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.4), matJerrycan);
        sparkCap.position.set(sgn * 0.075 * S, 0.66 * S, L.hoodRearZ + 0.33 * S);
        chassisPivot.add(cylHead, sparkCap);
    }

    const exhaustPipe = makeMesh(
        'tuned_exhaust_pipe',
        makeTaperedTube([
            [0.04 * S, 0.56 * S, L.hoodRearZ + 0.42 * S],
            [-0.14 * S, 0.58 * S, L.hoodRearZ + 0.52 * S],
            [-0.24 * S, 0.46 * S, L.hoodRearZ + 0.38 * S],
            [-0.31 * S, 0.34 * S, L.hoodRearZ + 0.18 * S]
        ], [0.028 * S, 0.048 * S, 0.040 * S, 0.026 * S], 14, 8),
        matChrome
    );
    chassisPivot.add(exhaustPipe);

    // 5. Articulated Sculpted Hood (`hood_pivot`) with Side Louvers & Livery Decal
    const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', chassisPivot, [0, L.hoodPivotY, L.hoodRearZ], {
        role: 'hood_hinge', axes: ['x'], limitsDeg: { x: [-50, 0] }, defaultOpenRatio: openAmount
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [-openAmount * 0.78, 0, 0] });
    const hoodLen = L.noseZ - L.hoodRearZ + 0.02 * S;
    const hoodGeo = makeLoftSurface([
        [0, 0.0, 0.0],
        [0, -0.02 * S, hoodLen * 0.38],
        [0, -0.08 * S, hoodLen * 0.76],
        [0, -0.17 * S, hoodLen]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: L.cowlW * 0.48 },
        { t: 0.38, profile: 'd_trim', scaleX: 0.20 * S, scaleY: L.cowlW * 0.46 },
        { t: 0.76, profile: 'd_trim', scaleX: 0.15 * S, scaleY: L.cowlW * 0.36 },
        { t: 1.0, profile: 'd_trim', scaleX: 0.08 * S, scaleY: L.cowlW * 0.22 }
    ], { normalHint: [0, 1, 0], binormalHint: [1, 0, 0], tubularSeg: 14, radialSeg: 14 });
    const hoodMesh = markNamedPart(makeMesh('hood_cowl_shell', hoodGeo, matBody));
    hoodOffset.add(hoodMesh);
    hoodGeo.dispose();

    const powerDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.065 * S, hoodLen * 0.56, 0.024 * S, 2, 2.4, 0.78)), matAccent);
    powerDome.rotation.x = 0.16;
    powerDome.position.set(0, 0.095 * S, hoodLen * 0.34);
    hoodOffset.add(powerDome);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.045 * S, 0.10 * S, 0.24 * S, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.cowlW * 0.41), -0.03 * S, hoodLen * 0.42);
        hoodOffset.add(louver);
    }

    mountSurfaceDecal('hood_livery_decal', powerDome, matHoodDecal, [0.20 * S, 0.26 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: hoodOffset
    });

    // 6. Sculpted Rider Seat, Fuel Tank Shroud & Dash Console + Windshield
    const fuelTank = markNamedPart(makeMesh('fuel_tank_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.34 * S, 0.06 * S, 2, 2.3, 0.84)), matBody));
    fuelTank.position.set(0, L.tunnelTopY + 0.18 * S, 0.06 * S);
    const fuelCap = makeMesh('fuel_tank_cap', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 12), matTrim);
    fuelCap.position.set(0, L.tunnelTopY + 0.295 * S, 0.09 * S);
    chassisPivot.add(fuelTank, fuelCap);

    const seatBase = makeMesh('rider_seat_base', makeRoundedBox(0.38 * S, 0.14 * S, 0.72 * S, 0.04 * S, 2, 2.4), matTrim);
    seatBase.position.set(0, L.tunnelTopY + 0.13 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('rider_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.68 * S, 0.065 * S, 3, 2.25, 0.90)), matSeat));
    seatCushion.position.set(0, L.seatTopY - 0.06 * S, L.seatZ);
    const seatBolster = makeMesh('seat_rear_bolster', makeRoundedBox(0.34 * S, 0.12 * S, 0.16 * S, 0.045 * S, 2, 2.3), matAccent);
    seatBolster.rotation.x = 0.22;
    seatBolster.position.set(0, L.seatTopY + 0.01 * S, L.seatZ - 0.30 * S);
    chassisPivot.add(seatBase, seatCushion, seatBolster);

    const dashPod = markNamedPart(makeMesh('dash_instrument_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.14 * S, 0.20 * S, 0.03 * S, 2, 2.4)), matTrim));
    dashPod.rotation.x = -0.35;
    dashPod.position.set(0, L.hoodPivotY + 0.11 * S, L.hoodRearZ + 0.04 * S);
    chassisPivot.add(dashPod);

    mountSurfaceDecal('dash_screen_decal', dashPod, matDashDecal, [0.24 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: false, parent: chassisPivot
    });

    if (windshieldStyle !== 'none') {
        const isTall = windshieldStyle === 'tall_touring';
        const wsH = (isTall ? 0.42 : 0.20) * S;
        const wsW = (isTall ? 0.56 : 0.42) * S;
        const wsGeo = makeLoftSurface([
            [0, 0, 0],
            [0, wsH * 0.55, -0.10 * S],
            [0, wsH, -0.22 * S]
        ], [
            { t: 0, profile: 'd_trim', scaleX: 0.018 * S, scaleY: wsW * 0.50 },
            { t: 0.55, profile: 'd_trim', scaleX: 0.016 * S, scaleY: wsW * 0.47 },
            { t: 1, profile: 'd_trim', scaleX: 0.014 * S, scaleY: wsW * 0.36 }
        ], { normalHint: [0, 0, 1], binormalHint: [1, 0, 0], tubularSeg: 10, radialSeg: 12 });
        const wsGlass = markNamedPart(makeMesh('windshield_glass', wsGeo, matGlass, false));
        wsGlass.position.set(0, L.hoodPivotY + 0.14 * S, L.hoodRearZ + 0.08 * S);
        chassisPivot.add(wsGlass);
        wsGeo.dispose();

        const wsTrim = makeMesh('windshield_base_trim', makeRoundedBox(wsW * 0.92, 0.042 * S, 0.09 * S, 0.012 * S, 2, 2.4), matAccent);
        wsTrim.position.set(0, L.hoodPivotY + 0.14 * S, L.hoodRearZ + 0.08 * S);
        chassisPivot.add(wsTrim);
    }

    // 7. Articulated Handlebar Assembly (`handlebar_pivot`)
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.barPivotY, L.barPivotZ], {
        role: 'steering', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const barOffset = makeOffsetGroup(handlebarPivot, 'handlebar_offset', { rot: [-0.24, 0, 0] });
    const steerPost = makeMesh('steering_post', makeLatheProfile([[0, -0.22 * S], [0.024 * S, -0.22 * S], [0.024 * S, 0.14 * S], [0, 0.14 * S]], 10), matMetal);
    const riserClamp = makeMesh('handlebar_riser_clamp', makeRoundedBox(0.10 * S, 0.065 * S, 0.055 * S, 0.012 * S, 2, 2.4), matTrim);
    riserClamp.position.set(0, 0.14 * S, 0);
    const barTube = markNamedPart(makeMesh(
        'handlebar_tube',
        makeTaperedTube([
            [-0.41 * S, 0.17 * S, -0.09 * S],
            [-0.22 * S, 0.18 * S, -0.02 * S],
            [0, 0.15 * S, 0],
            [0.22 * S, 0.18 * S, -0.02 * S],
            [0.41 * S, 0.17 * S, -0.09 * S]
        ], L.rBar, 18, 8),
        matMetal
    ));
    const barPad = makeMesh('handlebar_center_pad', makeRoundedBox(0.18 * S, 0.055 * S, 0.065 * S, 0.02 * S, 2, 2.4), matAccent);
    barPad.position.set(0, 0.165 * S, 0.01 * S);
    barOffset.add(steerPost, riserClamp, barTube, barPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeRoundedBox(0.13 * S, 0.038 * S, 0.038 * S, 0.015 * S, 2, 2.4), matGrip);
        grip.rotation.y = sgn * 0.28;
        grip.position.set(sgn * 0.35 * S, 0.172 * S, -0.068 * S);
        const guard = makeMesh(`handguard_${tag}`, makeRoundedBox(0.14 * S, 0.095 * S, 0.026 * S, 0.012 * S, 2, 2.4), matBody);
        guard.rotation.y = sgn * 0.24;
        guard.position.set(sgn * 0.35 * S, 0.185 * S, 0.005 * S);
        const lever = makeMesh(`control_lever_${tag}`, makeRoundedBox(0.08 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4), matTrim);
        lever.position.set(sgn * 0.29 * S, 0.155 * S, -0.035 * S);
        barOffset.add(grip, guard, lever);
    }

    // 8. Twin Front Steering Skis (`steer_fl/fr_pivot`) & Double A-Arm Suspension
    const skiProfile = [
        [-0.46 * S, -0.046 * S],
        [-0.42 * S, -0.080 * S],
        [0.24 * S, -0.080 * S],
        [0.42 * S, -0.044 * S],
        [0.54 * S, 0.028 * S],
        [0.60 * S, 0.106 * S],
        [0.56 * S, 0.120 * S],
        [0.48 * S, 0.048 * S],
        [0.36 * S, -0.018 * S],
        [0.22 * S, -0.052 * S],
        [-0.42 * S, -0.052 * S]
    ];
    const skiGeo = makeBeveledExtrude(skiProfile, 0.16 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sx = sgn * L.skiHalfW;

        // Stationary Suspension Upright Spindle & Double A-Arms
        const spindle = makeMesh(`ski_spindle_${side}`, makeRoundedBox(0.06 * S, 0.25 * S, 0.065 * S, 0.016 * S, 2, 2.4), matMetal);
        spindle.position.set(sx, L.skiPivotY + 0.15 * S, L.frontSkiZ);
        chassisPivot.add(spindle);

        makeStrutBetween(`a_arm_lower_f_${side}`, [sgn * 0.20 * S, 0.25 * S, L.frontSkiZ + 0.14 * S], [sx, L.skiPivotY + 0.08 * S, L.frontSkiZ], 0.017 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`a_arm_lower_r_${side}`, [sgn * 0.20 * S, 0.25 * S, L.frontSkiZ - 0.14 * S], [sx, L.skiPivotY + 0.08 * S, L.frontSkiZ], 0.017 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`a_arm_upper_f_${side}`, [sgn * 0.20 * S, 0.42 * S, L.frontSkiZ + 0.11 * S], [sx, L.skiPivotY + 0.24 * S, L.frontSkiZ], 0.014 * S, matMetal, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`a_arm_upper_r_${side}`, [sgn * 0.20 * S, 0.42 * S, L.frontSkiZ - 0.11 * S], [sx, L.skiPivotY + 0.24 * S, L.frontSkiZ], 0.014 * S, matMetal, { parent: chassisPivot, embed: 0.02 * S });

        const shockTop = [sgn * 0.25 * S, 0.56 * S, L.frontSkiZ];
        const shockBot = [sgn * (L.skiHalfW - 0.06 * S), L.skiPivotY + 0.11 * S, L.frontSkiZ];
        makeStrutBetween(`front_shock_rod_${side}`, shockTop, shockBot, 0.013 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`front_shock_spring_${side}`, [
            shockTop[0] + (shockBot[0] - shockTop[0]) * 0.18,
            shockTop[1] + (shockBot[1] - shockTop[1]) * 0.18,
            L.frontSkiZ
        ], [
            shockTop[0] + (shockBot[0] - shockTop[0]) * 0.72,
            shockTop[1] + (shockBot[1] - shockTop[1]) * 0.72,
            L.frontSkiZ
        ], 0.032 * S, matSpring, { parent: chassisPivot, embed: 0.005 * S });

        // Steerable Ski Pivot
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sx, L.skiPivotY, L.frontSkiZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
        }));
        const skiBlade = markNamedPart(makeMesh(`front_ski_blade_${side}`, skiGeo, matTrim));
        const keelRunner = makeMesh(`ski_keel_runner_${side}`, makeRoundedBox(0.026 * S, 0.022 * S, 0.66 * S, 0.006 * S, 1, 2.4), matMetal);
        keelRunner.position.set(0, -0.090 * S, -0.08 * S);
        const skiSaddle = makeMesh(`ski_saddle_${side}`, makeRoundedBox(0.095 * S, 0.075 * S, 0.14 * S, 0.016 * S, 2, 2.4), matAccent);
        skiSaddle.position.set(0, -0.022 * S, 0);
        const skiLoop = makeMesh(
            `ski_grab_loop_${side}`,
            makeTaperedTube([
                [0, -0.045 * S, 0.30 * S],
                [0, 0.065 * S, 0.42 * S],
                [0, 0.145 * S, 0.56 * S],
                [0, 0.105 * S, 0.59 * S]
            ], 0.014 * S, 12, 7),
            matAccent
        );
        steerPivot.add(skiBlade, keelRunner, skiSaddle, skiLoop);
        addAutoCollider(steerPivot, { name: `col_ski_${side}`, type: 'box', parentNode: steerPivot, layer: 'vehicle' });
    }
    skiGeo.dispose();

    // 9. Optional Expedition Cargo Rack + Asymmetric Jerrycan & Whip Antenna
    if (hasCargoRack) {
        const rackZ = L.trackRearZ + 0.24 * S;
        const rackFrame = markNamedPart(makeMesh(
            'rear_cargo_rack',
            makeTaperedTube([
                [-L.tunnelW * 0.46, L.tunnelTopY + 0.06 * S, rackZ + 0.22 * S],
                [-L.tunnelW * 0.46, L.tunnelTopY + 0.15 * S, rackZ + 0.20 * S],
                [-L.tunnelW * 0.46, L.tunnelTopY + 0.15 * S, rackZ - 0.24 * S],
                [L.tunnelW * 0.46, L.tunnelTopY + 0.15 * S, rackZ - 0.24 * S],
                [L.tunnelW * 0.46, L.tunnelTopY + 0.15 * S, rackZ + 0.20 * S],
                [L.tunnelW * 0.46, L.tunnelTopY + 0.06 * S, rackZ + 0.22 * S]
            ], 0.015 * S, 16, 7),
            matTrim
        ));
        const cargoBox = markNamedPart(makeMesh('expedition_cargo_case', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.34 * S, 0.028 * S, 2, 2.4)), matTrim));
        cargoBox.position.set(0.02 * S, L.tunnelTopY + 0.18 * S, rackZ - 0.02 * S);
        const cargoLid = makeMesh('expedition_cargo_lid', makeRoundedBox(0.39 * S, 0.042 * S, 0.35 * S, 0.014 * S, 2, 2.4), matAccent);
        cargoLid.position.set(0.02 * S, L.tunnelTopY + 0.30 * S, rackZ - 0.02 * S);

        // Asymmetric right-side expedition fuel jerrycan (-X)
        const jerrycan = markNamedPart(makeMesh('side_fuel_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matJerrycan));
        jerrycan.position.set(-L.tunnelW * 0.46 - 0.045 * S, L.tunnelTopY + 0.16 * S, rackZ + 0.02 * S);
        const jerryCap = makeMesh('jerrycan_cap', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 8), matTrim);
        jerryCap.position.set(-L.tunnelW * 0.46 - 0.045 * S, L.tunnelTopY + 0.275 * S, rackZ + 0.06 * S);

        // Asymmetric left-side flexible whip radio antenna (+X) with beacon tip
        const whipMast = markNamedPart(makeMesh(
            'rescue_whip_antenna',
            makeTaperedTube([
                [L.tunnelW * 0.45, L.tunnelTopY + 0.12 * S, rackZ - 0.20 * S],
                [L.tunnelW * 0.46, L.tunnelTopY + 0.48 * S, rackZ - 0.25 * S],
                [L.tunnelW * 0.47, L.tunnelTopY + 0.82 * S, rackZ - 0.34 * S]
            ], [0.011 * S, 0.007 * S, 0.005 * S], 10, 6),
            matTrim
        ));
        const whipBeacon = makeMesh('antenna_beacon_tip', makeRoundedBox(0.032 * S, 0.042 * S, 0.032 * S, 0.012 * S, 2, 2.4), matBeacon, false);
        whipBeacon.position.set(L.tunnelW * 0.47, L.tunnelTopY + 0.835 * S, rackZ - 0.345 * S);

        chassisPivot.add(rackFrame, cargoBox, cargoLid, jerrycan, jerryCap, whipMast, whipBeacon);
    }

    // 10. Sockets & Primary Collider
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY + 0.015 * S, L.seatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.tunnelTopY + (hasCargoRack ? 0.33 : 0.09) * S, L.trackRearZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_exhaust', chassisPivot, [-0.32 * S, 0.34 * S, L.hoodRearZ + 0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_snowmobile_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rDrive.toFixed(4)),
            wheelbase: Number((L.frontSkiZ - L.trackRearZ).toFixed(4))
        }
    });
}