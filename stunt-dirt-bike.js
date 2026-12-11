// Asset: stunt_dirt_bike | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
// Features: Inverted USD forks, articulated swingarm + telescoping monoshock, knobby MX wheels, optional stunt cage & 12-o'clock scrape bar.

export const meta = {
    id: 'stunt_dirt_bike',
    name: 'Stunt Dirt Bike',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'stunt_wheelie', 'steerable_forks'],
    sceneTags: ['vehicle', 'motorcycle', 'dirt_bike', 'motocross', 'stunt', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_red', options: ['factory_red', 'nitro_lime', 'stealth_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.44, min: 1.32, max: 1.56, step: 0.06 },
        hasStuntCage: { type: 'boolean', group: 'structure', default: true },
        steerAngleDeg: { type: 'number', group: 'state', default: 0, min: -28, max: 28, step: 7 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Factory Red Stunt', values: { colorway: 'factory_red', accentColor: '', wheelbase: 1.44, hasStuntCage: true, steerAngleDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pit Bike', values: { colorway: 'nitro_lime', accentColor: '', wheelbase: 1.32, hasStuntCage: false, steerAngleDeg: 0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Pro Freestyle XL', values: { colorway: 'factory_red', accentColor: '#FF9E2C', wheelbase: 1.56, hasStuntCage: true, steerAngleDeg: 14, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Street Stunt', values: { colorway: 'stealth_gold', accentColor: '#00E5FF', wheelbase: 1.44, hasStuntCage: true, steerAngleDeg: -14, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'MX Track Strip', values: { colorway: 'nitro_lime', accentColor: '#FF3B6B', wheelbase: 1.44, hasStuntCage: false, steerAngleDeg: 21, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['motocross_jump_ramp', 'stunt_rider_helmet', 'racing_pit_toolbox', 'finish_line_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCogPoints, bakeConvexEdgeHighlight,
        buildVehicleWheel, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_red', 'nitro_lime', 'stealth_gold'], 'factory_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseVal = clamp(options.wheelbase, 1.32, 1.56, 1.44);
    const hasStuntCage = options.hasStuntCage !== undefined ? Boolean(options.hasStuntCage) : true;
    const steerAngleDeg = clamp(options.steerAngleDeg, -28, 28, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseVal, hasStuntCage, steerAngleDeg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_red: { plastics: '#D62839', secondary: '#EEF5FB', cage: '#FF9E2C', forkGold: '#D4A24C', rim: '#242933', caliper: '#E63946', light: '#FFF3D6', stripe: '#1E242E' },
        nitro_lime: { plastics: '#56C43B', secondary: '#1E232B', cage: '#00E5FF', forkGold: '#D4A24C', rim: '#20252E', caliper: '#7AE54A', light: '#00E5FF', stripe: '#EEF5FB' },
        stealth_gold: { plastics: '#2B303A', secondary: '#D4A24C', cage: '#D4A24C', forkGold: '#E0B25A', rim: '#1B1F27', caliper: '#FF9E2C', light: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_red;
    const lightHex = resolveHex(accentColor, pal.light);
    const cageHex = resolveHex(accentColor, pal.cage);
    const steerRad = THREE.MathUtils.degToRad(steerAngleDeg);

    const L = strictLayout({
        S,
        wb: wheelbaseVal * S,
        frontAxleZ: wheelbaseVal * 0.50 * S,
        rearAxleZ: -wheelbaseVal * 0.50 * S,
        rWheelFront: 0.34 * S,
        rWheelRear: 0.32 * S,
        tireFrontW: 0.115 * S,
        tireRearW: 0.145 * S,
        headTubeZ: wheelbaseVal * 0.305 * S,
        headTubeY: 0.94 * S,
        rHeadTube: 0.032 * S,
        swingPivotZ: -0.15 * S,
        swingPivotY: 0.40 * S,
        frameBotY: 0.30 * S,
        seatY: 0.88 * S,
        tankTopY: 0.96 * S,
        forkSpacing: 0.098 * S,
        rForkUpper: 0.027 * S,
        rForkLower: 0.021 * S,
        barHalfW: 0.39 * S,
        barTopY: 1.15 * S,
        barTopZ: wheelbaseVal * 0.255 * S,
        shockTopY: 0.72 * S,
        shockTopZ: -0.16 * S,
        shockBotY: 0.42 * S,
        shockBotZ: -0.34 * S,
        hasStuntCage
    });

    const matPlastics = makeMat('mat_bike_plastics', 'primary_surface', {
        color: pal.plastics, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.08, hdrClearcoat: 0.78
    });
    const matSecondary = makeMat('mat_bike_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matFrame = makeMat('mat_bike_frame', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matForkGold = makeMat('mat_bike_fork_gold', 'metal_hardware', {
        color: pal.forkGold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: roleProfile.roughnessLadder.chromePiston, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEngine = makeMat('mat_bike_engine', 'metal_hardware', {
        color: '#464E59', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.78
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: '#22262E', roughness: 0.76, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', {
        color: '#1E2128', roughness: 0.70, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1D2026', roughness: roleProfile.roughnessLadder.rubberTire, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#76808C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matCage = makeMat('mat_bike_cage', 'primary_surface', {
        color: cageHex, roughness: 0.32, metalness: 0.18
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matDecalPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.plastics;
        ctx.lineWidth = 22;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = pal.stripe;
        ctx.font = '900 248px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('47', w * 0.5, h * 0.54, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.35, transparent: true });

    const matDecalShroud = makeCanvasDecal('mat_decal_shroud', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.18);
        ctx.lineTo(w - 24, h * 0.08);
        ctx.lineTo(w - 48, h * 0.48);
        ctx.lineTo(44, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = cageHex;
        ctx.beginPath();
        ctx.moveTo(48, h * 0.68);
        ctx.lineTo(w - 36, h * 0.56);
        ctx.lineTo(w - 52, h * 0.74);
        ctx.lineTo(56, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '900 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MX-450', w * 0.50, h * 0.35, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.32, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_red;
        const lx = rHex(applied.accentColor, p.light);
        const cx = rHex(applied.accentColor, p.cage);
        if (matByName.mat_bike_plastics) matByName.mat_bike_plastics.color.set(p.plastics);
        if (matByName.mat_bike_secondary) matByName.mat_bike_secondary.color.set(p.secondary);
        if (matByName.mat_bike_fork_gold) matByName.mat_bike_fork_gold.color.set(p.forkGold);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_cage) matByName.mat_bike_cage.color.set(cx);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 25], z: [-28, 28] }
    }));

    // ---- 1. Perimeter Aluminum Frame & Subframe ----
    const headTubeGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rHeadTube, -0.095 * S], [L.rHeadTube * 1.12, -0.075 * S],
        [L.rHeadTube, 0.075 * S], [L.rHeadTube * 1.12, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const headTube = markNamedPart(makeMesh('frame_head_tube', headTubeGeo, matFrame));
    headTube.position.set(0, L.headTubeY, L.headTubeZ);
    headTube.rotation.x = 0.43;
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    makeStrutBetween('frame_downtube', [0, L.headTubeY - 0.07 * S, L.headTubeZ - 0.02 * S], [0, L.frameBotY + 0.03 * S, 0.25 * S], 0.024 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_main_spar_${tag}`, [sgn * 0.042 * S, L.headTubeY - 0.02 * S, L.headTubeZ - 0.03 * S], [sgn * 0.105 * S, L.swingPivotY + 0.04 * S, L.swingPivotZ + 0.02 * S], [0.026 * S, 0.024 * S], matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`frame_cradle_rail_${tag}`, [sgn * 0.022 * S, L.frameBotY + 0.03 * S, 0.25 * S], [sgn * 0.098 * S, L.frameBotY + 0.015 * S, L.swingPivotZ], 0.018 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`frame_pivot_plate_${tag}`, [sgn * 0.105 * S, L.swingPivotY + 0.06 * S, L.swingPivotZ + 0.01 * S], [sgn * 0.098 * S, L.frameBotY + 0.015 * S, L.swingPivotZ], 0.024 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`subframe_upper_${tag}`, [sgn * 0.088 * S, 0.72 * S, -0.02 * S], [sgn * 0.072 * S, 0.87 * S, -0.66 * S], 0.015 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`subframe_lower_${tag}`, [sgn * 0.102 * S, L.swingPivotY + 0.06 * S, L.swingPivotZ], [sgn * 0.072 * S, 0.85 * S, -0.58 * S], 0.014 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    }
    const skidPlate = makeMesh('engine_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.024 * S, 0.44 * S, 0.008 * S, 2, 2.5)), matFrame);
    skidPlate.position.set(0, L.frameBotY - 0.004 * S, 0.06 * S);
    chassisPivot.add(skidPlate);

    // ---- 2. Sculpted 450cc Engine Block, Radiator & Exhaust ----
    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.22 * S, 0.30 * S, 0.032 * S, 2, 2.5)), matEngine));
    crankcase.position.set(0, L.frameBotY + 0.12 * S, 0.03 * S);
    const cylinder = makeMesh('engine_cylinder', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.21 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matEngine);
    cylinder.position.set(0, L.frameBotY + 0.30 * S, 0.09 * S);
    cylinder.rotation.x = 0.14;
    const valveCover = makeMesh('engine_valve_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.068 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matFrame);
    valveCover.position.set(0, L.frameBotY + 0.425 * S, 0.11 * S);
    valveCover.rotation.x = 0.14;
    chassisPivot.add(crankcase, cylinder, valveCover);

    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`cylinder_fin_${i}`, makeRoundedBox(0.175 * S, 0.012 * S, 0.185 * S, 0.004 * S, 1, 2.4), matFrame);
        fin.position.set(0, L.frameBotY + (0.23 + i * 0.042) * S, 0.085 * S + i * 0.005 * S);
        fin.rotation.x = 0.14;
        chassisPivot.add(fin);
    }

    const coverGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.092 * S, 0.018 * S], [0.076 * S, 0.042 * S], [0, 0.044 * S]], 12);
    const clutchCover = makeMesh('engine_clutch_cover_r', coverGeo, matTrim);
    clutchCover.rotation.z = Math.PI * 0.5;
    clutchCover.position.set(-0.098 * S, L.frameBotY + 0.11 * S, 0.02 * S);
    const statorCover = makeMesh('engine_stator_cover_l', coverGeo, matEngine);
    statorCover.rotation.z = -Math.PI * 0.5;
    statorCover.position.set(0.098 * S, L.frameBotY + 0.11 * S, 0.05 * S);
    chassisPivot.add(clutchCover, statorCover);
    coverGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rad = makeMesh(`radiator_core_${tag}`, makeRecessedPanel(0.068 * S, 0.26 * S, 0.14 * S, 0.014 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        rad.position.set(sgn * 0.108 * S, 0.68 * S, 0.25 * S);
        chassisPivot.add(rad);
    }

    // Asymmetric Right-Side (-X) Titanium Exhaust Header & Upswept Stunt Muffler
    const headerPts = [
        [0, L.frameBotY + 0.36 * S, 0.19 * S],
        [-0.115 * S, L.frameBotY + 0.31 * S, 0.24 * S],
        [-0.145 * S, L.frameBotY + 0.22 * S, 0.05 * S],
        [-0.135 * S, L.frameBotY + 0.26 * S, -0.18 * S],
        [-0.138 * S, 0.68 * S, -0.40 * S]
    ];
    const exhaustHeader = markNamedPart(makeMesh('exhaust_header_r', makeTaperedTube(headerPts, 0.022 * S, 16, 10), matChrome));
    const mufflerBody = markNamedPart(makeMesh('exhaust_muffler_r', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, 0.36 * S, 0.024 * S, 2, 2.4)), matFrame));
    mufflerBody.position.set(-0.135 * S, 0.76 * S, -0.56 * S);
    mufflerBody.rotation.x = -0.34;
    const mufflerCap = makeMesh('exhaust_cap_r', makeRoundedBox(0.078 * S, 0.098 * S, 0.055 * S, 0.014 * S, 1, 2.4), matTrim);
    mufflerCap.position.set(-0.135 * S, 0.825 * S, -0.735 * S);
    mufflerCap.rotation.x = -0.34;
    chassisPivot.add(exhaustHeader, mufflerBody, mufflerCap);

    // ---- 3. Fuel Tank, Ribbed Seat, Shrouds, Rear Fender & Decals ----
    const fuelTank = markNamedPart(makeMesh('fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.38 * S, 0.048 * S, 2, 2.4, 0.84)), matPlastics));
    fuelTank.position.set(0, 0.84 * S, 0.18 * S);
    fuelTank.rotation.x = -0.22;
    const gasCapGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.022 * S], [0.030 * S, 0.026 * S], [0, 0.026 * S]], 12);
    const gasCap = makeMesh('fuel_gas_cap', gasCapGeo, matTrim);
    gasCap.position.set(0, 0.945 * S, 0.25 * S);
    chassisPivot.add(fuelTank, gasCap);
    gasCapGeo.dispose();

    const seatFront = makeMesh('seat_front_section', bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.085 * S, 0.32 * S, 0.028 * S, 2, 2.5)), matSeat);
    seatFront.position.set(0, 0.875 * S, 0.02 * S);
    seatFront.rotation.x = -0.18;
    const seatMain = markNamedPart(makeMesh('rider_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, 0.085 * S, 0.44 * S, 0.030 * S, 2, 2.5)), matSeat));
    seatMain.position.set(0, L.seatY - 0.01 * S, -0.26 * S);
    seatMain.rotation.x = 0.09;
    chassisPivot.add(seatFront, seatMain);
    for (let i = 0; i < 5; i++) {
        const rib = makeMesh(`seat_grip_rib_${i}`, makeRoundedBox(0.175 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4), matPlastics);
        rib.position.set(0, L.seatY + 0.036 * S - i * 0.006 * S, (-0.12 - i * 0.068) * S);
        chassisPivot.add(rib);
    }

    const shroudPts = [[0.0, 0.0], [0.36 * S, 0.08 * S], [0.32 * S, 0.26 * S], [-0.04 * S, 0.20 * S]];
    const shroudGeo = makeBeveledExtrude(shroudPts, 0.036 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const sidePlatePts = [[-0.24 * S, 0.0], [0.22 * S, 0.04 * S], [0.18 * S, 0.18 * S], [-0.20 * S, 0.14 * S]];
    const sidePlateGeo = makeBeveledExtrude(sidePlatePts, 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.018 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shroud = markNamedPart(makeMesh(`radiator_shroud_${tag}`, shroudGeo, matPlastics));
        shroud.position.set(sgn * 0.145 * S, 0.65 * S, 0.06 * S);
        shroud.rotation.y = sgn * 0.12;
        chassisPivot.add(shroud);
        mountSurfaceDecal(`shroud_livery_${tag}`, shroud, matDecalShroud, [0.28 * S, 0.14 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        const plate = makeMesh(`side_number_plate_${tag}`, sidePlateGeo, matSecondary);
        plate.position.set(sgn * 0.118 * S, 0.72 * S, -0.44 * S);
        chassisPivot.add(plate);
    }
    shroudGeo.dispose();
    sidePlateGeo.dispose();

    const rearFender = markNamedPart(makeMesh('rear_fender', bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.042 * S, 0.46 * S, 0.016 * S, 2, 2.5, 0.82)), matPlastics));
    rearFender.position.set(0, 0.905 * S, -0.68 * S);
    rearFender.rotation.x = 0.24;
    const tailBezel = makeMesh('taillight_bezel', makeRoundedBox(0.12 * S, 0.036 * S, 0.045 * S, 0.008 * S, 1, 2.5), matTrim);
    tailBezel.position.set(0, 0.945 * S, -0.88 * S);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.098 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    tailLens.position.set(0, 0.945 * S, -0.902 * S);
    chassisPivot.add(rearFender, tailBezel, tailLens);

    // ---- 4. Foot Controls & Asymmetric Left Kickstand ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const peg = makeMesh(`rider_footpeg_${tag}`, makeRoundedBox(0.095 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.5), matFrame);
        peg.position.set(sgn * 0.155 * S, L.frameBotY + 0.03 * S, -0.10 * S);
        chassisPivot.add(peg);
    }
    makeStrutBetween('rear_brake_pedal_r', [-0.12 * S, L.frameBotY + 0.03 * S, -0.09 * S], [-0.145 * S, L.frameBotY + 0.05 * S, 0.04 * S], 0.009 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('gear_shifter_l', [0.115 * S, L.frameBotY + 0.05 * S, -0.06 * S], [0.145 * S, L.frameBotY + 0.055 * S, 0.05 * S], 0.009 * S, matChrome, { parent: chassisPivot });

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.14 * S, L.frameBotY + 0.04 * S, -0.18 * S], {
        role: 'kickstand', axes: ['z'], limitsDeg: { z: [-48, 0] }
    }));
    makeStrutBetween('kickstand_leg_l', [0, 0, 0], [0.035 * S, -0.02 * S, -0.28 * S], 0.011 * S, matTrim, { embed: 0.01 * S, parent: kickstandPivot });

    // ---- 5. Conditional Stunt Cage, 12-O'Clock Scrape Bar & Stunt Pegs ----
    if (L.hasStuntCage) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cagePts = [
                [sgn * 0.09 * S, L.frameBotY + 0.03 * S, 0.16 * S],
                [sgn * 0.22 * S, L.frameBotY + 0.08 * S, 0.14 * S],
                [sgn * 0.23 * S, L.frameBotY + 0.22 * S, 0.02 * S],
                [sgn * 0.105 * S, L.frameBotY + 0.24 * S, -0.09 * S]
            ];
            chassisPivot.add(markNamedPart(makeMesh(`stunt_crash_cage_${tag}`, makeTaperedTube(cagePts, 0.014 * S, 12, 8), matCage)));
            const sliderGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.042 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]], 10);
            const slider = makeMesh(`stunt_frame_slider_${tag}`, sliderGeo, matTrim);
            slider.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            slider.position.set(sgn * 0.225 * S, L.frameBotY + 0.16 * S, 0.09 * S);
            chassisPivot.add(slider);
            sliderGeo.dispose();

            makeStrutBetween(`stunt_subcage_strut_${tag}`, [sgn * 0.08 * S, 0.85 * S, -0.62 * S], [sgn * 0.11 * S, 0.88 * S, -0.96 * S], 0.014 * S, matCage, { embed: 0.018 * S, parent: chassisPivot });
            makeStrutBetween(`stunt_subcage_brace_${tag}`, [sgn * 0.095 * S, 0.64 * S, -0.40 * S], [sgn * 0.11 * S, 0.88 * S, -0.95 * S], 0.012 * S, matCage, { embed: 0.018 * S, parent: chassisPivot });
            const stuntPeg = makeMesh(`stunt_rear_peg_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.5), matCage);
            stuntPeg.position.set(sgn * 0.155 * S, 0.72 * S, -0.56 * S);
            chassisPivot.add(stuntPeg);
        }
        const scrapeBar = markNamedPart(makeMesh('stunt_12oclock_bar', makeRoundedBox(0.24 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5), matCage));
        scrapeBar.position.set(0, 0.88 * S, -0.97 * S);
        const sparkPad = makeMesh('stunt_spark_pad', makeRoundedBox(0.18 * S, 0.018 * S, 0.048 * S, 0.004 * S, 1, 2.4), matChrome);
        sparkPad.position.set(0, 0.862 * S, -0.985 * S);
        chassisPivot.add(scrapeBar, sparkPad);
    }

    // ---- 6. Articulated Rear Swingarm, Monoshock Piston, Drive Chain & Rear Knobby Wheel ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingPivotY, L.swingPivotZ], {
        role: 'suspension_swingarm', axes: ['x'], limitsDeg: { x: [-14, 10] }
    }));
    const rearRelY = L.rWheelRear - L.swingPivotY;
    const rearRelZ = L.rearAxleZ - L.swingPivotZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`swingarm_beam_${tag}`, [sgn * 0.105 * S, 0, 0], [sgn * 0.115 * S, rearRelY, rearRelZ], [0.028 * S, 0.020 * S], matFrame, { embed: 0.02 * S, parent: swingarmPivot });
    }
    makeStrutBetween('swingarm_cross_brace', [-0.105 * S, 0.01 * S, -0.14 * S], [0.105 * S, 0.01 * S, -0.14 * S], 0.024 * S, matFrame, { parent: swingarmPivot });
    makeStrutBetween('rear_axle_shaft', [-0.135 * S, rearRelY, rearRelZ], [0.135 * S, rearRelY, rearRelZ], 0.016 * S, matChrome, { parent: swingarmPivot });

    // Asymmetric Left (+X) Drive Chain & Toothed Rear Sprocket
    makeStrutBetween('drive_chain_upper', [0.095 * S, 0.042 * S, 0.02 * S], [0.095 * S, rearRelY + 0.088 * S, rearRelZ], 0.009 * S, matForkGold, { parent: swingarmPivot });
    makeStrutBetween('drive_chain_lower', [0.095 * S, -0.042 * S, 0.02 * S], [0.095 * S, rearRelY - 0.088 * S, rearRelZ], 0.009 * S, matForkGold, { parent: swingarmPivot });
    const chainGuard = makeMesh('chain_guard_l', makeRoundedBox(0.022 * S, 0.042 * S, 0.34 * S, 0.006 * S, 1, 2.4), matTrim);
    chainGuard.position.set(0.112 * S, 0.028 * S, -0.24 * S);
    swingarmPivot.add(chainGuard);

    buildTelescopingPiston('rear_shock', chassisPivot, [0, L.shockTopY, L.shockTopZ], swingarmPivot, [0, L.shockBotY - L.swingPivotY, L.shockBotZ - L.swingPivotZ], [0.028 * S, 0.014 * S], {
        cylinder: matCaliper, rod: matChrome
    }, { maxStrokeRatio: 1.6 });

    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', swingarmPivot, [0, rearRelY, rearRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRPivot, {
        scale: S, wheelR: L.rWheelRear, tireW: L.tireRearW, side: 'r', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const sprocketGeo = makeBeveledExtrude(makeCogPoints(16, 0.105 * S, 0.082 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'x' });
    const rearSprocket = makeMesh('rear_drive_sprocket', sprocketGeo, matForkGold);
    rearSprocket.position.set(L.tireRearW * 0.5 + 0.016 * S, 0, 0);
    wheelRPivot.add(rearSprocket);
    sprocketGeo.dispose();

    const rearLugGeo = makeRoundedBox(L.tireRearW * 0.78, 0.024 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const lug = makeMesh(`rear_knobby_lug_${i}`, rearLugGeo, matTire);
        lug.position.set(0, Math.cos(ang) * (L.rWheelRear - 0.006 * S), Math.sin(ang) * (L.rWheelRear - 0.006 * S));
        lug.rotation.x = ang;
        wheelRPivot.add(lug);
    }
    rearLugGeo.dispose();

    // ---- 7. Steerable Front Forks, Handlebars, Fender, Headlight & Front Knobby Wheel ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headTubeY, L.headTubeZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const steerHost = makeOffsetGroup(steerFrontPivot, 'steer_front_offset', { rot: [0, steerRad, 0] });

    const frontRelY = L.rWheelFront - L.headTubeY;
    const frontRelZ = L.frontAxleZ - L.headTubeZ;

    const upperClamp = makeMesh('triple_clamp_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.forkSpacing * 2 + 0.075 * S, 0.028 * S, 0.095 * S, 0.009 * S, 2, 2.5)), matFrame);
    upperClamp.position.set(0, 0.08 * S, -0.02 * S);
    const lowerClamp = makeMesh('triple_clamp_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.forkSpacing * 2 + 0.075 * S, 0.032 * S, 0.095 * S, 0.009 * S, 2, 2.5)), matFrame);
    lowerClamp.position.set(0, -0.08 * S, 0.05 * S);
    steerHost.add(upperClamp, lowerClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkTop = [sgn * L.forkSpacing, 0.11 * S, -0.035 * S];
        const forkMid = [sgn * L.forkSpacing, frontRelY * 0.52, frontRelZ * 0.52];
        const forkBot = [sgn * L.forkSpacing, frontRelY, frontRelZ];
        makeStrutBetween(`fork_upper_gold_${tag}`, forkTop, forkMid, L.rForkUpper, matForkGold, { embed: 0.015 * S, parent: steerHost });
        makeStrutBetween(`fork_stanchion_${tag}`, forkMid, forkBot, L.rForkLower, matChrome, { embed: 0.02 * S, parent: steerHost });
        const guard = makeMesh(`fork_guard_${tag}`, makeRoundedBox(0.036 * S, 0.24 * S, 0.052 * S, 0.008 * S, 1, 2.4), matSecondary);
        guard.position.set(sgn * (L.forkSpacing + 0.012 * S), frontRelY + 0.13 * S, frontRelZ - 0.01 * S);
        guard.rotation.x = -0.42;
        steerHost.add(guard);
    }
    makeStrutBetween('front_axle_shaft', [-L.forkSpacing - 0.02 * S, frontRelY, frontRelZ], [L.forkSpacing + 0.02 * S, frontRelY, frontRelZ], 0.015 * S, matChrome, { parent: steerHost });

    if (L.hasStuntCage) {
        const axlePegGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.068 * S], [0.015 * S, 0.074 * S], [0, 0.074 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fPeg = makeMesh(`stunt_front_axle_peg_${tag}`, axlePegGeo, matCage);
            fPeg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            fPeg.position.set(sgn * (L.forkSpacing + 0.018 * S), frontRelY, frontRelZ);
            steerHost.add(fPeg);
            const rPeg = makeMesh(`stunt_rear_axle_peg_${tag}`, axlePegGeo, matCage);
            rPeg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            rPeg.position.set(sgn * 0.132 * S, rearRelY, rearRelZ);
            swingarmPivot.add(rPeg);
        }
        axlePegGeo.dispose();
    }

    // Front High Motocross Fender, Number Plate & LED Headlight
    const frontFender = markNamedPart(makeMesh('front_mx_fender', bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.036 * S, 0.52 * S, 0.014 * S, 2, 2.5, 0.78)), matPlastics));
    frontFender.position.set(0, -0.125 * S, 0.25 * S);
    frontFender.rotation.x = 0.08;
    const frontPlate = markNamedPart(makeMesh('front_number_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.042 * S, 0.014 * S, 2, 2.5)), matPlastics));
    frontPlate.position.set(0, 0.02 * S, 0.085 * S);
    frontPlate.rotation.x = -0.26;
    steerHost.add(frontFender, frontPlate);
    mountSurfaceDecal('front_race_number_decal', frontPlate, matDecalPlate, [0.165 * S, 0.145 * S], {
        face: '+z', offsetUV: [0, 0.025 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: steerHost
    });

    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.175 * S, 0.068 * S, 0.048 * S, 0.014 * S, 0.020 * S, 0.006 * S), matTrim);
    hlBezel.position.set(0, -0.065 * S, 0.115 * S);
    hlBezel.rotation.x = -0.20;
    const hlLens = makeMesh('headlight_led_bar', makeRoundedBox(0.142 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
    hlLens.position.set(0, -0.065 * S, 0.132 * S);
    hlLens.rotation.x = -0.20;
    steerHost.add(hlBezel, hlLens);

    // Tapered Fatbar Handlebars, Grips, Bar Pad, Levers & Handguards
    const barPts = [
        [-L.barHalfW, L.barTopY - L.headTubeY, -0.06 * S],
        [-0.14 * S, L.barTopY - L.headTubeY - 0.02 * S, -0.025 * S],
        [0, 0.13 * S, -0.02 * S],
        [0.14 * S, L.barTopY - L.headTubeY - 0.02 * S, -0.025 * S],
        [L.barHalfW, L.barTopY - L.headTubeY, -0.06 * S]
    ];
    const handlebar = markNamedPart(makeMesh('handlebar_fatbar', makeTaperedTube(barPts, 0.014 * S, 16, 8), matFrame));
    const barPad = makeMesh('handlebar_pad', makeRoundedBox(0.19 * S, 0.052 * S, 0.052 * S, 0.018 * S, 2, 2.4), matPlastics);
    barPad.position.set(0, 0.175 * S, -0.022 * S);
    steerHost.add(handlebar, barPad);

    const gripGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.020 * S, 0.125 * S], [0.024 * S, 0.132 * S], [0, 0.132 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrim);
        grip.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        grip.position.set(sgn * (L.barHalfW - 0.12 * S), L.barTopY - L.headTubeY, -0.058 * S);
        const lever = makeMesh(`handlebar_lever_${tag}`, makeRoundedBox(0.105 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * (L.barHalfW - 0.11 * S), L.barTopY - L.headTubeY - 0.005 * S, -0.012 * S);
        const handguard = makeMesh(`handguard_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.082 * S, 0.032 * S, 0.012 * S, 1, 2.4)), matPlastics);
        handguard.position.set(sgn * (L.barHalfW - 0.04 * S), L.barTopY - L.headTubeY, 0.022 * S);
        handguard.rotation.y = -sgn * 0.24;
        steerHost.add(grip, lever, handguard);
    }
    gripGeo.dispose();

    // Front Knobby Wheel
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerHost, [0, frontRelY, frontRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFPivot, {
        scale: S, wheelR: L.rWheelFront, tireW: L.tireFrontW, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const frontLugGeo = makeRoundedBox(L.tireFrontW * 0.78, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const lug = makeMesh(`front_knobby_lug_${i}`, frontLugGeo, matTire);
        lug.position.set(0, Math.cos(ang) * (L.rWheelFront - 0.005 * S), Math.sin(ang) * (L.rWheelFront - 0.005 * S));
        lug.rotation.x = ang;
        wheelFPivot.add(lug);
    }
    frontLugGeo.dispose();

    // ---- 8. Sockets & Analytical Physics Collider ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.055 * S, -0.18 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('exhaust_fx', chassisPivot, [-0.135 * S, 0.84 * S, -0.76 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_dirt_bike', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(((L.rWheelFront + L.rWheelRear) * 0.5).toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}