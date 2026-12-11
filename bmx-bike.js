// Asset: bmx_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Freestyle 20-inch BMX bike with chromoly frame, spoked fat tires, right-side 25T drivetrain, high-rise bars, and optional stunt grind pegs & race number plate.

export const meta = {
    id: 'bmx_bike',
    name: 'Freestyle BMX Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rideable_bike', 'steerable_handlebars'],
    sceneTags: ['vehicle', 'bmx', 'bicycle', 'freestyle', 'street', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'street_cobalt', options: ['street_cobalt', 'chrome_pro', 'neon_hazard', 'matte_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.08, step: 0.04 },
        hasGrindPegs: { type: 'boolean', group: 'structure', default: true },
        hasNumberPlate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Street Cobalt Freestyle', values: { colorway: 'street_cobalt', accentColor: '', wheelbase: 0.96, hasGrindPegs: true, hasNumberPlate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Park Stripped', values: { colorway: 'matte_stealth', accentColor: '', wheelbase: 0.86, hasGrindPegs: false, hasNumberPlate: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Pro Cruiser Race', values: { colorway: 'chrome_pro', accentColor: '#FF9E2C', wheelbase: 1.08, hasGrindPegs: true, hasNumberPlate: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Neon Street', values: { colorway: 'neon_hazard', accentColor: '#00E5FF', wheelbase: 0.96, hasGrindPegs: true, hasNumberPlate: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrome Race Spec', values: { colorway: 'chrome_pro', accentColor: '#C93B4B', wheelbase: 1.02, hasGrindPegs: false, hasNumberPlate: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bmx_quarter_pipe_ramp', 'street_skate_rail', 'bmx_rider_helmet', 'city_asphalt_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['street_cobalt', 'chrome_pro', 'neon_hazard', 'matte_stealth'], 'street_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseVal = clamp(options.wheelbase, 0.86, 1.08, 0.96);
    const hasGrindPegs = options.hasGrindPegs !== undefined ? Boolean(options.hasGrindPegs) : true;
    const hasNumberPlate = options.hasNumberPlate !== undefined ? Boolean(options.hasNumberPlate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseVal, hasGrindPegs, hasNumberPlate, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        street_cobalt: { frame: '#2F6FD6', fork: '#242A34', accent: '#FF9E2C', rim: '#2A303B', hub: '#FF9E2C', light: '#00E5FF', plateBg: '#EEF5FB', plateNum: '#1D232E' },
        chrome_pro: { frame: '#C8D3DE', fork: '#B8C4D0', accent: '#C93B4B', rim: '#1E232B', hub: '#C93B4B', light: '#FFF3C4', plateBg: '#1F242D', plateNum: '#EEF5FB' },
        neon_hazard: { frame: '#2E3440', fork: '#222730', accent: '#00E5FF', rim: '#222730', hub: '#00E5FF', light: '#00E5FF', plateBg: '#191D24', plateNum: '#00E5FF' },
        matte_stealth: { frame: '#343A45', fork: '#262B34', accent: '#D4A24C', rim: '#23272F', hub: '#D4A24C', light: '#FF9E2C', plateBg: '#2A2F38', plateNum: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.street_cobalt;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const halfWB = wheelbaseVal * 0.5 * S;
    const L = strictLayout({
        S,
        wheelbase: wheelbaseVal * S,
        rWheel: 0.26 * S,
        rRimOuter: 0.206 * S,
        rRimInner: 0.184 * S,
        tireW: 0.084 * S,
        rimW: 0.044 * S,
        rHub: 0.028 * S,
        frontAxleZ: halfWB,
        rearAxleZ: -halfWB,
        bbY: 0.295 * S,
        bbZ: -0.095 * S,
        htBotY: 0.505 * S,
        htBotZ: halfWB - 0.112 * S,
        htTopY: 0.655 * S,
        htTopZ: halfWB - 0.152 * S,
        htMidY: 0.580 * S,
        htMidZ: halfWB - 0.132 * S,
        stTopY: 0.575 * S,
        stTopZ: -0.195 * S,
        saddleY: 0.705 * S,
        saddleZ: -0.242 * S,
        barTopY: 0.945 * S,
        barTopZ: halfWB - 0.168 * S,
        barHalfW: 0.345 * S,
        rearDropoutX: 0.068 * S,
        frontDropoutX: 0.064 * S,
        rFrameTube: 0.0185 * S,
        rStayTube: 0.0115 * S,
        rSprocket: 0.068 * S,
        rCog: 0.028 * S,
        rPeg: 0.022 * S,
        pegLen: 0.105 * S,
        crankLen: 0.145 * S,
        driveX: -0.048 * S,
        hasGrindPegs,
        hasNumberPlate
    });

    const matFrame = makeMat('mat_bmx_frame', 'primary_surface', {
        color: pal.frame, roughness: colorway === 'chrome_pro' ? 0.22 : 0.28,
        metalness: colorway === 'chrome_pro' ? 0.56 : 0.18,
        hdrMetalness: colorway === 'chrome_pro' ? 0.90 : 0.35, hdrClearcoat: 0.75
    });
    const matFork = makeMat('mat_bmx_fork', 'secondary_trim', {
        color: pal.fork, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.78
    });
    const matAccent = makeMat('mat_bmx_accent', 'primary_surface', {
        color: accentHex, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.85
    });
    const matSteel = makeMat('mat_bmx_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_bmx_dark_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.46, metalness: 0.48, hdrMetalness: 0.76, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_bmx_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSaddle = makeMat('mat_bmx_saddle', 'cloth_accent', {
        color: '#272B33', roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_bmx_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bmx_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_bmx_hub', 'metal_hardware', {
        color: pal.hub, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSpoke = makeMat('mat_bmx_spoke', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matPlate = makeMat('mat_bmx_plate', 'secondary_trim', {
        color: pal.plateBg, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.50
    });
    const matLight = makeMat('mat_bmx_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bmx_taillight', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_bmx_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plateBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, h * 0.20);
        ctx.fillRect(0, h * 0.86, w, h * 0.14);
        ctx.fillStyle = pal.plateNum;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY BMX', w * 0.5, h * 0.10, w * 0.84);
        ctx.font = '900 220px sans-serif';
        ctx.fillText('88', w * 0.5, h * 0.54, w * 0.82);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PRO STREET', w * 0.5, h * 0.93, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.street_cobalt;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bmx_frame) matByName.mat_bmx_frame.color.set(p.frame);
        if (matByName.mat_bmx_fork) matByName.mat_bmx_fork.color.set(p.fork);
        if (matByName.mat_bmx_accent) matByName.mat_bmx_accent.color.set(ax);
        if (matByName.mat_bmx_rim) matByName.mat_bmx_rim.color.set(p.rim);
        if (matByName.mat_bmx_hub) matByName.mat_bmx_hub.color.set(ax);
        if (matByName.mat_bmx_plate) matByName.mat_bmx_plate.color.set(p.plateBg);
        if (matByName.mat_bmx_headlight) {
            matByName.mat_bmx_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bmx_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_bmx_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-14, 14] }
    }));

    // ---- 1. CHROMOLY BMX FRAME ----
    const htAngleX = Math.atan2(L.htBotZ - L.htTopZ, L.htTopY - L.htBotY);
    const htLen = Math.hypot(L.htTopY - L.htBotY, L.htBotZ - L.htTopZ);
    const headTubeGeo = makeLatheProfile([
        [0, -htLen * 0.5], [0.025 * S, -htLen * 0.5], [0.025 * S, -htLen * 0.34],
        [0.0215 * S, -htLen * 0.16], [0.0215 * S, htLen * 0.16],
        [0.025 * S, htLen * 0.34], [0.025 * S, htLen * 0.5], [0, htLen * 0.5]
    ], 14);
    const headTube = markNamedPart(makeMesh('bmx_head_tube', headTubeGeo, matFrame));
    headTube.position.set(0, L.htMidY, L.htMidZ);
    headTube.rotation.x = htAngleX;
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    const bbGeo = makeLatheProfile([
        [0, -0.042 * S], [0.028 * S, -0.042 * S], [0.030 * S, -0.034 * S],
        [0.030 * S, 0.034 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    bbGeo.rotateZ(Math.PI * 0.5);
    const bbShell = markNamedPart(makeMesh('bmx_bb_shell', bbGeo, matFrame));
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);
    bbGeo.dispose();

    makeStrutBetween('bmx_top_tube', [0, L.htTopY - 0.022 * S, L.htTopZ - 0.004 * S], [0, L.stTopY - 0.022 * S, L.stTopZ + 0.006 * S], [L.rFrameTube * 0.92, L.rFrameTube * 0.88], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: chassisPivot });
    makeStrutBetween('bmx_down_tube', [0, L.htBotY + 0.026 * S, L.htBotZ - 0.008 * S], [0, L.bbY, L.bbZ], [L.rFrameTube * 1.06, L.rFrameTube * 1.02], matFrame, { embed: 0.020 * S, radialSeg: 10, parent: chassisPivot });
    makeStrutBetween('bmx_seat_tube', [0, L.bbY, L.bbZ], [0, L.stTopY, L.stTopZ], [L.rFrameTube * 0.96, L.rFrameTube * 0.90], matFrame, { embed: 0.016 * S, radialSeg: 10, parent: chassisPivot });

    const gussetGeo = makeBeveledExtrude([[0, 0], [0.085 * S, 0.016 * S], [0.085 * S, -0.016 * S]], 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    const gussetUpper = makeMesh('frame_gusset_upper', gussetGeo, matFrame);
    gussetUpper.position.set(0, L.htTopY - 0.036 * S, L.htTopZ - 0.068 * S);
    const gussetLower = makeMesh('frame_gusset_lower', gussetGeo, matFrame);
    gussetLower.position.set(0, L.htBotY + 0.014 * S, L.htBotZ - 0.070 * S);
    gussetLower.rotation.x = 0.42;
    chassisPivot.add(gussetUpper, gussetLower);
    gussetGeo.dispose();

    const dropoutRearGeo = makeBeveledExtrude([
        [-0.024 * S, -0.022 * S], [0.026 * S, -0.018 * S], [0.034 * S, 0.018 * S], [-0.016 * S, 0.026 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chainstayGeo = makeTaperedTube([
            [sgn * 0.028 * S, L.bbY - 0.005 * S, L.bbZ - 0.012 * S],
            [sgn * 0.056 * S, L.bbY - 0.018 * S, L.bbZ - 0.13 * S],
            [sgn * L.rearDropoutX, L.rWheel, L.rearAxleZ + 0.01 * S]
        ], [L.rStayTube * 1.15, L.rStayTube, L.rStayTube * 0.85], 10, 8);
        chassisPivot.add(makeMesh(`bmx_chainstay_${tag}`, chainstayGeo, matFrame));
        chainstayGeo.dispose();

        const seatstayGeo = makeTaperedTube([
            [sgn * 0.018 * S, L.stTopY - 0.036 * S, L.stTopZ - 0.008 * S],
            [sgn * 0.058 * S, L.rWheel + 0.16 * S, L.rearAxleZ + 0.12 * S],
            [sgn * L.rearDropoutX, L.rWheel + 0.008 * S, L.rearAxleZ + 0.008 * S]
        ], [L.rStayTube * 1.0, L.rStayTube * 0.92, L.rStayTube * 0.82], 10, 8);
        chassisPivot.add(makeMesh(`bmx_seatstay_${tag}`, seatstayGeo, matFrame));
        seatstayGeo.dispose();

        const drop = makeMesh(`rear_dropout_${tag}`, dropoutRearGeo, matFrame);
        drop.position.set(sgn * L.rearDropoutX, L.rWheel, L.rearAxleZ);
        chassisPivot.add(drop);
    }
    dropoutRearGeo.dispose();

    makeStrutBetween('chainstay_bridge', [-0.052 * S, L.bbY - 0.018 * S, L.bbZ - 0.12 * S], [0.052 * S, L.bbY - 0.018 * S, L.bbZ - 0.12 * S], 0.0085 * S, matFrame, { embed: 0.008 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('seatstay_brake_bridge', [-0.054 * S, L.rWheel + 0.185 * S, L.rearAxleZ + 0.145 * S], [0.054 * S, L.rWheel + 0.185 * S, L.rearAxleZ + 0.145 * S], 0.009 * S, matFrame, { embed: 0.008 * S, radialSeg: 8, parent: chassisPivot });

    // Rear U-brake calipers
    const uBrakeGeo = makeRoundedBox(0.016 * S, 0.068 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`rear_ubrake_${sgn > 0 ? 'l' : 'r'}`, uBrakeGeo, matDarkIron);
        arm.position.set(sgn * 0.048 * S, L.rWheel + 0.195 * S, L.rearAxleZ + 0.135 * S);
        arm.rotation.z = sgn * 0.22;
        chassisPivot.add(arm);
    }
    uBrakeGeo.dispose();

    // ---- 2. SEATPOST, PIVOTAL SADDLE & REAR LED TAILLIGHT ----
    const clampGeo = makeLatheProfile([[0, -0.014 * S], [0.023 * S, -0.014 * S], [0.023 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const seatClamp = makeMesh('bmx_seat_clamp', clampGeo, matAccent);
    seatClamp.position.set(0, L.stTopY, L.stTopZ);
    seatClamp.rotation.x = -0.32;
    chassisPivot.add(seatClamp);
    clampGeo.dispose();

    makeStrutBetween('bmx_seat_post', [0, L.stTopY - 0.01 * S, L.stTopZ + 0.004 * S], [0, L.saddleY - 0.018 * S, L.saddleZ + 0.006 * S], 0.0135 * S, matDarkIron, { embed: 0.016 * S, radialSeg: 10, parent: chassisPivot });

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.044 * S, 0.215 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.82, taperAnchor: 'bottom' }));
    const saddle = markNamedPart(makeMesh('bmx_saddle', saddleGeo, matSaddle));
    saddle.position.set(0, L.saddleY, L.saddleZ);
    saddle.rotation.x = -0.16;
    chassisPivot.add(saddle);
    saddleGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`saddle_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.022 * S, L.saddleY - 0.024 * S, L.saddleZ + 0.055 * S], [sgn * 0.026 * S, L.saddleY - 0.012 * S, L.saddleZ - 0.068 * S], 0.0045 * S, matSteel, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });
    }

    const tailHousing = makeMesh('rear_taillight_housing', makeRoundedBox(0.046 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.5), matDarkIron);
    tailHousing.position.set(0, L.saddleY - 0.024 * S, L.saddleZ - 0.088 * S);
    const tailLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTailLight, false);
    tailLens.position.set(0, L.saddleY - 0.024 * S, L.saddleZ - 0.100 * S);
    chassisPivot.add(tailHousing, tailLens);

    // ---- 3. RIGHT-SIDE DRIVETRAIN & CRANKSET ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const sprocketGeo = makeBeveledExtrude(makeCogPoints(22, L.rSprocket, L.rSprocket * 0.85, 0.48), 0.008 * S, 0.0018 * S, { axis: 'x', bevelSegments: 1 });
    const sprocket = markNamedPart(makeMesh('bmx_front_sprocket', sprocketGeo, matAccent));
    sprocket.position.set(L.driveX, 0, 0);
    crankPivot.add(sprocket);
    sprocketGeo.dispose();

    const crankCapGeo = makeLatheProfile([[0, -0.008 * S], [0.018 * S, -0.008 * S], [0.018 * S, 0.008 * S], [0, 0.008 * S]], 10);
    crankCapGeo.rotateZ(Math.PI * 0.5);
    const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.022 * S, 0.082 * S, 0.005 * S, 2, 2.4));

    for (const [tag, sgn, ang] of [['l', 1, 0.42], ['r', -1, 0.42 + Math.PI]]) {
        const armX = sgn * 0.062 * S;
        const endY = -Math.cos(ang) * L.crankLen;
        const endZ = Math.sin(ang) * L.crankLen;
        const cap = makeMesh(`crank_boss_${tag}`, crankCapGeo, matSteel);
        cap.position.set(armX, 0, 0);
        crankPivot.add(cap);
        makeStrutBetween(`crank_arm_${tag}`, [armX, 0, 0], [armX + sgn * 0.014 * S, endY, endZ], [0.014 * S, 0.011 * S], matDarkIron, { embed: 0.008 * S, radialSeg: 8, parent: crankPivot });
        makeStrutBetween(`pedal_spindle_${tag}`, [armX + sgn * 0.012 * S, endY, endZ], [armX + sgn * 0.068 * S, endY, endZ], 0.006 * S, matSteel, { embed: 0.008 * S, radialSeg: 6, parent: crankPivot });
        const pedal = makeMesh(`bmx_pedal_${tag}`, pedalGeo, matRubber);
        pedal.position.set(armX + sgn * 0.064 * S, endY, endZ);
        crankPivot.add(pedal);
    }
    crankCapGeo.dispose();
    pedalGeo.dispose();

    // Chain runs (right side -X)
    const chainTopGeo = makeTaperedTube([
        [L.driveX, L.bbY + L.rSprocket * 0.90, L.bbZ],
        [L.driveX, L.rWheel + L.rCog * 0.92, L.rearAxleZ]
    ], 0.0055 * S, 6, 6, { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] });
    const chainBotGeo = makeTaperedTube([
        [L.driveX, L.bbY - L.rSprocket * 0.90, L.bbZ],
        [L.driveX, L.rWheel - L.rCog * 0.92, L.rearAxleZ]
    ], 0.0055 * S, 6, 6, { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] });
    chassisPivot.add(makeMesh('bmx_chain_upper', chainTopGeo, matSteel), makeMesh('bmx_chain_lower', chainBotGeo, matSteel));
    chainTopGeo.dispose();
    chainBotGeo.dispose();

    // ---- 4. STEERING ASSEMBLY (FORK, STEM, HIGH-RISE BARS, NUMBER PLATE, HEADLIGHT) ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.htMidY, L.htMidZ], {
        role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const steerHost = makeOffsetGroup(steerPivot, 'steer_front_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const fAxleRelY = L.rWheel - L.htMidY;
    const fAxleRelZ = L.frontAxleZ - L.htMidZ;
    const htBotRelY = L.htBotY - L.htMidY;
    const htBotRelZ = L.htBotZ - L.htMidZ;
    const htTopRelY = L.htTopY - L.htMidY;
    const htTopRelZ = L.htTopZ - L.htMidZ;

    const headsetGeo = makeLatheProfile([[0, -0.012 * S], [0.026 * S, -0.012 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const hsTop = makeMesh('headset_cap_top', headsetGeo, matAccent);
    hsTop.position.set(0, htTopRelY + 0.008 * S, htTopRelZ - 0.002 * S);
    hsTop.rotation.x = htAngleX;
    const hsBot = makeMesh('headset_cap_bot', headsetGeo, matAccent);
    hsBot.position.set(0, htBotRelY - 0.008 * S, htBotRelZ + 0.002 * S);
    hsBot.rotation.x = htAngleX;
    steerHost.add(hsTop, hsBot);
    headsetGeo.dispose();

    const forkCrown = makeMesh('bmx_fork_crown', makeRoundedBox(0.116 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.4), matFork);
    forkCrown.position.set(0, htBotRelY - 0.024 * S, htBotRelZ + 0.008 * S);
    forkCrown.rotation.x = htAngleX;
    steerHost.add(forkCrown);

    const dropoutFrontGeo = makeBeveledExtrude([
        [-0.018 * S, -0.020 * S], [0.022 * S, -0.016 * S], [0.020 * S, 0.022 * S], [-0.016 * S, 0.022 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bladeGeo = makeTaperedTube([
            [sgn * 0.048 * S, htBotRelY - 0.022 * S, htBotRelZ + 0.008 * S],
            [sgn * L.frontDropoutX, (htBotRelY + fAxleRelY) * 0.5, (htBotRelZ + fAxleRelZ) * 0.45],
            [sgn * L.frontDropoutX, fAxleRelY, fAxleRelZ]
        ], [0.015 * S, 0.0135 * S, 0.0115 * S], 10, 8);
        steerHost.add(makeMesh(`bmx_fork_blade_${tag}`, bladeGeo, matFork));
        bladeGeo.dispose();

        const fDrop = makeMesh(`front_dropout_${tag}`, dropoutFrontGeo, matFork);
        fDrop.position.set(sgn * L.frontDropoutX, fAxleRelY, fAxleRelZ);
        steerHost.add(fDrop);
    }
    dropoutFrontGeo.dispose();

    // Stem & High-Rise 2-Piece BMX Handlebars
    const stemY = htTopRelY + 0.042 * S;
    const stemZ = htTopRelZ + 0.018 * S;
    makeStrutBetween('steerer_spacer', [0, htTopRelY, htTopRelZ], [0, stemY, htTopRelZ - 0.010 * S], 0.017 * S, matDarkIron, { embed: 0.012 * S, radialSeg: 10, parent: steerHost });
    const stemBody = markNamedPart(makeMesh('bmx_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.072 * S, 0.008 * S, 2, 2.5)), matAccent));
    stemBody.position.set(0, stemY, stemZ);
    const stemClamp = makeMesh('bmx_stem_faceplate', makeRoundedBox(0.056 * S, 0.030 * S, 0.026 * S, 0.006 * S, 2, 2.5), matDarkIron);
    stemClamp.position.set(0, stemY + 0.014 * S, stemZ + 0.024 * S);
    steerHost.add(stemBody, stemClamp);

    const barRelY = L.barTopY - L.htMidY;
    const barRelZ = L.barTopZ - L.htMidZ;
    const barRiseBaseY = stemY + 0.016 * S;
    const barRiseBaseZ = stemZ + 0.024 * S;

    const handlebarGeo = makeTaperedTube([
        [-L.barHalfW, barRelY - 0.012 * S, barRelZ - 0.034 * S],
        [-0.175 * S, barRelY, barRelZ],
        [-0.125 * S, barRelY - 0.015 * S, barRelZ + 0.006 * S],
        [-0.088 * S, barRiseBaseY + 0.018 * S, barRiseBaseZ],
        [0, barRiseBaseY, barRiseBaseZ],
        [0.088 * S, barRiseBaseY + 0.018 * S, barRiseBaseZ],
        [0.125 * S, barRelY - 0.015 * S, barRelZ + 0.006 * S],
        [0.175 * S, barRelY, barRelZ],
        [L.barHalfW, barRelY - 0.012 * S, barRelZ - 0.034 * S]
    ], 0.0125 * S, 24, 10);
    steerHost.add(markNamedPart(makeMesh('bmx_handlebar', handlebarGeo, matFork)));
    handlebarGeo.dispose();

    const crossBarY = barRelY - 0.068 * S;
    const crossBarZ = (barRelZ + barRiseBaseZ) * 0.52;
    makeStrutBetween('bmx_handlebar_crossbar', [-0.118 * S, crossBarY, crossBarZ], [0.118 * S, crossBarY, crossBarZ], 0.0095 * S, matFork, { embed: 0.012 * S, radialSeg: 8, parent: steerHost });

    // Flanged BMX grips, bar ends & right-side brake lever
    const gripGeo = makeLatheProfile([
        [0, -0.066 * S], [0.026 * S, -0.066 * S], [0.026 * S, -0.056 * S],
        [0.018 * S, -0.054 * S], [0.019 * S, 0.056 * S], [0.018 * S, 0.066 * S], [0, 0.066 * S]
    ], 12);
    gripGeo.rotateZ(Math.PI * 0.5);
    const barEndGeo = makeLatheProfile([[0, -0.008 * S], [0.0185 * S, -0.008 * S], [0.017 * S, 0.008 * S], [0, 0.008 * S]], 10);
    barEndGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`bmx_grip_${tag}`, gripGeo, matRubber);
        grip.position.set(sgn * (L.barHalfW - 0.062 * S), barRelY - 0.008 * S, barRelZ - 0.022 * S);
        grip.rotation.y = sgn * 0.18;
        if (sgn < 0) grip.rotation.z = Math.PI;
        const cap = makeMesh(`bmx_barend_${tag}`, barEndGeo, matAccent);
        cap.position.set(sgn * (L.barHalfW + 0.004 * S), barRelY - 0.013 * S, barRelZ - 0.035 * S);
        cap.rotation.y = sgn * 0.18;
        steerHost.add(grip, cap);
    }
    gripGeo.dispose();
    barEndGeo.dispose();

    const leverPerch = makeMesh('brake_lever_perch_r', makeRoundedBox(0.026 * S, 0.032 * S, 0.032 * S, 0.005 * S, 2, 2.4), matDarkIron);
    leverPerch.position.set(-0.205 * S, barRelY - 0.004 * S, barRelZ + 0.008 * S);
    const leverBlade = makeMesh('brake_lever_blade_r', makeRoundedBox(0.072 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4), matAccent);
    leverBlade.position.set(-0.246 * S, barRelY - 0.010 * S, barRelZ + 0.032 * S);
    leverBlade.rotation.y = -0.26;
    steerHost.add(leverPerch, leverBlade);

    // Compact Front LED Headlight on crossbar
    const frontLightHousing = makeMesh('front_light_housing', makeRoundedBox(0.068 * S, 0.034 * S, 0.044 * S, 0.008 * S, 2, 2.5), matDarkIron);
    frontLightHousing.position.set(0, crossBarY + 0.024 * S, crossBarZ + 0.016 * S);
    const frontLightLens = makeMesh('front_light_lens', makeRoundedBox(0.052 * S, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.6), matLight, false);
    frontLightLens.position.set(0, crossBarY + 0.024 * S, crossBarZ + 0.036 * S);
    steerHost.add(frontLightHousing, frontLightLens);

    // Optional Front Race Number Plate (structure knob)
    if (L.hasNumberPlate) {
        const plateGeo = makeBeveledExtrude([
            [-0.088 * S, 0.082 * S], [0.088 * S, 0.082 * S],
            [0.074 * S, -0.068 * S], [0.046 * S, -0.094 * S],
            [-0.046 * S, -0.094 * S], [-0.074 * S, -0.068 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const numPlate = markNamedPart(makeMesh('bmx_number_plate', plateGeo, matPlate));
        numPlate.position.set(0, crossBarY - 0.046 * S, crossBarZ + 0.032 * S);
        numPlate.rotation.x = -0.14;
        steerHost.add(numPlate);
        plateGeo.dispose();

        mountSurfaceDecal('bmx_number_plate_decal', numPlate, matPlateDecal, [0.142 * S, 0.142 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false
        });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`plate_strap_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.062 * S, crossBarY, crossBarZ], [sgn * 0.062 * S, crossBarY + 0.012 * S, crossBarZ + 0.026 * S], 0.006 * S, matRubber, { embed: 0.006 * S, radialSeg: 6, parent: steerHost });
        }
    }

    // ---- 5. SPOKED 20-INCH BMX WHEELS (FRONT & REAR) ----
    const tireHalfW = L.tireW * 0.5;
    const rTireMid = (L.rWheel + L.rRimOuter) * 0.5;
    const tireGeo = makeLatheProfile([
        [L.rRimOuter - 0.004 * S, -L.rimW * 0.44],
        [rTireMid, -tireHalfW * 0.94],
        [L.rWheel - 0.008 * S, -tireHalfW * 0.72],
        [L.rWheel, -tireHalfW * 0.28],
        [L.rWheel, tireHalfW * 0.28],
        [L.rWheel - 0.008 * S, tireHalfW * 0.72],
        [rTireMid, tireHalfW * 0.94],
        [L.rRimOuter - 0.004 * S, L.rimW * 0.44],
        [L.rRimInner, L.rimW * 0.36],
        [L.rRimInner, -L.rimW * 0.36],
        [L.rRimOuter - 0.004 * S, -L.rimW * 0.44]
    ], 24);
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimGeo = makeLatheProfile([
        [L.rRimInner - 0.004 * S, -L.rimW * 0.40],
        [L.rRimOuter + 0.002 * S, -L.rimW * 0.50],
        [L.rRimOuter + 0.002 * S, L.rimW * 0.50],
        [L.rRimInner - 0.004 * S, L.rimW * 0.40],
        [L.rRimInner - 0.004 * S, -L.rimW * 0.40]
    ], 24);
    rimGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.056 * S], [0.012 * S, -0.056 * S], [0.012 * S, -0.044 * S],
        [L.rHub, -0.042 * S], [L.rHub, -0.032 * S], [0.018 * S, -0.028 * S],
        [0.018 * S, 0.028 * S], [L.rHub, 0.032 * S], [L.rHub, 0.042 * S],
        [0.012 * S, 0.044 * S], [0.012 * S, 0.056 * S], [0, 0.056 * S]
    ], 14);
    hubGeo.rotateZ(Math.PI * 0.5);

    const buildBmxWheel = (prefix, parentPivot, hasRearCog) => {
        parentPivot.add(markNamedPart(makeMesh(`${prefix}_tire`, tireGeo, matTire)));
        parentPivot.add(makeMesh(`${prefix}_rim`, rimGeo, matRim));
        parentPivot.add(makeMesh(`${prefix}_hub`, hubGeo, matHub));

        const spokeCount = 12;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sgn = i % 2 === 0 ? 1 : -1;
            const rimAng = ang + sgn * 0.16;
            const pHub = [sgn * 0.036 * S, Math.sin(ang) * (L.rHub * 0.82), Math.cos(ang) * (L.rHub * 0.82)];
            const pRim = [0, Math.sin(rimAng) * (L.rRimInner + 0.004 * S), Math.cos(rimAng) * (L.rRimInner + 0.004 * S)];
            makeStrutBetween(`${prefix}_spoke_${i}`, pHub, pRim, 0.0028 * S, matSpoke, { embed: 0.004 * S, radialSeg: 5, parent: parentPivot });
        }

        const valve = makeMesh(`${prefix}_valve`, makeRoundedBox(0.008 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.2), matHub);
        valve.position.set(0, L.rRimInner - 0.012 * S, 0);
        parentPivot.add(valve);

        if (hasRearCog) {
            const cogGeo = makeBeveledExtrude(makeCogPoints(10, L.rCog, L.rCog * 0.76, 0.50), 0.008 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 });
            const cog = makeMesh(`${prefix}_cassette_cog`, cogGeo, matSpoke);
            cog.position.set(L.driveX, 0, 0);
            parentPivot.add(cog);
            cogGeo.dispose();
        }
    };

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerHost, [0, fAxleRelY, fAxleRelZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildBmxWheel('wheel_front', wheelFrontPivot, false);

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildBmxWheel('wheel_rear', wheelRearPivot, true);

    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();

    // ---- 6. OPTIONAL STUNT GRIND PEGS & HUB GUARDS (structure knob) ----
    if (L.hasGrindPegs) {
        const pegGeo = makeLatheProfile([
            [0, 0], [L.rPeg * 0.96, 0], [L.rPeg, 0.008 * S],
            [L.rPeg, L.pegLen - 0.008 * S], [L.rPeg * 0.82, L.pegLen], [0, L.pegLen]
        ], 12);
        pegGeo.rotateZ(-Math.PI * 0.5);
        const guardGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rPeg * 1.42, -0.008 * S], [L.rPeg * 1.42, 0.008 * S], [0, 0.008 * S]
        ], 12);
        guardGeo.rotateZ(Math.PI * 0.5);

        for (const [host, tag, baseX, yPos, zPos] of [
            [steerHost, 'f', L.frontDropoutX, fAxleRelY, fAxleRelZ],
            [chassisPivot, 'r', L.rearDropoutX, L.rWheel, L.rearAxleZ]
        ]) {
            for (const sgn of [-1, 1]) {
                const side = sgn > 0 ? 'l' : 'r';
                const peg = makeMesh(`grind_peg_${tag}${side}`, pegGeo, matDarkIron);
                peg.position.set(sgn * (baseX + 0.004 * S), yPos, zPos);
                if (sgn < 0) peg.rotation.y = Math.PI;
                const guard = makeMesh(`hub_guard_${tag}${side}`, guardGeo, matAccent);
                guard.position.set(sgn * (baseX - 0.008 * S), yPos, zPos);
                host.add(peg, guard);
            }
        }
        pegGeo.dispose();
        guardGeo.dispose();
    }

    // ---- 7. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.025 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_bmx_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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