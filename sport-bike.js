// Asset: sport_bike | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (MotoGP Superbike)

export const meta = {
    id: 'sport_bike',
    name: 'Apex Sport Bike',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'lean_steering', 'kickstand_park'],
    sceneTags: ['vehicle', 'motorcycle', 'sport_bike', 'superbike', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'cyber_cobalt', 'stealth_carbon', 'gp_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.44, min: 1.32, max: 1.58, step: 0.06 },
        hasAeroWings: { type: 'boolean', group: 'structure', default: true },
        kickstandDown: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex GP Crimson', values: { colorway: 'apex_crimson', accentColor: '', wheelbase: 1.44, hasAeroWings: true, kickstandDown: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Track Naked Mini', values: { colorway: 'gp_emerald', accentColor: '', wheelbase: 1.32, hasAeroWings: false, kickstandDown: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Endurance Parked', values: { colorway: 'cyber_cobalt', accentColor: '', wheelbase: 1.56, hasAeroWings: true, kickstandDown: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Carbon', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', wheelbase: 1.50, hasAeroWings: true, kickstandDown: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streetfighter Cobalt', values: { colorway: 'cyber_cobalt', accentColor: '#FF9E2C', wheelbase: 1.38, hasAeroWings: false, kickstandDown: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_helmet_visor', 'pit_lane_paddock_stand', 'apex_track_curb', 'racing_rider_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeCogPoints, bakeConvexEdgeHighlight,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'cyber_cobalt', 'stealth_carbon', 'gp_emerald'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.32, 1.58, 1.44);
    const hasAeroWings = options.hasAeroWings !== undefined ? Boolean(options.hasAeroWings) : true;
    const kickstandDown = clamp(options.kickstandDown, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasAeroWings, kickstandDown, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: { body: '#D62839', trim: '#22262E', frame: '#B8C4D0', rim: '#1E222A', caliper: '#D4A24C', fork: '#D4A24C', light: '#E6F9FF', stripe: '#FFF6E5' },
        cyber_cobalt: { body: '#2563EB', trim: '#1B2028', frame: '#C2CDD8', rim: '#D4A24C', caliper: '#FF3B6B', fork: '#C8A04A', light: '#00E5FF', stripe: '#EEF5FB' },
        stealth_carbon: { body: '#2A2F3A', trim: '#171A21', frame: '#525964', rim: '#3A414A', caliper: '#00E5FF', fork: '#8A94A2', light: '#00E5FF', stripe: '#00E5FF' },
        gp_emerald: { body: '#1F9D55', trim: '#1E232A', frame: '#AEB8C4', rim: '#232830', caliper: '#FF9E2C', fork: '#D4A24C', light: '#FFF6E5', stripe: '#D9F99D' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const wbLen = wheelbase * S;
    const rWheelVal = 0.32 * S;
    const fAxleZ = wbLen * 0.5;
    const rAxleZ = -wbLen * 0.5;
    const steerY = 0.86 * S;
    const steerZ = fAxleZ - 0.24 * S;
    const swY = 0.40 * S;
    const swZ = -0.14 * S;

    const L = strictLayout({
        S,
        wheelbaseLen: wbLen,
        rWheel: rWheelVal,
        tireWFront: 0.135 * S,
        tireWRear: 0.215 * S,
        frontAxleZ: fAxleZ,
        rearAxleZ: rAxleZ,
        steerHeadY: steerY,
        steerHeadZ: steerZ,
        swingarmY: swY,
        swingarmZ: swZ,
        seatY: 0.80 * S,
        seatZ: -0.26 * S,
        tankTopY: 0.99 * S,
        noseTipZ: fAxleZ + 0.32 * S,
        tailTipZ: rAxleZ - 0.28 * S,
        engineY: 0.42 * S,
        engineZ: 0.08 * S,
        shockTopY: 0.66 * S,
        shockTopZ: -0.22 * S,
        shockBotYLocal: -0.02 * S,
        shockBotZLocal: -0.22 * S,
        exhaustTipY: 0.56 * S,
        exhaustTipZ: rAxleZ - 0.10 * S,
        hasAeroWings
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18, metalness: 0.16,
        hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.10
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_bike_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEngine = makeMat('mat_bike_engine', 'metal_hardware', {
        color: '#343A44', roughness: 0.58, metalness: 0.44, hdrMetalness: 0.74
    });
    const matForkGold = makeMat('mat_bike_fork_gold', 'metal_hardware', {
        color: pal.fork, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#D8E0E8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', {
        color: '#1D2026', roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGrip = makeMat('mat_bike_grip', 'secondary_trim', {
        color: '#1B1E24', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1C1F26', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#737B88', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.24, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bike_windscreen', 'glass_clear', {
        color: '#5B8FB9', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.46,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_bike_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.22);
        ctx.lineTo(w * 0.92, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.32);
        ctx.lineTo(w * 0.04, h * 0.40);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.caliper;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.46);
        ctx.lineTo(w * 0.80, h * 0.38);
        ctx.lineTo(w * 0.76, h * 0.48);
        ctx.lineTo(w * 0.10, h * 0.56);
        ctx.closePath();
        ctx.fill();

        ctx.font = `900 ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX 01', w * 0.52, h * 0.74, w * 0.80);
    }, { width: 512, height: 256, transparent: true, alphaTest: 0.35, roughness: 0.30, metalness: 0.08 });

    const matDashDecal = makeCanvasDecal('mat_bike_tft_dash', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        const bars = 14;
        for (let i = 0; i < bars; i++) {
            const x = w * 0.08 + i * (w * 0.84 / bars);
            const barH = h * (0.14 + (i / bars) * 0.16);
            ctx.fillStyle = i >= 11 ? '#FF2A3C' : (i >= 8 ? '#FF9E2C' : lightHex);
            ctx.fillRect(x, h * 0.34 - barH, w * 0.045, barH);
        }
        ctx.font = `900 ${Math.round(h * 0.34)}px monospace`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('298', w * 0.08, h * 0.66, w * 0.46);
        ctx.font = `700 ${Math.round(h * 0.14)}px sans-serif`;
        ctx.fillStyle = '#8FA3BF';
        ctx.fillText('KM/H', w * 0.09, h * 0.86, w * 0.30);
        ctx.fillStyle = lightHex;
        ctx.font = `900 ${Math.round(h * 0.38)}px monospace`;
        ctx.textAlign = 'right';
        ctx.fillText('6', w * 0.90, h * 0.70, w * 0.25);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.42,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_trim) matByName.mat_bike_trim.color.set(p.trim);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_fork_gold) matByName.mat_bike_fork_gold.color.set(p.fork);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.6);
        }
        if (matByName.mat_bike_tft_dash) {
            setDayEmissive(matByName.mat_bike_tft_dash, lx, 0.42);
            setNightEmissive(matByName.mat_bike_tft_dash, lx, 1.35);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-45, 45] }
    }));

    // ---- 2. Engine Block, Crankcase, Covers & Radiator ----
    const engineCore = markNamedPart(makeMesh(
        'engine_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.32 * S, 0.44 * S, 0.03 * S, 2, 2.4)),
        matEngine
    ));
    engineCore.position.set(0, L.engineY, L.engineZ);

    const cylHead = makeMesh(
        'engine_cylinder_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.3)),
        matFrame
    );
    cylHead.position.set(0, L.engineY + 0.19 * S, L.engineZ + 0.08 * S);
    cylHead.rotation.x = 0.32;

    const oilPan = makeMesh(
        'engine_oil_pan',
        makeRoundedBox(0.24 * S, 0.09 * S, 0.34 * S, 0.02 * S, 2, 2.4),
        matEngine
    );
    oilPan.position.set(0, L.engineY - 0.17 * S, L.engineZ - 0.02 * S);

    const clutchGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.098 * S, 0.035 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const clutchCover = makeMesh('engine_clutch_cover', clutchGeo, matTrim);
    clutchCover.rotation.z = Math.PI * 0.5;
    clutchCover.position.set(-0.145 * S, L.engineY - 0.04 * S, L.engineZ - 0.06 * S);

    const statorCover = makeMesh('engine_stator_cover', clutchGeo, matEngine);
    statorCover.rotation.z = -Math.PI * 0.5;
    statorCover.position.set(0.145 * S, L.engineY - 0.05 * S, L.engineZ + 0.02 * S);
    clutchGeo.dispose();

    const radiator = makeMesh(
        'front_radiator',
        makeRecessedPanel(0.32 * S, 0.28 * S, 0.05 * S, 0.02 * S, 0.022 * S, 0.006 * S),
        matEngine
    );
    radiator.position.set(0, L.engineY + 0.08 * S, L.engineZ + 0.28 * S);
    radiator.rotation.x = 0.28;
    chassisPivot.add(engineCore, cylHead, oilPan, clutchCover, statorCover, radiator);

    // ---- 3. Twin-Spar Perimeter Frame & Rear Subframe ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sparGeo = makeTaperedTube([
            [sgn * 0.09 * S, L.steerHeadY - 0.06 * S, L.steerHeadZ - 0.04 * S],
            [sgn * 0.165 * S, L.engineY + 0.26 * S, L.engineZ + 0.06 * S],
            [sgn * 0.165 * S, L.swingarmY + 0.10 * S, L.swingarmZ + 0.02 * S],
            [sgn * 0.145 * S, L.swingarmY - 0.02 * S, L.swingarmZ]
        ], [0.032 * S, 0.038 * S, 0.036 * S, 0.030 * S], 12, 8, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`perimeter_frame_${tag}`, sparGeo, matFrame));
        sparGeo.dispose();

        makeStrutBetween(
            `subframe_upper_${tag}`,
            [sgn * 0.14 * S, L.swingarmY + 0.22 * S, L.swingarmZ + 0.02 * S],
            [sgn * 0.10 * S, L.seatY + 0.06 * S, L.tailTipZ + 0.26 * S],
            0.018 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `subframe_lower_${tag}`,
            [sgn * 0.14 * S, L.swingarmY + 0.02 * S, L.swingarmZ],
            [sgn * 0.10 * S, L.seatY + 0.02 * S, L.tailTipZ + 0.34 * S],
            0.016 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S }
        );
    }

    // ---- 4. Sculpted Fuel Tank, Cap, Saddle & Upswept Tail ----
    const tankPath = [
        [0, L.seatY - 0.02 * S, L.seatZ + 0.16 * S],
        [0, L.tankTopY - 0.08 * S, 0.06 * S],
        [0, L.tankTopY - 0.05 * S, 0.24 * S],
        [0, L.steerHeadY + 0.02 * S, L.steerHeadZ - 0.06 * S]
    ];
    const tankGeo = makeLoftSurface(tankPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.12 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.23 * S, scaleY: 0.19 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.21 * S, scaleY: 0.17 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.13 * S, scaleY: 0.10 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const fuelTank = markNamedPart(makeMesh('fuel_tank', bakeConvexEdgeHighlight(tankGeo, 0.06), matBody));
    tankGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.054 * S, 0.016 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const fuelCap = makeMesh('fuel_tank_cap', capGeo, matFrame);
    fuelCap.position.set(0, L.tankTopY + 0.055 * S, 0.16 * S);
    fuelCap.rotation.x = 0.08;
    capGeo.dispose();

    const tankPad = makeMesh(
        'tank_grip_pad',
        makeRoundedBox(0.11 * S, 0.016 * S, 0.18 * S, 0.005 * S, 1, 2.4),
        matTrim
    );
    tankPad.position.set(0, L.seatY + 0.11 * S, L.seatZ + 0.24 * S);
    tankPad.rotation.x = -0.52;

    const saddleGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.40 * S, 0.028 * S, 2, 2.5, 0.86);
    const riderSaddle = markNamedPart(makeMesh('rider_saddle', saddleGeo, matSeat));
    riderSaddle.position.set(0, L.seatY - 0.02 * S, L.seatZ);
    riderSaddle.rotation.x = -0.06;
    saddleGeo.dispose();

    const tailPath = [
        [0, L.seatY - 0.01 * S, L.seatZ - 0.14 * S],
        [0, L.seatY + 0.08 * S, L.rearAxleZ + 0.10 * S],
        [0, L.seatY + 0.15 * S, L.rearAxleZ - 0.12 * S],
        [0, L.seatY + 0.18 * S, L.tailTipZ]
    ];
    const tailGeo = makeLoftSurface(tailPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.11 * S },
        { t: 0.45, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.10 * S },
        { t: 0.80, profile: 'd_trim', scaleX: 0.095 * S, scaleY: 0.065 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.045 * S, scaleY: 0.032 * S }
    ], { tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const tailCowl = markNamedPart(makeMesh('tail_cowl', bakeConvexEdgeHighlight(tailGeo, 0.06), matBody));
    tailGeo.dispose();

    const tailLightHousing = makeMesh(
        'taillight_housing',
        makeRoundedBox(0.16 * S, 0.055 * S, 0.06 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    tailLightHousing.position.set(0, L.seatY + 0.16 * S, L.tailTipZ + 0.03 * S);
    const tailLightLens = makeMesh(
        'taillight_lens',
        makeRoundedBox(0.13 * S, 0.030 * S, 0.026 * S, 0.008 * S, 1, 2.8),
        matTaillight, false
    );
    tailLightLens.position.set(0, L.seatY + 0.16 * S, L.tailTipZ - 0.005 * S);

    const tailTidy = makeMesh(
        'tail_plate_bracket',
        makeRoundedBox(0.13 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.2),
        matTrim
    );
    tailTidy.position.set(0, L.seatY + 0.04 * S, L.tailTipZ + 0.14 * S);
    tailTidy.rotation.x = 0.42;
    chassisPivot.add(fuelTank, fuelCap, tankPad, riderSaddle, tailCowl, tailLightHousing, tailLightLens, tailTidy);

    // ---- 5. Front Aero Nose Cowling, Headlights, Windscreen, Side Fairings & Belly Pan ----
    const nosePath = [
        [0, L.steerHeadY - 0.04 * S, L.steerHeadZ - 0.02 * S],
        [0, L.steerHeadY + 0.02 * S, L.frontAxleZ - 0.02 * S],
        [0, L.steerHeadY - 0.05 * S, L.frontAxleZ + 0.18 * S],
        [0, L.steerHeadY - 0.12 * S, L.noseTipZ]
    ];
    const noseGeo = makeLoftSurface(nosePath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.16 * S },
        { t: 0.42, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.17 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.11 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.08 * S, scaleY: 0.055 * S }
    ], { tubularSeg: 12, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const noseCowling = markNamedPart(makeMesh('front_nose_cowling', bakeConvexEdgeHighlight(noseGeo, 0.06), matBody));
    noseGeo.dispose();

    const ramIntake = makeMesh(
        'ram_air_intake',
        makeRecessedPanel(0.11 * S, 0.065 * S, 0.06 * S, 0.012 * S, 0.032 * S, 0.005 * S),
        matTrim
    );
    ramIntake.position.set(0, L.steerHeadY - 0.10 * S, L.noseTipZ - 0.015 * S);

    const screenPath = [
        [0, L.steerHeadY + 0.08 * S, L.noseTipZ - 0.12 * S],
        [0, L.steerHeadY + 0.21 * S, L.frontAxleZ + 0.02 * S],
        [0, L.steerHeadY + 0.29 * S, L.steerHeadZ + 0.02 * S]
    ];
    const screenGeo = makeLoftSurface(screenPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.13 * S, scaleY: 0.045 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.19 * S, scaleY: 0.075 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.17 * S, scaleY: 0.060 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const windscreen = markNamedPart(makeMesh('aero_windscreen', screenGeo, matGlass, false));
    screenGeo.dispose();

    const bellyPath = [
        [0, L.engineY - 0.18 * S, L.engineZ - 0.26 * S],
        [0, L.engineY - 0.20 * S, L.engineZ + 0.06 * S],
        [0, L.engineY - 0.15 * S, L.engineZ + 0.34 * S]
    ];
    const bellyGeo = makeLoftSurface(bellyPath, [
        { t: 0.0, profile: 'rect', scaleX: 0.14 * S, scaleY: 0.06 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.19 * S, scaleY: 0.085 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.13 * S, scaleY: 0.065 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const bellyPan = markNamedPart(makeMesh('belly_pan', bakeConvexEdgeHighlight(bellyGeo, 0.05), matTrim));
    bellyGeo.dispose();

    chassisPivot.add(noseCowling, ramIntake, windscreen, bellyPan);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const hlHousing = makeMesh(
            `headlight_housing_${tag}`,
            makeRoundedBox(0.11 * S, 0.052 * S, 0.06 * S, 0.012 * S, 1, 2.4),
            matTrim
        );
        hlHousing.position.set(sgn * 0.105 * S, L.steerHeadY - 0.055 * S, L.noseTipZ - 0.085 * S);
        hlHousing.rotation.set(0.12, sgn * 0.36, sgn * -0.18);

        const hlLens = makeMesh(
            `headlight_drl_${tag}`,
            makeRoundedBox(0.095 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.8),
            matHeadlight, false
        );
        hlLens.position.set(sgn * 0.112 * S, L.steerHeadY - 0.050 * S, L.noseTipZ - 0.058 * S);
        hlLens.rotation.set(0.12, sgn * 0.36, sgn * -0.18);

        const fairingMesh = makeMesh(
            `side_fairing_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.36 * S, 0.56 * S, 0.022 * S, 2, 2.6, 0.88)),
            matBody
        );
        fairingMesh.position.set(sgn * 0.195 * S, L.engineY + 0.16 * S, L.engineZ + 0.24 * S);
        fairingMesh.rotation.set(-0.08, sgn * -0.07, sgn * 0.08);
        chassisPivot.add(hlHousing, hlLens, fairingMesh);

        mountSurfaceDecal(`livery_decal_${tag}`, fairingMesh, matLiveryDecal, [0.42 * S, 0.20 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: chassisPivot
        });

        const sideGill = makeMesh(
            `fairing_gill_${tag}`,
            makeRecessedPanel(0.045 * S, 0.13 * S, 0.24 * S, 0.012 * S, 0.020 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sideGill.position.set(sgn * 0.215 * S, L.engineY + 0.04 * S, L.engineZ + 0.12 * S);

        const mirrorStalk = makeStrutBetween(
            `mirror_stalk_${tag}`,
            [sgn * 0.16 * S, L.steerHeadY + 0.11 * S, L.frontAxleZ - 0.02 * S],
            [sgn * 0.31 * S, L.steerHeadY + 0.22 * S, L.frontAxleZ - 0.06 * S],
            0.011 * S, matTrim, { parent: chassisPivot, embed: 0.015 * S }
        );
        const mirrorCap = makeMesh(
            `mirror_cap_${tag}`,
            makeRoundedBox(0.105 * S, 0.048 * S, 0.042 * S, 0.012 * S, 2, 2.5),
            matBody
        );
        mirrorCap.position.set(sgn * 0.33 * S, L.steerHeadY + 0.22 * S, L.frontAxleZ - 0.06 * S);
        mirrorCap.rotation.y = sgn * -0.25;

        const rearsetBracket = makeMesh(
            `rearset_bracket_${tag}`,
            makeRoundedBox(0.024 * S, 0.095 * S, 0.11 * S, 0.006 * S, 1, 2.2),
            matFrame
        );
        rearsetBracket.position.set(sgn * 0.175 * S, L.swingarmY - 0.02 * S, L.swingarmZ - 0.08 * S);

        const footpegGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.085 * S], [0.010 * S, 0.092 * S], [0, 0.092 * S]
        ], 10);
        const footpeg = makeMesh(`footpeg_${tag}`, footpegGeo, matGrip);
        footpeg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        footpeg.position.set(sgn * 0.18 * S, L.swingarmY - 0.05 * S, L.swingarmZ - 0.10 * S);
        footpegGeo.dispose();

        chassisPivot.add(sideGill, mirrorStalk, mirrorCap, rearsetBracket, footpeg);
    }

    // ---- 6. Optional MotoGP Aero Package (Structure Knob) ----
    if (L.hasAeroWings) {
        const chinLip = makeMesh(
            'aero_chin_splitter',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.028 * S, 0.12 * S, 0.008 * S, 2, 2.4)),
            matTrim
        );
        chinLip.position.set(0, L.steerHeadY - 0.16 * S, L.noseTipZ - 0.05 * S);
        chassisPivot.add(chinLip);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingGeo = makeLoftSurface([
                [sgn * 0.19 * S, L.steerHeadY - 0.10 * S, L.frontAxleZ + 0.06 * S],
                [sgn * 0.34 * S, L.steerHeadY - 0.13 * S, L.frontAxleZ + 0.01 * S]
            ], [
                { t: 0.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S, twistDeg: -8 },
                { t: 1.0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.10 * S, twistDeg: -14 }
            ], { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
            const winglet = makeMesh(`aero_winglet_${tag}`, wingGeo, matTrim);
            wingGeo.dispose();

            const endplate = makeMesh(
                `aero_endplate_${tag}`,
                makeRoundedBox(0.014 * S, 0.075 * S, 0.12 * S, 0.004 * S, 1, 2.2),
                matBody
            );
            endplate.position.set(sgn * 0.345 * S, L.steerHeadY - 0.115 * S, L.frontAxleZ + 0.01 * S);

            const tailFin = makeMesh(
                `aero_tail_fin_${tag}`,
                makeRoundedBox(0.014 * S, 0.065 * S, 0.16 * S, 0.004 * S, 1, 2.2),
                matTrim
            );
            tailFin.position.set(sgn * 0.11 * S, L.seatY + 0.18 * S, L.rearAxleZ - 0.06 * S);
            tailFin.rotation.z = sgn * -0.18;

            chassisPivot.add(winglet, endplate, tailFin);
        }
    }

    // ---- 7. Hero Asymmetry: Right-Side (-X) Racing Exhaust System ----
    const headerGeo = makeTaperedTube([
        [-0.08 * S, L.engineY + 0.04 * S, L.engineZ + 0.18 * S],
        [-0.12 * S, L.engineY - 0.18 * S, L.engineZ + 0.14 * S],
        [-0.18 * S, L.engineY - 0.16 * S, L.swingarmZ - 0.06 * S],
        [-0.22 * S, L.exhaustTipY - 0.12 * S, L.rearAxleZ + 0.24 * S]
    ], [0.022 * S, 0.024 * S, 0.026 * S, 0.030 * S], 14, 10);
    const exhaustHeader = makeMesh('exhaust_header_r', headerGeo, matChrome);
    headerGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.056 * S, 0.06 * S], [0.062 * S, 0.34 * S],
        [0.044 * S, 0.40 * S], [0.032 * S, 0.40 * S], [0.032 * S, 0.36 * S], [0, 0.36 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const mufflerCan = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matTrim));
    mufflerCan.position.set(-0.22 * S, L.exhaustTipY - 0.12 * S, L.rearAxleZ + 0.24 * S);
    mufflerCan.rotation.set(0.32, -0.08, 0);
    mufflerGeo.dispose();

    const heatShield = makeMesh(
        'exhaust_heat_shield_r',
        makeRoundedBox(0.022 * S, 0.08 * S, 0.22 * S, 0.008 * S, 1, 2.4),
        matFrame
    );
    heatShield.position.set(-0.255 * S, L.exhaustTipY - 0.08 * S, L.rearAxleZ + 0.14 * S);
    heatShield.rotation.x = 0.32;
    chassisPivot.add(exhaustHeader, mufflerCan, heatShield);

    // ---- 8. Hero Asymmetry: Left-Side (+X) Articulated Kickstand ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.15 * S, 0.28 * S, -0.14 * S], {
        role: 'kickstand', axes: ['x', 'z'], limitsDeg: { x: [-75, 0], z: [0, 22] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', {
        rot: [-kickstandDown * 1.15, 0, kickstandDown * 0.22]
    });
    makeStrutBetween('kickstand_arm', [0, 0, 0], [0, -0.02 * S, -0.25 * S], [0.015 * S, 0.012 * S], matEngine, { parent: kickstandOffset, embed: 0.01 * S });
    const standPad = makeMesh(
        'kickstand_footpad',
        makeRoundedBox(0.048 * S, 0.014 * S, 0.055 * S, 0.004 * S, 1, 2.2),
        matFrame
    );
    standPad.position.set(0, -0.02 * S, -0.255 * S);
    kickstandOffset.add(standPad);

    // ---- 9. Front Steering Assembly, USD Forks, Clip-Ons, TFT Dash & Front Wheel ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.steerHeadY, L.steerHeadZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));

    const fWheelLocalY = L.rWheel - L.steerHeadY;
    const fWheelLocalZ = L.frontAxleZ - L.steerHeadZ;

    const upperClamp = makeMesh(
        'triple_clamp_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.09 * S, 0.010 * S, 2, 2.4)),
        matFrame
    );
    upperClamp.position.set(0, 0.02 * S, 0);

    const lowerClamp = makeMesh(
        'triple_clamp_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.095 * S, 0.010 * S, 2, 2.4)),
        matEngine
    );
    lowerClamp.position.set(0, -0.14 * S, 0.06 * S);

    const stemNutGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 6);
    const stemNut = makeMesh('steering_stem_nut', stemNutGeo, matForkGold);
    stemNut.position.set(0, 0.034 * S, 0);
    stemNutGeo.dispose();

    const dashHousing = makeMesh(
        'tft_dash_housing',
        makeRoundedBox(0.18 * S, 0.095 * S, 0.032 * S, 0.010 * S, 2, 2.4),
        matTrim
    );
    dashHousing.position.set(0, 0.095 * S, 0.11 * S);
    dashHousing.rotation.x = -0.58;
    steerFrontPivot.add(upperClamp, lowerClamp, stemNut, dashHousing);

    mountSurfaceDecal('tft_dash_screen', dashHousing, matDashDecal, [0.155 * S, 0.076 * S], {
        face: '-z',
        surfaceOffset: 0.003,
        parent: steerFrontPivot
    });

    const brakeCupGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const brakeCup = makeMesh('front_brake_reservoir', brakeCupGeo, matGlass, false);
    brakeCup.position.set(-0.16 * S, 0.055 * S, 0.01 * S);
    brakeCupGeo.dispose();
    steerFrontPivot.add(brakeCup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkX = sgn * 0.105 * S;
        const forkMidY = fWheelLocalY * 0.56;
        const forkMidZ = fWheelLocalZ * 0.56;

        makeStrutBetween(
            `fork_upper_${tag}`,
            [forkX, 0.035 * S, 0],
            [forkX, forkMidY, forkMidZ],
            0.028 * S, matForkGold, { parent: steerFrontPivot, embed: 0.015 * S }
        );
        makeStrutBetween(
            `fork_lower_${tag}`,
            [forkX, forkMidY, forkMidZ],
            [forkX, fWheelLocalY, fWheelLocalZ],
            0.021 * S, matChrome, { parent: steerFrontPivot, embed: 0.018 * S }
        );

        const forkFoot = makeMesh(
            `fork_axle_foot_${tag}`,
            makeRoundedBox(0.038 * S, 0.068 * S, 0.075 * S, 0.010 * S, 1, 2.3),
            matEngine
        );
        forkFoot.position.set(forkX, fWheelLocalY, fWheelLocalZ);

        makeStrutBetween(
            `clipon_bar_${tag}`,
            [forkX, 0.01 * S, -0.01 * S],
            [sgn * 0.34 * S, -0.045 * S, -0.08 * S],
            0.015 * S, matFrame, { parent: steerFrontPivot, embed: 0.012 * S }
        );
        makeStrutBetween(
            `handlebar_grip_${tag}`,
            [sgn * 0.21 * S, -0.015 * S, -0.045 * S],
            [sgn * 0.34 * S, -0.045 * S, -0.08 * S],
            0.020 * S, matGrip, { parent: steerFrontPivot, embed: 0.005 * S }
        );
        makeStrutBetween(
            `hand_lever_${tag}`,
            [sgn * 0.21 * S, -0.015 * S, -0.01 * S],
            [sgn * 0.32 * S, -0.040 * S, -0.025 * S],
            0.007 * S, matFrame, { parent: steerFrontPivot, embed: 0.008 * S }
        );
        steerFrontPivot.add(forkFoot);
    }

    const fFenderPath = [
        [0, fWheelLocalY + L.rWheel + 0.025 * S, fWheelLocalZ - 0.20 * S],
        [0, fWheelLocalY + L.rWheel + 0.045 * S, fWheelLocalZ],
        [0, fWheelLocalY + L.rWheel + 0.010 * S, fWheelLocalZ + 0.19 * S]
    ];
    const fFenderGeo = makeLoftSurface(fFenderPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.082 * S, scaleY: 0.026 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.088 * S, scaleY: 0.028 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.068 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    steerFrontPivot.add(makeMesh('front_fender', fFenderGeo, matBody));
    fFenderGeo.dispose();

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, fWheelLocalY, fWheelLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireWFront, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 10. Rear Swingarm, Monoshock Hydraulic Piston, Sprocket & Rear Wheel ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingarmY, L.swingarmZ], {
        role: 'suspension_swingarm', axes: ['x'], limitsDeg: { x: [-10, 12] }
    }));

    const rWheelLocalY = L.rWheel - L.swingarmY;
    const rWheelLocalZ = L.rearAxleZ - L.swingarmZ;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armGeo = makeTaperedTube([
            [sgn * 0.13 * S, 0, 0],
            [sgn * 0.155 * S, rWheelLocalY * 0.35, rWheelLocalZ * 0.45],
            [sgn * 0.148 * S, rWheelLocalY, rWheelLocalZ]
        ], [0.036 * S, 0.042 * S, 0.028 * S], 10, 8, { profile: 'rect', aspect: 1.65, normalHint: [0, 1, 0] });
        swingarmPivot.add(makeMesh(`swingarm_beam_${tag}`, armGeo, matFrame));
        armGeo.dispose();
    }

    const swBrace = makeMesh(
        'swingarm_cross_brace',
        makeRoundedBox(0.28 * S, 0.065 * S, 0.11 * S, 0.014 * S, 2, 2.4),
        matFrame
    );
    swBrace.position.set(0, -0.01 * S, -0.12 * S);

    const huggerPath = [
        [0, rWheelLocalY + L.rWheel + 0.015 * S, rWheelLocalZ + 0.28 * S],
        [0, rWheelLocalY + L.rWheel + 0.050 * S, rWheelLocalZ + 0.10 * S],
        [0, rWheelLocalY + L.rWheel + 0.035 * S, rWheelLocalZ - 0.08 * S]
    ];
    const huggerGeo = makeLoftSurface(huggerPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.118 * S, scaleY: 0.026 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.122 * S, scaleY: 0.028 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.100 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const rearHugger = makeMesh('rear_tire_hugger', huggerGeo, matTrim);
    huggerGeo.dispose();

    const chainGuard = makeMesh(
        'chain_guard_l',
        makeRoundedBox(0.028 * S, 0.042 * S, Math.abs(rWheelLocalZ) * 0.85, 0.008 * S, 1, 2.2),
        matTrim
    );
    chainGuard.position.set(0.135 * S, rWheelLocalY + 0.08 * S, rWheelLocalZ * 0.50);

    const sprocketPts = makeCogPoints(16, 0.105 * S, 0.086 * S, 0.52);
    const sprocketGeo = makeBeveledExtrude(sprocketPts, 0.014 * S, 0.003 * S, { axis: 'x' });
    const rearSprocket = makeMesh('rear_drive_sprocket_l', sprocketGeo, matForkGold);
    rearSprocket.position.set(0.125 * S, rWheelLocalY, rWheelLocalZ);
    sprocketGeo.dispose();

    swingarmPivot.add(swBrace, rearHugger, chainGuard, rearSprocket);

    buildTelescopingPiston(
        'rear_monoshock',
        chassisPivot, [0, L.shockTopY, L.shockTopZ],
        swingarmPivot, [0, L.shockBotYLocal, L.shockBotZLocal],
        [0.034 * S, 0.018 * S],
        { cylinder: matCaliper, rod: matChrome },
        { maxStrokeRatio: 1.6 }
    );

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', swingarmPivot, [0, rWheelLocalY, rWheelLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireWRear, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.02 * S, L.seatZ], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('thruster_fx', chassisPivot, [-0.24 * S, L.exhaustTipY, L.exhaustTipZ], [0, Math.PI, 0], {
        accepts: ['vfx_thruster', 'vfx_trail']
    });

    addAutoCollider(chassisPivot, { name: 'col_bike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFrontPivot, { name: 'col_bike_front', type: 'box', parentNode: steerFrontPivot, layer: 'vehicle' });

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