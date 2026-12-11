// Asset: cruiser_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero V-twin cruiser motorcycle with steerable front fork, fat rear tire,
// sculpted teardrop tank, twin shotgun exhausts, articulated kickstand, and modular touring kit.

export const meta = {
    id: 'cruiser_bike',
    name: 'Cruiser Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_fork', 'kickstand_deploy'],
    sceneTags: ['vehicle', 'motorcycle', 'cruiser', 'bike', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_chrome', options: ['midnight_chrome', 'crimson_bobber', 'desert_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.64, min: 1.48, max: 1.84, step: 0.06 },
        hasSaddlebags: { type: 'boolean', group: 'structure', default: true },
        hasWindscreen: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Tourer', values: { colorway: 'midnight_chrome', accentColor: '', wheelbase: 1.64, hasSaddlebags: true, hasWindscreen: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crimson Bobber', values: { colorway: 'crimson_bobber', accentColor: '', wheelbase: 1.48, hasSaddlebags: false, hasWindscreen: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Road King', values: { colorway: 'desert_bronze', accentColor: '', wheelbase: 1.84, hasSaddlebags: true, hasWindscreen: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Rider', values: { colorway: 'midnight_chrome', accentColor: '#00E5FF', wheelbase: 1.64, hasSaddlebags: true, hasWindscreen: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Highway Cruiser', values: { colorway: 'crimson_bobber', accentColor: '#FF9E2C', wheelbase: 1.72, hasSaddlebags: false, hasWindscreen: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_patrol_cruiser', 'golden_city_asphalt_road', 'golden_vinyl_ranger', 'vintage_gas_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_chrome', 'crimson_bobber', 'desert_bronze'], 'midnight_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.48, 1.84, 1.64);
    const hasSaddlebags = options.hasSaddlebags !== undefined ? Boolean(options.hasSaddlebags) : true;
    const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasSaddlebags, hasWindscreen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_chrome: { body: '#243044', trim: '#1E232B', leather: '#4B3222', chrome: '#D6DFE8', caliper: '#D4A24C', stripe: '#D4A24C', light: '#FFF2CC' },
        crimson_bobber: { body: '#B8323F', trim: '#1C2026', leather: '#3B261B', chrome: '#D4DCE4', caliper: '#E63946', stripe: '#FFF6E5', light: '#FF9E2C' },
        desert_bronze: { body: '#8C5E3C', trim: '#252629', leather: '#5A3A22', chrome: '#D4B886', caliper: '#C93B4B', stripe: '#2B2118', light: '#FFE5A3' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_chrome;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wheelbaseLen: wheelbase * S,
        rWheel: 0.34 * S,
        tireWFront: 0.145 * S,
        tireWRear: 0.215 * S,
        frontAxleZ: wheelbase * 0.52 * S,
        rearAxleZ: -wheelbase * 0.48 * S,
        frameBotY: 0.23 * S,
        headTubeY: 0.90 * S,
        headTubeZ: wheelbase * 0.52 * S - 0.34 * S,
        seatY: 0.68 * S,
        seatZ: -wheelbase * 0.14 * S,
        tankFrontZ: wheelbase * 0.52 * S - 0.38 * S,
        tankRearZ: -wheelbase * 0.02 * S,
        tankY: 0.80 * S,
        engineZ: wheelbase * 0.08 * S,
        engineY: 0.44 * S,
        forkSpacingX: 0.125 * S,
        rFork: 0.028 * S,
        rFrame: 0.022 * S,
        rExhaust: 0.036 * S,
        hasSaddlebags,
        hasWindscreen
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.18, hdrClearcoat: 0.85, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_bike_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matEngine = makeMat('mat_bike_engine', 'metal_hardware', {
        color: '#525964', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGrip = makeMat('mat_bike_grip', 'secondary_trim', {
        color: '#20242A', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#737B88', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#A8DCF5', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matMirror = makeMat('mat_bike_mirror', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.06, metalness: 0.48, hdrMetalness: 0.92
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_bike_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matSpeedoDecal = makeCanvasDecal('decal_bike_speedo', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.strokeStyle = '#D6DFE8';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#FF3B4E' : '#EEF5FB';
            ctx.lineWidth = i % 2 === 0 ? w * 0.022 : w * 0.012;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + r * 0.46, w * 0.5);
        ctx.strokeStyle = '#FF5722';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22,
        dayEmissive: '#33485E', dayEmissiveIntensity: 0.12,
        nightEmissive: '#7CE8FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matTankBadge = makeCanvasDecal('decal_bike_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.42, w * 0.84, h * 0.16);
        ctx.fillStyle = '#1C2028';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.06;
        ctx.beginPath();
        ctx.roundRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56, h * 0.18);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRUISER', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 192, roughness: 0.24, metalness: 0.35 });

    const matPlateDecal = makeCanvasDecal('decal_bike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2EFE6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.06, w * 0.92, h * 0.88);
        ctx.fillStyle = '#252A34';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RD-88', w * 0.5, h * 0.56, w * 0.78);
    }, { width: 256, height: 160, transparent: false, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_chrome;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_chrome) matByName.mat_bike_chrome.color.set(p.chrome);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.chrome);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-28, 28] }
    }));

    const steerPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.headTubeY, L.headTubeZ], {
        role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const axFLocalY = L.rWheel - L.headTubeY;
    const axFLocalZ = L.frontAxleZ - L.headTubeZ;

    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerPivot, [0, axFLocalY, axFLocalZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireWFront, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matWheelRim, rotor: matRotor, caliper: matCaliper });

    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireWRear, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matWheelRim, rotor: matRotor, caliper: matCaliper });

    // ---- 2. Double-Cradle Frame & Rear Swingarm ----
    const headCollarGeo = makeLatheProfile([
        [0, -0.095 * S], [0.044 * S, -0.095 * S], [0.046 * S, 0], [0.044 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const headCollar = markNamedPart(makeMesh('frame_head_tube', headCollarGeo, matFrame));
    headCollar.position.set(0, L.headTubeY, L.headTubeZ);
    headCollar.rotation.x = 0.46;
    chassisPivot.add(headCollar);
    headCollarGeo.dispose();

    const frameNeckPos = [0, L.headTubeY - 0.02 * S, L.headTubeZ - 0.02 * S];
    const seatPostTop = [0, L.seatY - 0.06 * S, L.seatZ + 0.06 * S];
    const swingPivotZ = L.rearAxleZ + 0.46 * S;
    const swingPivotY = L.rWheel + 0.03 * S;
    makeStrutBetween('frame_backbone', frameNeckPos, seatPostTop, L.rFrame * 1.15, matFrame, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('frame_seat_post', seatPostTop, [0, L.frameBotY, swingPivotZ + 0.04 * S], L.rFrame, matFrame, { embed: 0.025 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xCradle = sgn * 0.115 * S;
        const xSwing = sgn * (L.tireWRear * 0.5 + 0.048 * S);
        const downKnee = [xCradle, L.frameBotY + 0.04 * S, L.headTubeZ - 0.14 * S];
        const cradleRear = [xCradle, L.frameBotY, swingPivotZ];
        makeStrutBetween(`frame_downtube_${tag}`, [sgn * 0.03 * S, L.headTubeY - 0.06 * S, L.headTubeZ - 0.03 * S], downKnee, L.rFrame, matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`frame_cradle_${tag}`, downKnee, cradleRear, L.rFrame, matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`frame_upright_${tag}`, cradleRear, [sgn * 0.08 * S, L.seatY - 0.07 * S, L.seatZ + 0.02 * S], L.rFrame * 0.9, matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`frame_subrail_${tag}`, [sgn * 0.08 * S, L.seatY - 0.07 * S, L.seatZ + 0.02 * S], [sgn * 0.135 * S, L.rWheel + 0.34 * S, L.rearAxleZ + 0.06 * S], L.rFrame * 0.85, matChrome, { embed: 0.022 * S, parent: chassisPivot });
        makeStrutBetween(`swingarm_${tag}`, [xSwing * 0.85, swingPivotY, swingPivotZ], [xSwing, L.rWheel, L.rearAxleZ], [0.024 * S, 0.022 * S], matFrame, { embed: 0.028 * S, parent: chassisPivot });

        // Twin rear chrome coil-over shocks
        const shockTop = [sgn * 0.145 * S, L.rWheel + 0.31 * S, L.rearAxleZ + 0.14 * S];
        const shockBot = [xSwing, L.rWheel + 0.03 * S, L.rearAxleZ + 0.04 * S];
        makeStrutBetween(`rear_shock_rod_${tag}`, shockTop, shockBot, 0.015 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`rear_shock_spring_${tag}`, [
            shockTop[0] * 0.96 + shockBot[0] * 0.04,
            shockTop[1] * 0.85 + shockBot[1] * 0.15,
            shockTop[2] * 0.85 + shockBot[2] * 0.15
        ], [
            shockTop[0] * 0.18 + shockBot[0] * 0.82,
            shockTop[1] * 0.18 + shockBot[1] * 0.82,
            shockTop[2] * 0.18 + shockBot[2] * 0.82
        ], 0.028 * S, matFrame, { embed: 0.008 * S, parent: chassisPivot });
    }
    makeStrutBetween('rear_axle_shaft', [-0.16 * S, L.rWheel, L.rearAxleZ], [0.16 * S, L.rWheel, L.rearAxleZ], 0.020 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('swingarm_pivot_bar', [-0.14 * S, swingPivotY, swingPivotZ], [0.14 * S, swingPivotY, swingPivotZ], 0.026 * S, matFrame, { parent: chassisPivot });

    // ---- 3. Air-Cooled 45-Degree V-Twin Engine & Asymmetric Drive/Exhaust ----
    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.36 * S, 0.04 * S, 2, 2.5)), matEngine));
    crankcase.position.set(0, L.frameBotY + 0.14 * S, L.engineZ);
    chassisPivot.add(crankcase);

    // Left-side primary belt/chain drive cover (hero asymmetry)
    const primaryCover = makeMesh('engine_primary_cover_l', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.18 * S, 0.42 * S, 0.032 * S, 2, 2.6)), matChrome);
    primaryCover.position.set(0.14 * S, L.frameBotY + 0.12 * S, L.engineZ - 0.06 * S);
    chassisPivot.add(primaryCover);

    // Right-side chrome clutch cover & teardrop air cleaner (hero asymmetry)
    const clutchGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.078 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    clutchGeo.rotateZ(Math.PI * 0.5);
    const clutchCover = makeMesh('engine_clutch_cover_r', clutchGeo, matChrome);
    clutchCover.position.set(-0.11 * S, L.frameBotY + 0.13 * S, L.engineZ - 0.02 * S);
    chassisPivot.add(clutchCover);
    clutchGeo.dispose();

    const airCleaner = makeMesh('engine_air_cleaner_r', makeRecessedPanel(0.08 * S, 0.15 * S, 0.20 * S, 0.022 * S, 0.026 * S, 0.012 * S, { upAxis: '-x' }), matChrome);
    airCleaner.position.set(-0.17 * S, L.engineY + 0.14 * S, L.engineZ + 0.02 * S);
    chassisPivot.add(airCleaner);

    // V-Twin finned cylinders + chrome rocker heads
    const cylFinGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.078 * S, 0.025 * S],
        [0.096 * S, 0.032 * S], [0.076 * S, 0.044 * S],
        [0.098 * S, 0.056 * S], [0.076 * S, 0.068 * S],
        [0.100 * S, 0.082 * S], [0.078 * S, 0.094 * S],
        [0.102 * S, 0.110 * S], [0.082 * S, 0.126 * S],
        [0.104 * S, 0.144 * S], [0.088 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.068 * S, 0.15 * S, 0.020 * S, 2, 2.5));
    for (const [cylTag, tiltX, zOff] of [['front', 0.36, 0.055 * S], ['rear', -0.36, -0.055 * S]]) {
        const cylGrp = new THREE.Group();
        cylGrp.position.set(0, L.frameBotY + 0.21 * S, L.engineZ + zOff);
        cylGrp.rotation.x = tiltX;
        cylGrp.add(makeMesh(`engine_cylinder_${cylTag}`, cylFinGeo, matEngine));
        const rocker = makeMesh(`engine_rocker_${cylTag}`, rockerGeo, matChrome);
        rocker.position.set(0, 0.185 * S, 0);
        cylGrp.add(rocker);
        chassisPivot.add(cylGrp);
    }
    cylFinGeo.dispose();
    rockerGeo.dispose();

    // Twin staggered right-side chrome shotgun exhausts (-X side)
    const exUpperPts = [
        [-0.08 * S, L.engineY + 0.14 * S, L.engineZ + 0.14 * S],
        [-0.19 * S, L.engineY + 0.04 * S, L.engineZ + 0.12 * S],
        [-0.21 * S, L.frameBotY + 0.15 * S, L.engineZ - 0.16 * S],
        [-0.21 * S, L.frameBotY + 0.17 * S, L.rearAxleZ - 0.18 * S]
    ];
    const exLowerPts = [
        [-0.08 * S, L.engineY + 0.12 * S, L.engineZ - 0.10 * S],
        [-0.19 * S, L.frameBotY + 0.07 * S, L.engineZ - 0.18 * S],
        [-0.21 * S, L.frameBotY + 0.06 * S, L.rearAxleZ + 0.08 * S],
        [-0.21 * S, L.frameBotY + 0.06 * S, L.rearAxleZ - 0.24 * S]
    ];
    const exUpperGeo = makeTaperedTube(exUpperPts, [L.rExhaust * 0.72, L.rExhaust * 0.76, L.rExhaust * 0.92, L.rExhaust * 1.18], 18, 10, { capEnds: true });
    const exLowerGeo = makeTaperedTube(exLowerPts, [L.rExhaust * 0.72, L.rExhaust * 0.76, L.rExhaust * 0.92, L.rExhaust * 1.18], 18, 10, { capEnds: true });
    chassisPivot.add(markNamedPart(makeMesh('exhaust_pipe_upper', exUpperGeo, matChrome)));
    chassisPivot.add(markNamedPart(makeMesh('exhaust_pipe_lower', exLowerGeo, matChrome)));
    exUpperGeo.dispose();
    exLowerGeo.dispose();

    // ---- 4. Sculpted Teardrop Fuel Tank, Console, Speedo & Decals ----
    const tankPath = [
        [0, L.tankY - 0.06 * S, L.tankRearZ],
        [0, L.tankY + 0.01 * S, (L.tankRearZ + L.tankFrontZ) * 0.5],
        [0, L.tankY + 0.07 * S, L.tankFrontZ]
    ];
    const tankStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.075 * S, scaleY: 0.055 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.115 * S },
        { t: 0.60, profile: 'circle', scaleX: 0.210 * S, scaleY: 0.145 * S },
        { t: 0.88, profile: 'circle', scaleX: 0.185 * S, scaleY: 0.125 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.085 * S, scaleY: 0.068 * S }
    ];
    const tankGeo = makeLoftSurface(tankPath, tankStations, { tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const fuelTank = markNamedPart(makeMesh('fuel_tank', tankGeo, matBody));
    chassisPivot.add(fuelTank);
    tankGeo.dispose();

    const tankMidZ = (L.tankRearZ + L.tankFrontZ) * 0.54;
    const consoleMesh = makeMesh('tank_chrome_console', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.045 * S, (L.tankFrontZ - L.tankRearZ) * 0.72, 0.018 * S, 2, 2.5)), matChrome);
    consoleMesh.position.set(0, L.tankY + 0.145 * S, tankMidZ);
    consoleMesh.rotation.x = -0.22;
    chassisPivot.add(consoleMesh);

    const speedoBezelGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.055 * S, 0.028 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const speedoBezel = makeMesh('tank_speedo_bezel', speedoBezelGeo, matChrome);
    speedoBezel.position.set(0, L.tankY + 0.172 * S, tankMidZ + 0.06 * S);
    speedoBezel.rotation.x = -0.34;
    chassisPivot.add(speedoBezel);
    speedoBezelGeo.dispose();
    mountSurfaceDecal('decal_speedo_dial', speedoBezel, matSpeedoDecal, [0.088 * S, 0.088 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const capGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 12);
    const gasCap = makeMesh('tank_gas_cap', capGeo, matChrome);
    gasCap.position.set(0.085 * S, L.tankY + 0.142 * S, tankMidZ + 0.01 * S);
    gasCap.rotation.z = -0.28;
    chassisPivot.add(gasCap);
    capGeo.dispose();

    mountSurfaceDecal('decal_tank_badge_l', fuelTank, matTankBadge, [0.28 * S, 0.105 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0.02 * S, 0.01 * S] });
    mountSurfaceDecal('decal_tank_badge_r', fuelTank, matTankBadge, [0.28 * S, 0.105 * S], { face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [-0.02 * S, 0.01 * S] });

    // ---- 5. Low-Slung Cruiser Seat, Rear Fender, Taillight & Plate ----
    const riderSeat = markNamedPart(makeMesh('cruiser_rider_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.105 * S, 0.42 * S, 0.042 * S, 2, 2.3)), matLeather));
    riderSeat.position.set(0, L.seatY, L.seatZ);
    riderSeat.rotation.x = 0.08;
    const seatBolster = makeMesh('cruiser_seat_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.14 * S, 0.042 * S, 2, 2.3)), matLeather);
    seatBolster.position.set(0, L.seatY + 0.04 * S, L.seatZ - 0.19 * S);
    seatBolster.rotation.x = -0.45;
    const pillionPad = makeMesh('cruiser_pillion_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.085 * S, 0.26 * S, 0.032 * S, 2, 2.4)), matLeather);
    pillionPad.position.set(0, L.rWheel + 0.42 * S, L.rearAxleZ + 0.08 * S);
    pillionPad.rotation.x = 0.16;
    chassisPivot.add(riderSeat, seatBolster, pillionPad);

    // Deep wrap-around rear fender (clear of rear wheel by >= 0.05 * S)
    const rRearFender = L.rWheel + 0.062 * S;
    const rearFenderPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -0.35 + (i / 10) * 2.15;
        rearFenderPts.push([0, L.rWheel + Math.sin(ang) * rRearFender, L.rearAxleZ - Math.cos(ang) * rRearFender]);
    }
    const rearFenderGeo = makeTaperedTube(rearFenderPts, L.tireWRear * 0.62, 18, 10, { profile: 'ribbon', aspect: 0.22, widthHint: [1, 0, 0], capEnds: true });
    const rearFender = markNamedPart(makeMesh('rear_fender', rearFenderGeo, matBody));
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    const tlHousing = makeMesh('taillight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.075 * S, 0.018 * S, 2, 2.5)), matChrome);
    tlHousing.position.set(0, L.rWheel + 0.22 * S, L.rearAxleZ - rRearFender - 0.015 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.082 * S, 0.056 * S, 0.024 * S, 0.010 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, L.rWheel + 0.22 * S, L.rearAxleZ - rRearFender - 0.052 * S);
    const plateBracket = makeMesh('license_plate_bracket', makeRoundedBox(0.15 * S, 0.105 * S, 0.016 * S, 0.005 * S, 1, 2.6), matFrame);
    plateBracket.position.set(0, L.rWheel + 0.095 * S, L.rearAxleZ - rRearFender - 0.03 * S);
    plateBracket.rotation.x = 0.28;
    chassisPivot.add(tlHousing, tlLens, plateBracket);
    mountSurfaceDecal('decal_license_plate', plateBracket, matPlateDecal, [0.135 * S, 0.090 * S], { face: '-z', surfaceOffset: 0.004 });

    const bulletGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.035 * S], [0.018 * S, 0.068 * S], [0, 0.072 * S]], 10);
    bulletGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rSig = makeMesh(`rear_turn_signal_${tag}`, bulletGeo, matChrome);
        rSig.position.set(sgn * 0.135 * S, L.rWheel + 0.21 * S, L.rearAxleZ - rRearFender + 0.04 * S);
        const rLens = makeMesh(`rear_turn_lens_${tag}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.014 * S, 0.012 * S, 1, 2.4), matAmber, false);
        rLens.position.set(sgn * 0.135 * S, L.rWheel + 0.21 * S, L.rearAxleZ - rRearFender + 0.032 * S);
        chassisPivot.add(rSig, rLens);
    }

    // ---- 6. Rider Footboards & Articulated Kickstand ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pegPos = [sgn * 0.26 * S, L.frameBotY + 0.04 * S, L.engineZ + 0.24 * S];
        makeStrutBetween(`footboard_bracket_${tag}`, [sgn * 0.11 * S, L.frameBotY + 0.02 * S, L.engineZ + 0.22 * S], pegPos, 0.016 * S, matChrome, { embed: 0.018 * S, parent: chassisPivot });
        const board = makeMesh(`rider_footboard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.24 * S, 0.010 * S, 2, 2.5)), matGrip);
        board.position.set(pegPos[0], pegPos[1], pegPos[2] - 0.02 * S);
        board.rotation.x = -0.18;
        chassisPivot.add(board);
    }

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.15 * S, L.frameBotY, -0.04 * S], {
        role: 'kickstand', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-55, 0] }
    }));
    const ksOff = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0, 0, 0] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.05 * S, -0.04 * S, -0.30 * S], 0.015 * S, matChrome, { embed: 0.015 * S, parent: ksOff });
    const ksFoot = makeMesh('kickstand_foot', makeRoundedBox(0.055 * S, 0.018 * S, 0.065 * S, 0.006 * S, 1, 2.5), matChrome);
    ksFoot.position.set(0.05 * S, -0.045 * S, -0.31 * S);
    ksOff.add(ksFoot);

    // ---- 7. Steerable Front Fork, Fender, Handlebars, Headlight & Mirrors ----
    const topClamp = markNamedPart(makeMesh('fork_triple_top', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.038 * S, 0.11 * S, 0.014 * S, 2, 2.5)), matChrome));
    topClamp.position.set(0, 0.06 * S, 0.04 * S);
    const botClamp = makeMesh('fork_triple_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.042 * S, 0.11 * S, 0.014 * S, 2, 2.5)), matChrome);
    botClamp.position.set(0, -0.11 * S, 0.12 * S);
    steerPivot.add(topClamp, botClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.forkSpacingX;
        const pTop = [fx, 0.06 * S, 0.04 * S];
        const pMid = [fx, axFLocalY * 0.56, axFLocalZ * 0.56 + 0.02 * S];
        const pAxle = [fx, axFLocalY, axFLocalZ];
        makeStrutBetween(`fork_upper_${tag}`, pTop, pMid, L.rFork, matChrome, { embed: 0.025 * S, parent: steerPivot });
        makeStrutBetween(`fork_slider_${tag}`, pMid, pAxle, L.rFork * 1.28, matEngine, { embed: 0.025 * S, parent: steerPivot });
        // Front fender stay
        makeStrutBetween(`front_fender_stay_${tag}`, [fx, axFLocalY + 0.04 * S, axFLocalZ], [sgn * (L.tireWFront * 0.52), axFLocalY + L.rWheel + 0.03 * S, axFLocalZ - 0.06 * S], 0.010 * S, matChrome, { embed: 0.016 * S, parent: steerPivot });
    }
    makeStrutBetween('front_axle_shaft', [-L.forkSpacingX, axFLocalY, axFLocalZ], [L.forkSpacingX, axFLocalY, axFLocalZ], 0.018 * S, matChrome, { parent: steerPivot });

    // Front fender (clear of front tire by >= 0.05 * S)
    const rFrontFender = L.rWheel + 0.056 * S;
    const frontFenderPts = [];
    for (let i = 0; i <= 9; i++) {
        const ang = 0.65 + (i / 9) * 1.85;
        frontFenderPts.push([0, axFLocalY + Math.sin(ang) * rFrontFender, axFLocalZ + Math.cos(ang) * rFrontFender]);
    }
    const frontFenderGeo = makeTaperedTube(frontFenderPts, L.tireWFront * 0.60, 16, 10, { profile: 'ribbon', aspect: 0.22, widthHint: [1, 0, 0], capEnds: true });
    steerPivot.add(markNamedPart(makeMesh('front_fender', frontFenderGeo, matBody)));
    frontFenderGeo.dispose();

    // Swept-back cruiser handlebars + grips + mirrors
    const riserH = 0.14 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`handlebar_riser_${tag}`, [sgn * 0.055 * S, 0.06 * S, 0.04 * S], [sgn * 0.065 * S, 0.06 * S + riserH, -0.02 * S], 0.016 * S, matChrome, { embed: 0.018 * S, parent: steerPivot });
        const gripEnd = [sgn * 0.42 * S, 0.06 * S + riserH + 0.04 * S, -0.22 * S];
        const barPts = [
            [0, 0.06 * S + riserH, -0.02 * S],
            [sgn * 0.18 * S, 0.06 * S + riserH + 0.05 * S, -0.06 * S],
            [sgn * 0.31 * S, 0.06 * S + riserH + 0.05 * S, -0.14 * S],
            gripEnd
        ];
        const barGeo = makeTaperedTube(barPts, 0.015 * S, 12, 8, { capEnds: true });
        steerPivot.add(makeMesh(`handlebar_${tag}`, barGeo, matChrome));
        barGeo.dispose();

        makeStrutBetween(`handle_grip_${tag}`, [sgn * 0.31 * S, 0.06 * S + riserH + 0.05 * S, -0.14 * S], gripEnd, 0.022 * S, matGrip, { embed: 0.005 * S, parent: steerPivot });
        const mirHead = [sgn * 0.36 * S, 0.06 * S + riserH + 0.19 * S, -0.09 * S];
        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.28 * S, 0.06 * S + riserH + 0.06 * S, -0.11 * S], mirHead, 0.008 * S, matChrome, { embed: 0.014 * S, parent: steerPivot });
        const mirPod = makeMesh(`mirror_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.032 * S, 0.016 * S, 2, 2.5)), matChrome);
        mirPod.position.set(mirHead[0], mirHead[1], mirHead[2]);
        const mirFace = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.095 * S, 0.050 * S, 0.010 * S, 0.008 * S, 1, 2.5), matMirror);
        mirFace.position.set(mirHead[0], mirHead[1], mirHead[2] - 0.015 * S);
        steerPivot.add(mirPod, mirFace);
    }

    // Classic round chrome headlight nacelle
    const hlPos = [0, -0.01 * S, 0.19 * S];
    const hlBucketGeo = makeLatheProfile([
        [0, -0.09 * S], [0.055 * S, -0.08 * S], [0.098 * S, -0.02 * S],
        [0.108 * S, 0.05 * S], [0.104 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    hlBucketGeo.rotateX(Math.PI * 0.5);
    const hlBucket = markNamedPart(makeMesh('headlight_nacelle', hlBucketGeo, matChrome));
    hlBucket.position.set(hlPos[0], hlPos[1], hlPos[2]);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.084 * S, 0.026 * S], [0, 0.038 * S]], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(hlPos[0], hlPos[1], hlPos[2] + 0.072 * S);
    steerPivot.add(hlBucket, hlLens);
    hlBucketGeo.dispose();
    hlLensGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fSig = makeMesh(`front_turn_signal_${tag}`, bulletGeo, matChrome);
        fSig.rotation.y = Math.PI;
        fSig.position.set(sgn * 0.175 * S, -0.08 * S, 0.15 * S);
        const fLens = makeMesh(`front_turn_lens_${tag}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.014 * S, 0.012 * S, 1, 2.4), matAmber, false);
        fLens.position.set(sgn * 0.175 * S, -0.08 * S, 0.165 * S);
        steerPivot.add(fSig, fLens);
    }
    bulletGeo.dispose();

    // ---- 8. Structure Knob 1: Touring Saddlebags, Sissy Bar & Highway Crash Bar ----
    if (L.hasSaddlebags) {
        const bagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.44 * S, 0.040 * S, 2, 2.4));
        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, 0.075 * S, 0.45 * S, 0.028 * S, 2, 2.4));
        const strapGeo = makeRoundedBox(0.016 * S, 0.14 * S, 0.038 * S, 0.004 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.tireWRear * 0.5 + 0.165 * S);
            const by = L.rWheel + 0.22 * S;
            const bz = L.rearAxleZ - 0.02 * S;
            const bag = markNamedPart(makeMesh(`saddlebag_${tag}`, bagGeo, matLeather));
            bag.position.set(bx, by, bz);
            const lid = makeMesh(`saddlebag_lid_${tag}`, lidGeo, matLeather);
            lid.position.set(bx, by + 0.125 * S, bz);
            chassisPivot.add(bag, lid);
            makeStrutBetween(`saddlebag_mount_${tag}`, [sgn * 0.13 * S, by + 0.08 * S, bz + 0.08 * S], [bx, by + 0.06 * S, bz + 0.08 * S], 0.014 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
            for (const sz of [-0.11 * S, 0.11 * S]) {
                const buckle = makeMesh(`saddlebag_buckle_${tag}_${sz > 0 ? 'f' : 'r'}`, strapGeo, matChrome);
                buckle.position.set(bx + sgn * 0.095 * S, by + 0.05 * S, bz + sz);
                chassisPivot.add(buckle);
            }
        }
        bagGeo.dispose();
        lidGeo.dispose();
        strapGeo.dispose();

        // Tall chrome sissy bar & leather backrest pad
        const sissyPts = [
            [0.135 * S, L.rWheel + 0.34 * S, L.rearAxleZ - 0.06 * S],
            [0.115 * S, L.rWheel + 0.72 * S, L.rearAxleZ - 0.16 * S],
            [0, L.rWheel + 0.80 * S, L.rearAxleZ - 0.18 * S],
            [-0.115 * S, L.rWheel + 0.72 * S, L.rearAxleZ - 0.16 * S],
            [-0.135 * S, L.rWheel + 0.34 * S, L.rearAxleZ - 0.06 * S]
        ];
        const sissyGeo = makeTaperedTube(sissyPts, 0.014 * S, 18, 8, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh('sissy_bar_arch', sissyGeo, matChrome)));
        sissyGeo.dispose();

        const backrest = makeMesh('sissy_backrest_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.17 * S, 0.075 * S, 0.028 * S, 2, 2.4)), matLeather);
        backrest.position.set(0, L.rWheel + 0.66 * S, L.rearAxleZ - 0.13 * S);
        backrest.rotation.x = -0.24;
        chassisPivot.add(backrest);

        // Front chrome highway crash bar
        const crashPts = [
            [0.10 * S, L.frameBotY + 0.04 * S, L.headTubeZ - 0.14 * S],
            [0.34 * S, L.frameBotY + 0.08 * S, L.headTubeZ - 0.12 * S],
            [0.33 * S, L.frameBotY + 0.34 * S, L.headTubeZ - 0.10 * S],
            [0, L.frameBotY + 0.37 * S, L.headTubeZ - 0.08 * S],
            [-0.33 * S, L.frameBotY + 0.34 * S, L.headTubeZ - 0.10 * S],
            [-0.34 * S, L.frameBotY + 0.08 * S, L.headTubeZ - 0.12 * S],
            [-0.10 * S, L.frameBotY + 0.04 * S, L.headTubeZ - 0.14 * S]
        ];
        const crashGeo = makeTaperedTube(crashPts, 0.018 * S, 22, 8, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh('engine_crash_bar', crashGeo, matChrome)));
        crashGeo.dispose();
    }

    // ---- 9. Structure Knob 2: Touring Windscreen & Twin Passing Lamps ----
    if (L.hasWindscreen) {
        const wsGeo = makeCurvedPatch(0.48 * S, 0.44 * S, 0.012 * S, 0.42, 0.08, { segX: 12, segY: 8, oval: 0.22 });
        const windscreen = markNamedPart(makeMesh('touring_windscreen', wsGeo, matGlass, false));
        windscreen.position.set(0, 0.27 * S, 0.14 * S);
        windscreen.rotation.x = -0.34;
        steerPivot.add(windscreen);
        wsGeo.dispose();

        const wsCrossbar = makeMesh('windscreen_strap_h', makeRoundedBox(0.42 * S, 0.028 * S, 0.018 * S, 0.006 * S, 1, 2.5), matChrome);
        wsCrossbar.position.set(0, 0.10 * S, 0.18 * S);
        wsCrossbar.rotation.x = -0.34;
        steerPivot.add(wsCrossbar);

        const passGeo = makeLatheProfile([[0, -0.055 * S], [0.046 * S, -0.03 * S], [0.056 * S, 0.03 * S], [0, 0.035 * S]], 12);
        passGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`windscreen_brace_${tag}`, [sgn * L.forkSpacingX, 0.05 * S, 0.05 * S], [sgn * 0.16 * S, 0.12 * S, 0.16 * S], 0.011 * S, matChrome, { embed: 0.016 * S, parent: steerPivot });
            const pLamp = makeMesh(`passing_lamp_${tag}`, passGeo, matChrome);
            pLamp.position.set(sgn * 0.19 * S, -0.01 * S, 0.17 * S);
            const pLens = makeMesh(`passing_lamp_lens_${tag}`, makeRoundedBox(0.082 * S, 0.082 * S, 0.016 * S, 0.026 * S, 1, 2.4), matHeadlight, false);
            pLens.position.set(sgn * 0.19 * S, -0.01 * S, 0.205 * S);
            steerPivot.add(pLamp, pLens);
        }
        passGeo.dispose();
    }

    // ---- 10. Strongly-Bound Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.06 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.rWheel + 0.47 * S, L.rearAxleZ + 0.08 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx', chassisPivot, [-0.21 * S, L.frameBotY + 0.17 * S, L.rearAxleZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_bike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerPivot, { name: 'col_bike_front_fork', type: 'box', parentNode: steerPivot, layer: 'vehicle' });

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