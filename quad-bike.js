// Asset: quad_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'quad_bike',
    name: 'Trailblazer Quad Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'offroad_atv', 'cargo_rack'],
    sceneTags: ['vehicle', 'quad_bike', 'atv', 'offroad', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rally_crimson', options: ['rally_crimson', 'ranger_olive', 'desert_ochre', 'cobalt_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.20, min: 1.98, max: 2.42, step: 0.11 },
        hasUtilityRacks: { type: 'boolean', group: 'structure', default: true },
        steerAngle: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rally Trailblazer', values: { colorway: 'rally_crimson', accentColor: '', chassisLength: 2.20, hasUtilityRacks: true, steerAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sport ATV', values: { colorway: 'cobalt_sport', accentColor: '', chassisLength: 1.98, hasUtilityRacks: false, steerAngle: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Ranger Expedition', values: { colorway: 'ranger_olive', accentColor: '', chassisLength: 2.42, hasUtilityRacks: true, steerAngle: 0.25, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Trail Patrol', values: { colorway: 'ranger_olive', accentColor: '#00E5FF', chassisLength: 2.31, hasUtilityRacks: true, steerAngle: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Dune Racer', values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', chassisLength: 2.09, hasUtilityRacks: false, steerAngle: -0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['offroad_trail_buggy', 'atv_utility_trailer', 'dirt_moto_cross', 'camp_gear_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rally_crimson', 'ranger_olive', 'desert_ochre', 'cobalt_sport'], 'rally_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 1.98, 2.42, 2.20);
    const hasUtilityRacks = options.hasUtilityRacks !== undefined ? Boolean(options.hasUtilityRacks) : true;
    const steerAngle = clamp(options.steerAngle, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasUtilityRacks, steerAngle, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rally_crimson: { body: '#C93B4B', trim: '#262B33', frame: '#3A414A', spring: '#FF9E2C', rim: '#B8C4D0', seat: '#2D2724', light: '#FFF3D6', flag: '#FF5A36' },
        ranger_olive: { body: '#3B6E4C', trim: '#23282C', frame: '#363C42', spring: '#D4A24C', rim: '#8C96A0', seat: '#4A3321', light: '#00E5FF', flag: '#FF9E2C' },
        desert_ochre: { body: '#D99B38', trim: '#2B2826', frame: '#3F3A36', spring: '#C93B4B', rim: '#C8B89A', seat: '#5A3A22', light: '#FFE4A8', flag: '#C93B4B' },
        cobalt_sport: { body: '#2F6FD6', trim: '#202630', frame: '#333B46', spring: '#00E5FF', rim: '#D2DCE6', seat: '#242933', light: '#00E5FF', flag: '#FFBE0B' }
    };
    const pal = PALETTES[colorway] || PALETTES.rally_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const springHex = resolveHex(accentColor, pal.spring);
    const steerRad = steerAngle * (26 * Math.PI / 180);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.28 * S,
        rWheel: 0.33 * S,
        rTireCore: 0.316 * S,
        tireW: 0.26 * S,
        trackHalfW: 0.52 * S,
        frontAxleZ: chassisLength * 0.34 * S,
        rearAxleZ: -chassisLength * 0.34 * S,
        groundClearance: 0.28 * S,
        frameTopY: 0.66 * S,
        fenderY: 0.78 * S,
        tankTopY: 0.96 * S,
        seatY: 0.85 * S,
        seatZ: -0.18 * S,
        stemBaseY: 0.68 * S,
        stemBaseZ: 0.44 * S,
        stemTopY: 1.08 * S,
        stemTopZ: 0.28 * S,
        rearRackY: 0.87 * S,
        rearRackZ: -chassisLength * 0.34 * S,
        frontRackY: 0.89 * S,
        frontRackZ: chassisLength * 0.30 * S,
        mufflerY: 0.60 * S,
        hasUtilityRacks
    });

    const sm = roleProfile.smoothness || 2.35;
    const matBody = makeMat('mat_quad_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.65, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_quad_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_quad_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.78
    });
    const matChrome = makeMat('mat_quad_chrome', 'metal_hardware', {
        color: '#CDD7E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_quad_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSpring = makeMat('mat_quad_spring', 'cloth_accent', {
        color: springHex, roughness: 0.32, metalness: 0.24
    });
    const matSeat = makeMat('mat_quad_seat', 'organic_skin', {
        color: pal.seat, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matGrip = makeMat('mat_quad_grip', 'secondary_trim', {
        color: '#1C2026', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_quad_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_quad_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_quad_rotor', 'metal_hardware', {
        color: '#737C88', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_quad_caliper', 'primary_surface', {
        color: springHex, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matFlag = makeMat('mat_quad_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.62, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_quad_glass', 'glass_clear', {
        color: '#A9DFF8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_quad_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_quad_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const dashDecalMat = makeCanvasDecal('mat_quad_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0E141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3A4E';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.56, h * 0.30, Math.PI * 0.82, Math.PI * 1.85);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('48', w * 0.34, h * 0.65, w * 0.42);
        ctx.fillStyle = '#8FA4B8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('KM/H', w * 0.34, h * 0.80, w * 0.40);
        ctx.fillStyle = '#4ADE80';
        ctx.fillRect(w * 0.62, h * 0.26, w * 0.24, 22);
        ctx.fillStyle = lightHex;
        ctx.fillRect(w * 0.62, h * 0.44, w * 0.18, 22);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.62, h * 0.62, w * 0.14, 22);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('4WD', w * 0.62, h * 0.84, w * 0.28);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        emissive: lightHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_quad_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222B';
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 36);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('4x4', w * 0.5, h * 0.56, w * 0.76);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('TRAILBLAZER', w * 0.5, h * 0.78, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rally_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.spring);
        if (matByName.mat_quad_body) matByName.mat_quad_body.color.set(p.body);
        if (matByName.mat_quad_trim) matByName.mat_quad_trim.color.set(p.trim);
        if (matByName.mat_quad_frame) matByName.mat_quad_frame.color.set(p.frame);
        if (matByName.mat_quad_rim) matByName.mat_quad_rim.color.set(p.rim);
        if (matByName.mat_quad_seat) matByName.mat_quad_seat.color.set(p.seat);
        if (matByName.mat_quad_spring) matByName.mat_quad_spring.color.set(sx);
        if (matByName.mat_quad_caliper) matByName.mat_quad_caliper.color.set(sx);
        if (matByName.mat_quad_flag) matByName.mat_quad_flag.color.set(p.flag);
        if (matByName.mat_quad_headlight) {
            matByName.mat_quad_headlight.color.set(lx);
            setDayEmissive(matByName.mat_quad_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_quad_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Tubular Cradle Frame, Belly Skid Plate & Running Boards
    const bellyPan = makeMesh('belly_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.06 * S, L.length * 0.62, 0.014 * S, 2, sm)), matFrame);
    bellyPan.position.set(0, L.groundClearance + 0.03 * S, 0.02 * S);
    const frontBash = makeMesh('front_bash_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.045 * S, 0.34 * S, 0.012 * S, 2, sm)), matChrome);
    frontBash.position.set(0, L.groundClearance + 0.13 * S, L.frontAxleZ + 0.10 * S);
    frontBash.rotation.x = -0.58;
    chassisPivot.add(bellyPan, frontBash);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_lower_rail_${tag}`, [sgn * 0.21 * S, L.groundClearance + 0.05 * S, L.rearAxleZ + 0.04 * S], [sgn * 0.21 * S, L.groundClearance + 0.05 * S, L.frontAxleZ + 0.06 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`frame_upper_rail_${tag}`, [sgn * 0.19 * S, L.frameTopY, L.rearAxleZ - 0.06 * S], [sgn * 0.19 * S, L.frameTopY + 0.04 * S, L.frontAxleZ - 0.04 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`frame_front_down_${tag}`, [sgn * 0.19 * S, L.frameTopY + 0.04 * S, L.frontAxleZ - 0.04 * S], [sgn * 0.21 * S, L.groundClearance + 0.05 * S, L.frontAxleZ + 0.06 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`frame_rear_down_${tag}`, [sgn * 0.19 * S, L.frameTopY, L.rearAxleZ - 0.06 * S], [sgn * 0.21 * S, L.groundClearance + 0.05 * S, L.rearAxleZ + 0.04 * S], 0.022 * S, matFrame, { parent: chassisPivot });

        const footwell = makeMesh(`footwell_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.05 * S, 0.56 * S, 0.012 * S, 2, sm)), matTrim);
        footwell.position.set(sgn * 0.34 * S, L.groundClearance + 0.09 * S, -0.02 * S);
        const heelGuard = makeMesh(`heel_guard_${tag}`, makeRoundedBox(0.24 * S, 0.22 * S, 0.045 * S, 0.010 * S, 2, sm), matTrim);
        heelGuard.position.set(sgn * 0.34 * S, L.groundClearance + 0.19 * S, -0.28 * S);
        heelGuard.rotation.x = 0.24;
        const footPeg = makeMesh(`foot_peg_${tag}`, makeRoundedBox(0.18 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.4), matChrome);
        footPeg.position.set(sgn * 0.37 * S, L.groundClearance + 0.125 * S, -0.06 * S);
        chassisPivot.add(footwell, heelGuard, footPeg);
    }

    // 2. Exposed Engine Block, Cooling Fins & Asymmetric Right-Side Exhaust Muffler
    const crankcase = makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.42 * S, 0.035 * S, 2, sm)), matFrame);
    crankcase.position.set(0, L.groundClearance + 0.17 * S, 0.04 * S);
    const cylBlock = makeMesh('engine_cylinder', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.024 * S, 2, sm), matTrim);
    cylBlock.position.set(0, L.groundClearance + 0.34 * S, 0.08 * S);
    const engineGroup = makeGroup('engine_details');
    engineGroup.add(crankcase, cylBlock);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`engine_fin_${i}`, makeRoundedBox(0.28 * S, 0.018 * S, 0.27 * S, 0.006 * S, 1, 2.4), matChrome);
        fin.position.set(0, L.groundClearance + (0.27 + i * 0.045) * S, 0.08 * S);
        engineGroup.add(fin);
    }
    const clutchCoverGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.072 * S, 0.058 * S], [0, 0.058 * S]], 12);
    clutchCoverGeo.rotateZ(-Math.PI * 0.5);
    const clutchCoverL = makeMesh('engine_clutch_l', clutchCoverGeo, matChrome);
    clutchCoverL.position.set(0.17 * S, L.groundClearance + 0.16 * S, 0.02 * S);
    const clutchCoverR = makeMesh('engine_clutch_r', clutchCoverGeo, matChrome);
    clutchCoverR.rotation.y = Math.PI;
    clutchCoverR.position.set(-0.17 * S, L.groundClearance + 0.16 * S, 0.02 * S);
    clutchCoverGeo.dispose();
    engineGroup.add(clutchCoverL, clutchCoverR);
    chassisPivot.add(engineGroup);

    const headerGeo = makeTaperedTube([
        [-0.08 * S, L.groundClearance + 0.36 * S, 0.20 * S],
        [-0.22 * S, L.groundClearance + 0.33 * S, 0.24 * S],
        [-0.25 * S, L.groundClearance + 0.27 * S, -0.06 * S],
        [-0.24 * S, L.mufflerY - 0.04 * S, -0.46 * S]
    ], 0.024 * S, 14, 8);
    const headerPipe = makeMesh('exhaust_header_r', headerGeo, matChrome);
    headerGeo.dispose();
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0.01 * S], [0.064 * S, 0.05 * S],
        [0.064 * S, 0.44 * S], [0.046 * S, 0.48 * S], [0.028 * S, 0.50 * S], [0, 0.50 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matChrome));
    muffler.position.set(-0.24 * S, L.mufflerY, -0.44 * S);
    muffler.rotation.x = -0.10;
    mufflerGeo.dispose();
    const heatShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.032 * S, 0.095 * S, 0.32 * S, 0.010 * S, 2, sm), matTrim);
    heatShield.position.set(-0.295 * S, L.mufflerY + 0.02 * S, -0.66 * S);
    heatShield.rotation.x = -0.10;
    chassisPivot.add(headerPipe, muffler, heatShield);

    // 3. Sculpted Body Fairings, Fuel Tank, Contoured Saddle & Flared Fenders
    const coreShroud = markNamedPart(makeMesh('body_center_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.24 * S, L.length * 0.56, 0.055 * S, 3, sm, 0.92)), matBody));
    coreShroud.position.set(0, L.frameTopY + 0.09 * S, 0.04 * S);

    const tankGeo = makeLoftSurface([
        [0, L.frameTopY + 0.16 * S, 0.02 * S],
        [0, L.tankTopY - 0.04 * S, 0.24 * S],
        [0, L.tankTopY - 0.06 * S, 0.50 * S],
        [0, L.frameTopY + 0.14 * S, 0.68 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.21 * S, scaleY: 0.11 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.25 * S, scaleY: 0.15 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.13 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.08 * S }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const fuelTank = markNamedPart(makeMesh('fuel_tank_shell', tankGeo, matBody));
    tankGeo.dispose();

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.024 * S], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const fuelCap = makeMesh('fuel_tank_cap', fuelCapGeo, matBrass);
    fuelCap.position.set(0, L.tankTopY + 0.02 * S, 0.28 * S);
    fuelCapGeo.dispose();

    const saddleGeo = makeLoftSurface([
        [0, L.seatY - 0.02 * S, 0.06 * S],
        [0, L.seatY - 0.06 * S, -0.18 * S],
        [0, L.seatY - 0.04 * S, -0.44 * S],
        [0, L.seatY + 0.01 * S, -0.62 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.08 * S },
        { t: 0.42, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.10 * S },
        { t: 0.80, profile: 'd_trim', scaleX: 0.23 * S, scaleY: 0.11 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.08 * S }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const saddleMesh = markNamedPart(makeMesh('rider_saddle', saddleGeo, matSeat));
    saddleGeo.dispose();

    const noseHood = markNamedPart(makeMesh('front_nose_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.56 * S, 0.05 * S, 3, sm, 0.84)), matBody));
    noseHood.position.set(0, L.fenderY + 0.02 * S, L.frontAxleZ + 0.02 * S);
    noseHood.rotation.x = 0.16;

    const radGrille = makeMesh('front_radiator_grille', makeRecessedPanel(0.42 * S, 0.20 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    radGrille.position.set(0, L.fenderY - 0.14 * S, L.frontAxleZ + 0.25 * S);
    radGrille.rotation.x = 0.14;

    const rearDeck = markNamedPart(makeMesh('rear_fender_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.16 * S, 0.62 * S, 0.045 * S, 3, sm, 0.90)), matBody));
    rearDeck.position.set(0, L.fenderY - 0.01 * S, L.rearAxleZ - 0.02 * S);

    chassisPivot.add(coreShroud, fuelTank, fuelCap, saddleMesh, noseHood, radGrille, rearDeck);

    // Mount 512px Front Nose Badge Decal on noseHood
    mountSurfaceDecal('nose_4x4_badge', noseHood, badgeDecalMat, [0.28 * S, 0.14 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.06 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // Flared Front & Rear Wheel Fenders (Well above tires: fenderY = 0.78*S vs tire top 0.66*S)
    const frontFenderShape = [
        [-0.30 * S, 0.02 * S], [-0.22 * S, 0.09 * S], [0.10 * S, 0.10 * S],
        [0.32 * S, 0.03 * S], [0.28 * S, -0.05 * S], [0.06 * S, 0.03 * S], [-0.24 * S, -0.04 * S]
    ];
    const frontFenderGeo = makeBeveledExtrude(frontFenderShape, 0.34 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 });
    const rearFenderShape = [
        [-0.32 * S, -0.03 * S], [-0.14 * S, 0.08 * S], [0.20 * S, 0.09 * S],
        [0.30 * S, 0.01 * S], [0.24 * S, -0.06 * S], [0.04 * S, 0.02 * S], [-0.26 * S, -0.08 * S]
    ];
    const rearFenderGeo = makeBeveledExtrude(rearFenderShape, 0.36 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fFender = makeMesh(`fender_front_${tag}`, frontFenderGeo, matBody);
        fFender.position.set(sgn * 0.44 * S, L.fenderY - 0.01 * S, L.frontAxleZ);
        const fLip = makeMesh(`fender_flare_f${tag}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.56 * S, 0.014 * S, 2, sm), matTrim);
        fLip.position.set(sgn * 0.61 * S, L.fenderY + 0.01 * S, L.frontAxleZ);

        const rFender = makeMesh(`fender_rear_${tag}`, rearFenderGeo, matBody);
        rFender.position.set(sgn * 0.44 * S, L.fenderY - 0.01 * S, L.rearAxleZ);
        const rLip = makeMesh(`fender_flare_r${tag}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.58 * S, 0.014 * S, 2, sm), matTrim);
        rLip.position.set(sgn * 0.62 * S, L.fenderY + 0.01 * S, L.rearAxleZ);

        // Twin Front Recessed Headlights
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.20 * S, 0.11 * S, 0.08 * S, 0.018 * S, 0.036 * S, 0.008 * S), matTrim);
        hlPod.position.set(sgn * 0.26 * S, L.fenderY + 0.01 * S, L.frontAxleZ + 0.25 * S);
        hlPod.rotation.y = sgn * 0.16;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.265 * S, L.fenderY + 0.01 * S, L.frontAxleZ + 0.28 * S);
        hlLens.rotation.y = sgn * 0.16;

        chassisPivot.add(fFender, fLip, rFender, rLip, hlPod, hlLens);
    }
    frontFenderGeo.dispose();
    rearFenderGeo.dispose();

    // Rear Brake Light Bar & License/Trail Plate
    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.32 * S, 0.085 * S, 0.06 * S, 0.016 * S, 0.028 * S, 0.006 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.fenderY - 0.02 * S, L.rearAxleZ - 0.31 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.26 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, L.fenderY - 0.02 * S, L.rearAxleZ - 0.335 * S);
    chassisPivot.add(tlBezel, tlLens);

    // 4. Asymmetric Left-Side Trail Canister & Flexible Safety Whip Flag
    const fuelPack = makeMesh('side_fuel_canister_l', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.22 * S, 0.20 * S, 0.022 * S, 2, sm)), matFlag);
    fuelPack.position.set(0.30 * S, L.fenderY - 0.17 * S, L.rearAxleZ + 0.06 * S);
    const fuelPackStrap = makeMesh('side_fuel_strap_l', makeRoundedBox(0.105 * S, 0.04 * S, 0.215 * S, 0.008 * S, 1, 2.4), matTrim);
    fuelPackStrap.position.set(0.30 * S, L.fenderY - 0.17 * S, L.rearAxleZ + 0.06 * S);
    chassisPivot.add(fuelPack, fuelPackStrap);

    const whipGeo = makeTaperedTube([
        [0.34 * S, L.fenderY + 0.04 * S, L.rearAxleZ - 0.24 * S],
        [0.36 * S, L.fenderY + 0.42 * S, L.rearAxleZ - 0.32 * S],
        [0.38 * S, L.fenderY + 0.78 * S, L.rearAxleZ - 0.44 * S]
    ], [0.011 * S, 0.008 * S, 0.005 * S], 10, 6);
    const whipPole = makeMesh('trail_whip_antenna_l', whipGeo, matTrim);
    whipGeo.dispose();
    const flagShape = [[0, 0], [-0.22 * S, -0.05 * S], [0, -0.14 * S]];
    const flagGeo = makeBeveledExtrude(flagShape, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const whipFlag = makeMesh('trail_whip_flag_l', flagGeo, matFlag);
    whipFlag.position.set(0.38 * S, L.fenderY + 0.76 * S, L.rearAxleZ - 0.44 * S);
    flagGeo.dispose();
    chassisPivot.add(whipPole, whipFlag);

    // 5. Structure Knob: Utility Racks, Front Bullbar/Winch & Rear Dry-Box vs. Sport Bumper/Grab Bar
    if (hasUtilityRacks) {
        const rackGroup = markNamedPart(makeGroup('utility_racks_assembly'));
        const fz1 = L.frontRackZ - 0.16 * S;
        const fz2 = L.frontRackZ + 0.22 * S;
        const frW = 0.44 * S;
        makeStrutBetween('front_rack_rail_f', [-frW, L.frontRackY, fz2], [frW, L.frontRackY, fz2], 0.016 * S, matFrame, { parent: rackGroup });
        makeStrutBetween('front_rack_rail_b', [-frW, L.frontRackY, fz1], [frW, L.frontRackY, fz1], 0.016 * S, matFrame, { parent: rackGroup });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`front_rack_side_${tag}`, [sgn * frW, L.frontRackY, fz1], [sgn * frW, L.frontRackY, fz2], 0.016 * S, matFrame, { parent: rackGroup });
            makeStrutBetween(`front_rack_post_f${tag}`, [sgn * 0.34 * S, L.fenderY + 0.02 * S, fz2 - 0.04 * S], [sgn * 0.34 * S, L.frontRackY, fz2 - 0.04 * S], 0.015 * S, matFrame, { parent: rackGroup });
            makeStrutBetween(`front_rack_post_b${tag}`, [sgn * 0.34 * S, L.fenderY + 0.03 * S, fz1 + 0.04 * S], [sgn * 0.34 * S, L.frontRackY, fz1 + 0.04 * S], 0.015 * S, matFrame, { parent: rackGroup });
        }
        for (const rx of [-0.22 * S, 0, 0.22 * S]) {
            makeStrutBetween(`front_rack_bar_${Math.round(rx * 100)}`, [rx, L.frontRackY, fz1], [rx, L.frontRackY, fz2], 0.012 * S, matFrame, { parent: rackGroup });
        }

        // Front Tubular Bullbar & Winch Fairlead
        const bullZ = L.frontAxleZ + 0.36 * S;
        makeStrutBetween('front_bullbar_top', [-0.40 * S, L.fenderY + 0.04 * S, bullZ], [0.40 * S, L.fenderY + 0.04 * S, bullZ], 0.020 * S, matFrame, { parent: rackGroup });
        makeStrutBetween('front_bullbar_bot', [-0.34 * S, L.fenderY - 0.24 * S, bullZ - 0.04 * S], [0.34 * S, L.fenderY - 0.24 * S, bullZ - 0.04 * S], 0.020 * S, matFrame, { parent: rackGroup });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`front_bullbar_upright_${tag}`, [sgn * 0.34 * S, L.fenderY - 0.24 * S, bullZ - 0.04 * S], [sgn * 0.40 * S, L.fenderY + 0.04 * S, bullZ], 0.019 * S, matFrame, { parent: rackGroup });
            makeStrutBetween(`front_bullbar_tie_${tag}`, [sgn * 0.26 * S, L.fenderY - 0.24 * S, bullZ - 0.04 * S], [sgn * 0.21 * S, L.groundClearance + 0.14 * S, L.frontAxleZ + 0.08 * S], 0.018 * S, matFrame, { parent: rackGroup });
        }
        const winchBox = makeMesh('front_winch_drum', makeRoundedBox(0.22 * S, 0.11 * S, 0.018 * S, 2, sm), matTrim);
        winchBox.position.set(0, L.fenderY - 0.22 * S, bullZ - 0.06 * S);
        const winchHook = makeMesh('front_winch_hook', makeRoundedBox(0.065 * S, 0.065 * S, 0.045 * S, 0.012 * S, 1, 2.4), matBrass);
        winchHook.position.set(0, L.fenderY - 0.22 * S, bullZ + 0.01 * S);
        rackGroup.add(winchBox, winchHook);

        // Rear Cargo Rack + Waterproof Dry-Box with Brass Latches
        const rz1 = L.rearRackZ - 0.24 * S;
        const rz2 = L.rearRackZ + 0.18 * S;
        const rrW = 0.48 * S;
        makeStrutBetween('rear_rack_rail_f', [-rrW, L.rearRackY, rz2], [rrW, L.rearRackY, rz2], 0.016 * S, matFrame, { parent: rackGroup });
        makeStrutBetween('rear_rack_rail_b', [-rrW, L.rearRackY, rz1], [rrW, L.rearRackY, rz1], 0.016 * S, matFrame, { parent: rackGroup });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rear_rack_side_${tag}`, [sgn * rrW, L.rearRackY, rz1], [sgn * rrW, L.rearRackY, rz2], 0.016 * S, matFrame, { parent: rackGroup });
            makeStrutBetween(`rear_rack_post_f${tag}`, [sgn * 0.36 * S, L.fenderY + 0.02 * S, rz2 - 0.04 * S], [sgn * 0.36 * S, L.rearRackY, rz2 - 0.04 * S], 0.015 * S, matFrame, { parent: rackGroup });
            makeStrutBetween(`rear_rack_post_b${tag}`, [sgn * 0.36 * S, L.fenderY + 0.02 * S, rz1 + 0.04 * S], [sgn * 0.36 * S, L.rearRackY, rz1 + 0.04 * S], 0.015 * S, matFrame, { parent: rackGroup });
        }
        const dryBox = markNamedPart(makeMesh('rear_cargo_drybox', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.20 * S, 0.32 * S, 0.028 * S, 2, sm)), matTrim));
        dryBox.position.set(0, L.rearRackY + 0.105 * S, L.rearRackZ - 0.04 * S);
        const dryBoxLid = makeMesh('rear_cargo_lid', makeRoundedBox(0.56 * S, 0.055 * S, 0.34 * S, 0.016 * S, 2, sm), matBody);
        dryBoxLid.position.set(0, L.rearRackY + 0.21 * S, L.rearRackZ - 0.04 * S);
        rackGroup.add(dryBox, dryBoxLid);
        for (const sgn of [-1, 1]) {
            const latch = makeMesh(`rear_cargo_latch_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.065 * S, 0.025 * S, 0.006 * S, 1, 2.4), matBrass);
            latch.position.set(sgn * 0.16 * S, L.rearRackY + 0.18 * S, L.rearRackZ - 0.205 * S);
            rackGroup.add(latch);
        }
        chassisPivot.add(rackGroup);
    } else {
        const sportBumperZ = L.frontAxleZ + 0.31 * S;
        makeStrutBetween('sport_front_bumper', [-0.26 * S, L.fenderY - 0.18 * S, sportBumperZ], [0.26 * S, L.fenderY - 0.18 * S, sportBumperZ], 0.019 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween('sport_rear_grabbar', [-0.24 * S, L.fenderY + 0.03 * S, L.rearAxleZ - 0.35 * S], [0.24 * S, L.fenderY + 0.03 * S, L.rearAxleZ - 0.35 * S], 0.017 * S, matChrome, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sport_bumper_arm_${tag}`, [sgn * 0.26 * S, L.fenderY - 0.18 * S, sportBumperZ], [sgn * 0.21 * S, L.groundClearance + 0.14 * S, L.frontAxleZ + 0.06 * S], 0.017 * S, matChrome, { parent: chassisPivot });
            makeStrutBetween(`sport_grab_arm_${tag}`, [sgn * 0.24 * S, L.fenderY + 0.03 * S, L.rearAxleZ - 0.35 * S], [sgn * 0.22 * S, L.fenderY - 0.02 * S, L.rearAxleZ - 0.18 * S], 0.016 * S, matChrome, { parent: chassisPivot });
        }
    }

    // 6. Articulated Handlebar Assembly (Zeroed Pivot + Preview Steer Offset)
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.stemTopY, L.stemTopZ], {
        role: 'steering_handlebar', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-34, 34] }
    }));
    const handlebarOffset = makeOffsetGroup(handlebarPivot, 'handlebar_steer_offset', { rot: [0, steerRad, 0] });

    makeStrutBetween('steering_column_stem', [0, L.stemBaseY - L.stemTopY, L.stemBaseZ - L.stemTopZ], [0, 0.02 * S, 0], 0.024 * S, matFrame, { parent: handlebarOffset });
    const stemClamp = makeMesh('handlebar_clamp', makeRoundedBox(0.11 * S, 0.065 * S, 0.085 * S, 0.014 * S, 2, sm), matChrome);
    handlebarOffset.add(stemClamp);

    const barGeo = makeTaperedTube([
        [-0.41 * S, 0.07 * S, -0.07 * S],
        [-0.22 * S, 0.08 * S, 0.01 * S],
        [0, 0.02 * S, 0.01 * S],
        [0.22 * S, 0.08 * S, 0.01 * S],
        [0.41 * S, 0.07 * S, -0.07 * S]
    ], 0.016 * S, 16, 8);
    const barMesh = makeMesh('handlebar_tube', barGeo, matChrome);
    barGeo.dispose();
    handlebarOffset.add(barMesh);

    const dashPod = makeMesh('handlebar_dash_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.095 * S, 0.12 * S, 0.020 * S, 2, sm)), matTrim);
    dashPod.position.set(0, 0.09 * S, 0.06 * S);
    dashPod.rotation.x = -0.52;
    handlebarOffset.add(dashPod);
    mountSurfaceDecal('handlebar_dash_screen', dashPod, dashDecalMat, [0.155 * S, 0.078 * S], {
        face: '+y', surfaceOffset: 0.004 * S, conformToSurface: false, parent: handlebarOffset
    });

    const auxLamp = makeMesh('handlebar_aux_light', makeRoundedBox(0.13 * S, 0.055 * S, 0.05 * S, 0.012 * S, 1, 2.5), matHeadlight, false);
    auxLamp.position.set(0, 0.095 * S, 0.12 * S);
    const auxVisor = makeMesh('handlebar_aux_glass', makeRoundedBox(0.14 * S, 0.062 * S, 0.016 * S, 0.008 * S, 1, 2.5), matGlass, false);
    auxVisor.position.set(0, 0.095 * S, 0.148 * S);
    handlebarOffset.add(auxLamp, auxVisor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.13 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 10);
        gripGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip);
        grip.position.set(sgn * 0.29 * S, 0.073 * S, -0.025 * S);
        grip.rotation.y = sgn * 0.34;
        gripGeo.dispose();

        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * 0.33 * S, 0.068 * S, 0.032 * S);
        lever.rotation.y = sgn * 0.28;

        const guard = makeMesh(`hand_guard_${tag}`, makeRoundedBox(0.15 * S, 0.085 * S, 0.032 * S, 0.014 * S, 2, sm), matBody);
        guard.position.set(sgn * 0.36 * S, 0.08 * S, 0.072 * S);
        guard.rotation.y = sgn * 0.32;
        handlebarOffset.add(grip, lever, guard);
    }

    // 7. Exposed Independent Front Suspension, Rear Swingarm & 4 Knobby Off-Road Wheels
    const lugGeo = makeRoundedBox(L.tireW * 0.78, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.4);
    const shockCoilGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.032 * S, matFrame, { parent: chassisPivot });
        const diffBox = makeMesh(`diff_housing_${axleTag}`, makeRoundedBox(0.18 * S, 0.15 * S, 0.18 * S, 0.028 * S, 2, sm), matFrame);
        diffBox.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffBox);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                makeStrutBetween(`a_arm_upper_${side}`, [sgn * 0.20 * S, L.groundClearance + 0.18 * S, zPos], [sgn * (L.trackHalfW - 0.10 * S), L.rWheel + 0.07 * S, zPos], 0.017 * S, matFrame, { parent: chassisPivot });
                makeStrutBetween(`a_arm_lower_${side}`, [sgn * 0.20 * S, L.groundClearance + 0.05 * S, zPos], [sgn * (L.trackHalfW - 0.10 * S), L.rWheel - 0.05 * S, zPos], 0.019 * S, matFrame, { parent: chassisPivot });
                makeStrutBetween(`shock_damper_f${side}`, [sgn * 0.23 * S, L.frameTopY + 0.01 * S, zPos], [sgn * (L.trackHalfW - 0.16 * S), L.rWheel + 0.05 * S, zPos], 0.016 * S, matChrome, { parent: chassisPivot });
                const coil = makeMesh(`shock_spring_f${side}`, shockCoilGeo, matSpring);
                coil.position.set(sgn * 0.30 * S, L.rWheel + 0.16 * S, zPos);
                coil.rotation.z = sgn * 0.44;
                chassisPivot.add(coil);
            } else {
                makeStrutBetween(`swingarm_${side}`, [sgn * 0.20 * S, L.groundClearance + 0.08 * S, zPos + 0.38 * S], [sgn * (L.trackHalfW - 0.12 * S), L.rWheel, zPos], 0.024 * S, matFrame, { parent: chassisPivot });
                makeStrutBetween(`shock_damper_r${side}`, [sgn * 0.22 * S, L.frameTopY, zPos + 0.06 * S], [sgn * 0.30 * S, L.rWheel + 0.04 * S, zPos], 0.017 * S, matChrome, { parent: chassisPivot });
                const coil = makeMesh(`shock_spring_r${side}`, shockCoilGeo, matSpring);
                coil.position.set(sgn * 0.26 * S, L.rWheel + 0.14 * S, zPos + 0.03 * S);
                coil.rotation.z = sgn * 0.24;
                chassisPivot.add(coil);
            }

            let wheelHost = chassisPivot;
            let wheelLocalPos = [sgn * L.trackHalfW, L.rWheel, zPos];
            if (canSteer) {
                const steerPivot = markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                }));
                wheelHost = makeOffsetGroup(steerPivot, `steer_${axleTag}${side}_offset`, { rot: [0, steerRad, 0] });
                wheelLocalPos = [0, 0, 0];
            }

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, wheelHost, wheelLocalPos, {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rTireCore, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const lugCount = 12;
            for (let k = 0; k < lugCount; k++) {
                const ang = (k / lugCount) * Math.PI * 2;
                const lug = makeMesh(`tire_lug_${axleTag}${side}_${k}`, lugGeo, matTire, false);
                lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.013 * S), Math.sin(ang) * (L.rWheel - 0.013 * S));
                lug.rotation.x = ang;
                wPivot.add(lug);
            }
        }
    }
    lugGeo.dispose();
    shockCoilGeo.dispose();

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.05 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('rear_cargo', chassisPivot, [0, hasUtilityRacks ? L.rearRackY + 0.24 * S : L.fenderY + 0.08 * S, L.rearRackZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('exhaust_fx', chassisPivot, [-0.24 * S, L.mufflerY - 0.05 * S, -0.94 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_quad_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_quad_handlebar', type: 'box', parentNode: handlebarPivot,
        center: [0, 0.06 * S, 0.02 * S], halfExtents: [0.42 * S, 0.11 * S, 0.12 * S], layer: 'vehicle'
    });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}