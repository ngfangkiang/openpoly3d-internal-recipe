// Asset: racing_go_kart | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle
// Open-wheel racing go-kart with asymmetric 2-stroke engine, sculpted sidepods, 512px livery & live axles.

export const meta = {
    id: 'racing_go_kart',
    name: 'Apex Racing Go-Kart',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_wheels'],
    sceneTags: ['vehicle', 'kart', 'racing', 'motorsport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_red', options: ['apex_red', 'racing_blue', 'carbon_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.30, step: 0.15 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        hasRollBar: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Red GP', values: { colorway: 'apex_red', accentColor: '', chassisLength: 2.05, hasRearWing: true, hasRollBar: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprint Cadet', values: { colorway: 'racing_blue', accentColor: '', chassisLength: 1.85, hasRearWing: false, hasRollBar: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Endurance Pro', values: { colorway: 'apex_red', accentColor: '', chassisLength: 2.30, hasRearWing: true, hasRollBar: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Neon GP', values: { colorway: 'carbon_lime', accentColor: '#00E5FF', chassisLength: 2.15, hasRearWing: true, hasRollBar: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Club Roll-Cage', values: { colorway: 'racing_blue', accentColor: '#FF9E2C', chassisLength: 2.00, hasRearWing: false, hasRollBar: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['racing_pit_gantry', 'racing_tire_barrier', 'racing_driver_chibi', 'racing_trophy_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLoftSurface, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_red', 'racing_blue', 'carbon_lime'], 'apex_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 1.85, 2.30, 2.05);
    const hasRearWing = options.hasRearWing !== undefined ? Boolean(options.hasRearWing) : true;
    const hasRollBar = options.hasRollBar !== undefined ? Boolean(options.hasRollBar) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearWing, hasRollBar, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_red: { body: '#C93B4B', secondary: '#EEF5FB', frame: '#2E3440', rim: '#D4A24C', caliper: '#FF9E2C', light: '#00E5FF', number: '07' },
        racing_blue: { body: '#2F6FD6', secondary: '#FFF6E5', frame: '#242933', rim: '#C2CDD8', caliper: '#C93B4B', light: '#FF9E2C', number: '24' },
        carbon_lime: { body: '#2B313B', secondary: '#56A846', frame: '#1C2027', rim: '#A8B6C4', caliper: '#56A846', light: '#00E5FF', number: '88' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_red;
    const lightHex = resolveHex(accentColor, pal.light);
    const sm = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        frameHalfW: 0.34 * S,
        floorY: 0.075 * S,
        rWheel: 0.175 * S,
        tireWFront: 0.145 * S,
        tireWRear: 0.195 * S,
        frontAxleZ: chassisLength * 0.34 * S,
        rearAxleZ: -chassisLength * 0.32 * S,
        frontTrackHalfW: 0.56 * S,
        rearTrackHalfW: 0.61 * S,
        rTube: 0.022 * S,
        sidepodZRear: -chassisLength * 0.32 * S + 0.175 * S + 0.055 * S,
        sidepodZFront: chassisLength * 0.34 * S - 0.175 * S - 0.055 * S,
        sidepodInnerX: 0.35 * S,
        sidepodOuterX: 0.61 * S,
        sidepodH: 0.25 * S,
        seatZ: -0.09 * S,
        seatBaseY: 0.12 * S,
        steerColBaseZ: 0.54 * S,
        steerHubY: 0.56 * S,
        steerHubZ: 0.24 * S,
        rSteerWheel: 0.145 * S,
        engineX: -0.34 * S,
        engineZ: -0.35 * S,
        radX: 0.33 * S,
        radZ: -0.30 * S,
        wingY: 0.78 * S,
        wingZ: -chassisLength * 0.45 * S,
        hasRearWing: hasRearWing ? 1 : 0,
        hasRollBar: hasRollBar ? 1 : 0
    });

    const matBody = makeMat('mat_kart_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.78, weathering: 'subtle'
    });
    const matSecondary = makeMat('mat_kart_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.32, metalness: 0.08
    });
    const matFrame = makeMat('mat_kart_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85
    });
    const matCarbon = makeMat('mat_kart_carbon', 'secondary_trim', {
        color: '#22262E', roughness: 0.58, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSeat = makeMat('mat_kart_seat', 'cloth_accent', {
        color: '#262B34', roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_kart_tire', 'secondary_trim', {
        color: '#1D2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_kart_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_kart_rotor', 'metal_hardware', {
        color: '#76808C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_kart_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matAlloy = makeMat('mat_kart_alloy', 'metal_hardware', {
        color: '#BCC7D4', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_kart_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLight = makeMat('mat_kart_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_kart_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalNumber = makeCanvasDecal('mat_kart_num_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 36);
        ctx.fill();
        ctx.lineWidth = 16;
        ctx.strokeStyle = '#1E232B';
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(42, 42, w - 84, 34);
        ctx.fillStyle = '#1B2028';
        ctx.font = '900 250px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.number, w * 0.5, h * 0.57, w - 110);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.04, transparent: true });

    const matDecalSide = makeCanvasDecal('mat_kart_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.moveTo(28, h * 0.18);
        ctx.lineTo(w - 28, h * 0.18);
        ctx.lineTo(w - 64, h * 0.82);
        ctx.lineTo(14, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(44, h * 0.26, w - 120, 18);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(44, h * 0.70, w - 150, 14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`APEX ${pal.number}`, w * 0.48, h * 0.50, w - 120);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04, transparent: true });

    const matDecalDash = makeCanvasDecal('mat_kart_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10151C';
        ctx.fillRect(0, 0, w, h);
        const bars = 10;
        for (let i = 0; i < bars; i++) {
            ctx.fillStyle = i < 6 ? '#56A846' : (i < 8 ? '#FF9E2C' : '#FF2A3C');
            ctx.fillRect(28 + i * 46, 22, 36, 32);
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 96px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('14,200', w * 0.5, h * 0.55, w - 60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('LAP 0:42.8', w * 0.5, h * 0.84, w - 60);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.04, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_kart_body) matByName.mat_kart_body.color.set(p.body);
        if (matByName.mat_kart_secondary) matByName.mat_kart_secondary.color.set(p.secondary);
        if (matByName.mat_kart_frame) matByName.mat_kart_frame.color.set(p.frame);
        if (matByName.mat_kart_rim) matByName.mat_kart_rim.color.set(p.rim);
        if (matByName.mat_kart_caliper) matByName.mat_kart_caliper.color.set(p.caliper);
        if (matByName.mat_kart_light) {
            matByName.mat_kart_light.color.set(lx);
            setDayEmissive(matByName.mat_kart_light, lx, 0.28);
            setNightEmissive(matByName.mat_kart_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Floorpan tray & tubular steel perimeter frame
    const floorLen = L.frontAxleZ - L.rearAxleZ + 0.28 * S;
    const floorZ = (L.frontAxleZ + L.rearAxleZ) * 0.5 + 0.04 * S;
    const floorTray = markNamedPart(makeMesh(
        'kart_floorpan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 1.92, 0.036 * S, floorLen, 0.012 * S, 2, sm)),
        matCarbon
    ));
    floorTray.position.set(0, L.floorY + 0.018 * S, floorZ);
    chassisPivot.add(floorTray);

    const railY = L.floorY + 0.048 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railGeo = makeTaperedTube([
            [sgn * L.frameHalfW, railY, L.rearAxleZ - 0.14 * S],
            [sgn * L.frameHalfW, railY, L.seatZ],
            [sgn * (L.frameHalfW * 0.84), railY + 0.01 * S, L.frontAxleZ - 0.04 * S],
            [sgn * (L.frameHalfW * 0.62), railY + 0.015 * S, L.halfL - 0.08 * S]
        ], L.rTube, 18, 8);
        chassisPivot.add(makeMesh(`chassis_rail_${tag}`, railGeo, matFrame));
        railGeo.dispose();

        // Side nerf bar under sidepod
        const nerfGeo = makeTaperedTube([
            [sgn * L.frameHalfW, railY + 0.02 * S, L.sidepodZRear + 0.08 * S],
            [sgn * (L.sidepodOuterX - 0.04 * S), railY + 0.03 * S, L.sidepodZRear + 0.14 * S],
            [sgn * (L.sidepodOuterX - 0.04 * S), railY + 0.03 * S, L.sidepodZFront - 0.14 * S],
            [sgn * (L.frameHalfW * 0.90), railY + 0.02 * S, L.sidepodZFront - 0.06 * S]
        ], L.rTube * 0.82, 16, 8);
        chassisPivot.add(makeMesh(`side_nerf_bar_${tag}`, nerfGeo, matFrame));
        nerfGeo.dispose();
    }

    makeStrutBetween('crossmember_front', [-L.frameHalfW * 0.86, railY, L.frontAxleZ - 0.04 * S], [L.frameHalfW * 0.86, railY, L.frontAxleZ - 0.04 * S], L.rTube, matFrame, { parent: chassisPivot });
    makeStrutBetween('crossmember_mid', [-L.frameHalfW, railY, L.seatZ + 0.16 * S], [L.frameHalfW, railY, L.seatZ + 0.16 * S], L.rTube, matFrame, { parent: chassisPivot });
    makeStrutBetween('crossmember_rear', [-L.frameHalfW, railY, L.rearAxleZ + 0.08 * S], [L.frameHalfW, railY, L.rearAxleZ + 0.08 * S], L.rTube, matFrame, { parent: chassisPivot });

    // Front & rear tubular wrap-around bumpers
    const frontBumperGeo = makeTaperedTube([
        [-L.frameHalfW * 0.65, railY + 0.02 * S, L.halfL - 0.12 * S],
        [-0.40 * S, railY + 0.04 * S, L.halfL + 0.01 * S],
        [0, railY + 0.045 * S, L.halfL + 0.055 * S],
        [0.40 * S, railY + 0.04 * S, L.halfL + 0.01 * S],
        [L.frameHalfW * 0.65, railY + 0.02 * S, L.halfL - 0.12 * S]
    ], L.rTube * 1.15, 20, 8);
    chassisPivot.add(markNamedPart(makeMesh('front_bumper_loop', frontBumperGeo, matCarbon)));
    frontBumperGeo.dispose();

    const rearBumperGeo = makeTaperedTube([
        [-L.frameHalfW, railY + 0.06 * S, L.rearAxleZ - 0.10 * S],
        [-L.rearTrackHalfW - 0.05 * S, railY + 0.08 * S, -L.halfL + 0.02 * S],
        [0, railY + 0.08 * S, -L.halfL - 0.03 * S],
        [L.rearTrackHalfW + 0.05 * S, railY + 0.08 * S, -L.halfL + 0.02 * S],
        [L.frameHalfW, railY + 0.06 * S, L.rearAxleZ - 0.10 * S]
    ], L.rTube * 1.25, 22, 8);
    chassisPivot.add(markNamedPart(makeMesh('rear_bumper_bar', rearBumperGeo, matCarbon)));
    rearBumperGeo.dispose();

    // 2. Sculpted Front Nose Cone & Nassau Fairing
    const nosePts = [
        [0, railY + 0.06 * S, L.halfL + 0.02 * S],
        [0, railY + 0.11 * S, L.frontAxleZ + 0.12 * S],
        [0, railY + 0.17 * S, L.frontAxleZ - 0.10 * S]
    ];
    const noseGeo = bakeConvexEdgeHighlight(makeLoftSurface(nosePts, [
        { t: 0.0, profile: 'rect', scaleX: 0.18 * S, scaleY: 0.055 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.25 * S, scaleY: 0.085 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.23 * S, scaleY: 0.105 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }));
    const noseCone = markNamedPart(makeMesh('front_nose_cone', noseGeo, matBody));
    chassisPivot.add(noseCone);
    noseGeo.dispose();

    const nassauProfile = [
        [-0.18 * S, 0], [0.18 * S, 0], [0.14 * S, 0.36 * S], [-0.14 * S, 0.36 * S]
    ];
    const nassauGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nassauProfile, 0.048 * S, 0.014 * S, { cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const nassauPanel = markNamedPart(makeMesh('nassau_front_fairing', nassauGeo, matBody));
    nassauPanel.position.set(0, railY + 0.16 * S, L.steerColBaseZ - 0.02 * S);
    nassauPanel.rotation.x = -0.46;
    chassisPivot.add(nassauPanel);
    nassauGeo.dispose();

    mountSurfaceDecal('decal_nose_number', nassauPanel, matDecalNumber, [0.22 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Twin front nose LED racing strips
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRoundedBox(0.11 * S, 0.044 * S, 0.06 * S, 0.01 * S, 2, sm), matCarbon);
        hlHousing.position.set(sgn * 0.15 * S, railY + 0.13 * S, L.halfL - 0.06 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.15 * S, railY + 0.13 * S, L.halfL - 0.026 * S);
        chassisPivot.add(hlHousing, hlLens);
    }

    // 3. Sculpted Left & Right Sidepods + Recessed Lateral Scoops + Livery Decals
    const sidepodLen = L.sidepodZFront - L.sidepodZRear;
    const sidepodW = L.sidepodOuterX - L.sidepodInnerX;
    const sidepodCenterX = (L.sidepodInnerX + L.sidepodOuterX) * 0.5;
    const sidepodCenterZ = (L.sidepodZFront + L.sidepodZRear) * 0.5;
    const sidepodCenterY = L.floorY + 0.03 * S + L.sidepodH * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidepodW, L.sidepodH, sidepodLen, 0.048 * S, 3, sm));
        const pod = markNamedPart(makeMesh(`sidepod_${tag}`, podGeo, matBody));
        pod.position.set(sgn * sidepodCenterX, sidepodCenterY, sidepodCenterZ);
        chassisPivot.add(pod);
        podGeo.dispose();

        // Top aero trim accent stripe
        const stripe = makeMesh(`sidepod_stripe_${tag}`, makeRoundedBox(sidepodW * 0.62, 0.016 * S, sidepodLen * 0.76, 0.006 * S, 2, sm), matSecondary);
        stripe.position.set(sgn * sidepodCenterX, sidepodCenterY + L.sidepodH * 0.5 + 0.004 * S, sidepodCenterZ);
        chassisPivot.add(stripe);

        // Lateral recessed air intake scoop (proper upAxis '+x'/'-x' so zero protrusion)
        const scoop = makeMesh(
            `sidepod_intake_${tag}`,
            makeRecessedPanel(0.045 * S, L.sidepodH * 0.56, sidepodLen * 0.30, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matCarbon
        );
        scoop.position.set(sgn * (L.sidepodOuterX - 0.012 * S), sidepodCenterY, sidepodCenterZ + sidepodLen * 0.22);
        chassisPivot.add(scoop);

        mountSurfaceDecal(`decal_sidepod_${tag}`, pod, matDecalSide, [sidepodLen * 0.44, L.sidepodH * 0.58], {
            face: sgn > 0 ? '+x' : '-x', offsetUV: [sgn > 0 ? 0.14 * S : -0.14 * S, 0],
            surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
    }

    // 4. Sculpted Racing Bucket Seat & Central Fuel Tank + Pedals
    const seatGroup = makeGroup('bucket_seat_group');
    seatGroup.position.set(0, L.seatBaseY, L.seatZ);
    chassisPivot.add(seatGroup);

    const seatBase = markNamedPart(makeMesh('seat_base_shell', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.07 * S, 0.42 * S, 0.022 * S, 2, sm)), matCarbon));
    seatBase.position.set(0, 0.035 * S, 0.02 * S);
    const seatCushion = makeMesh('seat_cushion_pad', makeRoundedBox(0.34 * S, 0.042 * S, 0.36 * S, 0.018 * S, 2, sm), matSeat);
    seatCushion.position.set(0, 0.072 * S, 0.02 * S);
    const seatBack = makeMesh('seat_backrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.50 * S, 0.075 * S, 0.024 * S, 2, sm, 0.86)), matCarbon);
    seatBack.position.set(0, 0.28 * S, -0.20 * S);
    seatBack.rotation.x = -0.26;
    const seatPad = makeMesh('seat_backrest_pad', makeRoundedBox(0.32 * S, 0.40 * S, 0.042 * S, 0.016 * S, 2, sm, 0.88), matSeat);
    seatPad.position.set(0, 0.28 * S, -0.168 * S);
    seatPad.rotation.x = -0.26;
    const seatHeadrest = makeMesh('seat_headrest_pad', makeRoundedBox(0.22 * S, 0.12 * S, 0.055 * S, 0.02 * S, 2, sm), matSecondary);
    seatHeadrest.position.set(0, 0.51 * S, -0.255 * S);
    seatHeadrest.rotation.x = -0.18;
    seatGroup.add(seatBase, seatCushion, seatBack, seatPad, seatHeadrest);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_bolster_${tag}`, makeRoundedBox(0.065 * S, 0.28 * S, 0.22 * S, 0.02 * S, 2, sm), matSeat);
        bolster.position.set(sgn * 0.19 * S, 0.16 * S, -0.06 * S);
        seatGroup.add(bolster);
        makeStrutBetween(`seat_stay_${tag}`, [sgn * 0.15 * S, L.seatBaseY + 0.32 * S, L.seatZ - 0.22 * S], [sgn * L.frameHalfW * 0.85, railY + 0.04 * S, L.rearAxleZ + 0.06 * S], 0.013 * S, matAlloy, { parent: chassisPivot });
    }

    // Central floor-mounted racing fuel tank & cap
    const fuelTank = makeMesh('fuel_tank', makeRoundedBox(0.20 * S, 0.14 * S, 0.26 * S, 0.032 * S, 2, sm), matSecondary);
    fuelTank.position.set(0, L.floorY + 0.105 * S, 0.30 * S);
    const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.026 * S], [0, 0.026 * S]], 12);
    const fuelCap = makeMesh('fuel_tank_cap', capGeo, matBrass);
    fuelCap.position.set(0, L.floorY + 0.172 * S, 0.30 * S);
    chassisPivot.add(fuelTank, fuelCap);
    capGeo.dispose();

    // Gas & brake pedals
    for (const [tag, px] of [['brake', 0.15 * S], ['gas', -0.15 * S]]) {
        const pedal = makeMesh(`pedal_${tag}`, makeRoundedBox(0.055 * S, 0.13 * S, 0.018 * S, 0.006 * S, 2, sm), matAlloy);
        pedal.position.set(px, L.floorY + 0.12 * S, L.frontAxleZ + 0.04 * S);
        pedal.rotation.x = -0.32;
        chassisPivot.add(pedal);
    }

    // 5. Steering Column & Articulated Racing Steering Wheel + Digital Telemetry Dash
    makeStrutBetween('steering_column', [0, railY + 0.03 * S, L.steerColBaseZ], [0, L.steerHubY, L.steerHubZ], 0.018 * S, matFrame, { parent: chassisPivot });
    const colClamp = makeMesh('steering_column_brace', makeRoundedBox(0.12 * S, 0.05 * S, 0.06 * S, 0.012 * S, 2, sm), matAlloy);
    colClamp.position.set(0, railY + 0.24 * S, (L.steerColBaseZ + L.steerHubZ) * 0.5 + 0.04 * S);
    chassisPivot.add(colClamp);

    const steerWheelPivot = markNamedPart(mountPivotAtLocal('steer_wheel_pivot', chassisPivot, [0, L.steerHubY, L.steerHubZ], {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 110] }
    }));
    const steerTilt = makeOffsetGroup(steerWheelPivot, 'steer_wheel_tilt_offset', { rot: [0.52, 0, 0] });

    const rimTorus = new THREE.TorusGeometry(L.rSteerWheel, 0.019 * S, 10, 24);
    steerTilt.add(markNamedPart(makeMesh('steering_wheel_rim', rimTorus, matSeat)));
    rimTorus.dispose();

    const hubBox = makeMesh('steering_wheel_hub', makeRoundedBox(0.11 * S, 0.08 * S, 0.042 * S, 0.014 * S, 2, sm), matCarbon);
    steerTilt.add(hubBox);
    for (const [sTag, sx, sy, ang] of [['l', 0.075 * S, 0, 0], ['r', -0.075 * S, 0, 0], ['b', 0, -0.075 * S, Math.PI * 0.5]]) {
        const spoke = makeMesh(`steering_spoke_${sTag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.4), matAlloy);
        spoke.position.set(sx, sy, 0);
        spoke.rotation.z = ang;
        steerTilt.add(spoke);
    }

    const dashScreen = makeMesh('telemetry_dash_housing', makeRoundedBox(0.13 * S, 0.076 * S, 0.026 * S, 0.010 * S, 2, sm), matCarbon);
    dashScreen.position.set(0, 0.078 * S, 0.012 * S);
    steerTilt.add(dashScreen);
    mountSurfaceDecal('decal_telemetry_dash', dashScreen, matDecalDash, [0.105 * S, 0.054 * S], {
        face: '-z', surfaceOffset: 0.004 * S
    });

    // 6. Hero Asymmetry: Right-Side (-X) 2-Stroke Racing Engine & Expansion Exhaust
    const engGroup = makeGroup('engine_assembly_group');
    engGroup.position.set(L.engineX, railY + 0.02 * S, L.engineZ);
    chassisPivot.add(engGroup);

    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.24 * S, 0.024 * S, 2, sm)), matAlloy));
    crankcase.position.set(0, 0.07 * S, 0);
    const cylCore = makeMesh('engine_cylinder_core', makeRoundedBox(0.13 * S, 0.16 * S, 0.13 * S, 0.022 * S, 2, sm), matFrame);
    cylCore.position.set(0, 0.21 * S, -0.02 * S);
    engGroup.add(crankcase, cylCore);

    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`engine_cooling_fin_${i + 1}`, makeRoundedBox(0.19 * S, 0.012 * S, 0.19 * S, 0.004 * S, 1, 2.4), matAlloy);
        fin.position.set(0, 0.155 * S + i * 0.036 * S, -0.02 * S);
        engGroup.add(fin);
    }
    const sparkGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.048 * S], [0, 0.048 * S]], 10);
    const sparkPlug = makeMesh('engine_spark_cap', sparkGeo, matCaliper);
    sparkPlug.position.set(0, 0.29 * S, -0.02 * S);
    engGroup.add(sparkPlug);
    sparkGeo.dispose();

    const airboxGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.01 * S], [0.074 * S, 0.11 * S], [0.062 * S, 0.17 * S], [0, 0.17 * S]], 14);
    airboxGeo.rotateX(Math.PI * 0.5);
    const airbox = makeMesh('engine_airbox_intake', airboxGeo, matCarbon);
    airbox.position.set(0.02 * S, 0.19 * S, 0.10 * S);
    engGroup.add(airbox);
    airboxGeo.dispose();

    // Swept expansion-chamber exhaust pipe & muffler canister
    const exhPipeGeo = makeTaperedTube([
        [L.engineX, railY + 0.22 * S, L.engineZ - 0.09 * S],
        [L.engineX - 0.07 * S, railY + 0.26 * S, L.engineZ - 0.20 * S],
        [L.engineX + 0.04 * S, railY + 0.24 * S, -L.halfL + 0.18 * S],
        [L.engineX + 0.12 * S, railY + 0.22 * S, -L.halfL + 0.06 * S]
    ], [0.022 * S, 0.048 * S, 0.042 * S, 0.026 * S], 20, 10);
    chassisPivot.add(markNamedPart(makeMesh('exhaust_expansion_pipe', exhPipeGeo, matBrass)));
    exhPipeGeo.dispose();

    const muffGeo = makeLatheProfile([[0, 0], [0.046 * S, 0.01 * S], [0.048 * S, 0.22 * S], [0.024 * S, 0.24 * S], [0, 0.24 * S]], 12);
    muffGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_canister', muffGeo, matCarbon));
    const muffPos = [L.engineX + 0.12 * S, railY + 0.22 * S, -L.halfL + 0.06 * S];
    muffler.position.set(muffPos[0], muffPos[1], muffPos[2]);
    chassisPivot.add(muffler);
    muffGeo.dispose();

    // Left-side (+X) aluminum racing radiator & coolant hoses
    const radFrame = markNamedPart(makeMesh('radiator_frame', makeRecessedPanel(0.075 * S, 0.30 * S, 0.22 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '+x' }), matAlloy));
    radFrame.position.set(L.radX, railY + 0.20 * S, L.radZ);
    radFrame.rotation.z = -0.18;
    const radCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const radCap = makeMesh('radiator_filler_cap', radCapGeo, matBrass);
    radCap.position.set(L.radX + 0.02 * S, railY + 0.35 * S, L.radZ);
    chassisPivot.add(radFrame, radCap);
    radCapGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [L.radX - 0.02 * S, railY + 0.14 * S, L.radZ - 0.08 * S],
        [0, railY + 0.11 * S, L.rearAxleZ + 0.16 * S],
        [L.engineX + 0.08 * S, railY + 0.18 * S, L.engineZ]
    ], 0.014 * S, 16, 8);
    chassisPivot.add(makeMesh('radiator_coolant_hose', hoseGeo, matCarbon));
    hoseGeo.dispose();

    // 7. Rear Diffuser, FIA Rain Light, Live Axle, Brake & Sprocket
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.10 * S, 0.16 * S, 0.014 * S, 2, sm)), matCarbon);
    diffuser.position.set(0, L.floorY + 0.055 * S, -L.halfL + 0.04 * S);
    const rainBezel = makeMesh('rear_rainlight_bezel', makeRecessedPanel(0.11 * S, 0.075 * S, 0.045 * S, 0.014 * S, 0.02 * S, 0.005 * S), matCarbon);
    rainBezel.rotation.y = Math.PI;
    rainBezel.position.set(0, railY + 0.11 * S, -L.halfL - 0.025 * S);
    const rainLens = makeMesh('rear_rainlight_lens', makeRoundedBox(0.076 * S, 0.046 * S, 0.016 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    rainLens.position.set(0, railY + 0.11 * S, -L.halfL - 0.048 * S);
    chassisPivot.add(diffuser, rainBezel, rainLens);

    // Solid rear live axle + bearings + center brake rotor & drive sprocket
    makeStrutBetween('rear_live_axle', [-L.rearTrackHalfW, L.rWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rWheel, L.rearAxleZ], 0.024 * S, matAlloy, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const hanger = makeMesh(`axle_bearing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.12 * S, 0.08 * S, 0.012 * S, 2, sm), matFrame);
        hanger.position.set(sgn * L.frameHalfW, L.rWheel - 0.02 * S, L.rearAxleZ);
        chassisPivot.add(hanger);
    }
    const rearRotorGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.016 * S], [0, 0.016 * S]], 16);
    rearRotorGeo.rotateZ(Math.PI * 0.5);
    const rearRotor = makeMesh('rear_axle_brake_rotor', rearRotorGeo, matRotor);
    rearRotor.position.set(0.11 * S, L.rWheel, L.rearAxleZ);
    const rearCaliper = makeMesh('rear_axle_brake_caliper', makeRoundedBox(0.052 * S, 0.075 * S, 0.09 * S, 0.012 * S, 2, sm), matCaliper);
    rearCaliper.position.set(0.11 * S, L.rWheel + 0.068 * S, L.rearAxleZ - 0.02 * S);
    const sprocketGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.014 * S], [0, 0.014 * S]], 18);
    sprocketGeo.rotateZ(Math.PI * 0.5);
    const rearSprocket = makeMesh('rear_drive_sprocket', sprocketGeo, matBrass);
    rearSprocket.position.set(-0.22 * S, L.rWheel, L.rearAxleZ);
    const chainGuard = makeMesh('drive_chain_guard', makeRoundedBox(0.045 * S, 0.12 * S, 0.34 * S, 0.014 * S, 2, sm), matCarbon);
    chainGuard.position.set(-0.22 * S, L.rWheel + 0.02 * S, (L.rearAxleZ + L.engineZ) * 0.5);
    chassisPivot.add(rearRotor, rearCaliper, rearSprocket, chainGuard);
    rearRotorGeo.dispose();
    sprocketGeo.dispose();

    // 8. Optional Rear Aero Wing (hasRearWing structure knob)
    if (hasRearWing) {
        const wingBladeGeo = bakeConvexEdgeHighlight(makeLoftSurface([
            [-0.60 * S, L.wingY, L.wingZ],
            [0.60 * S, L.wingY, L.wingZ]
        ], [
            { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S },
            { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S }
        ], { tubularSeg: 10, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }));
        const wingBlade = markNamedPart(makeMesh('rear_aero_wing_blade', wingBladeGeo, matCarbon));
        chassisPivot.add(wingBlade);
        wingBladeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`wing_pylon_${tag}`, [sgn * 0.26 * S, railY + 0.06 * S, L.rearAxleZ - 0.10 * S], [sgn * 0.26 * S, L.wingY - 0.01 * S, L.wingZ + 0.03 * S], 0.016 * S, matFrame, { parent: chassisPivot });
            const endplate = makeMesh(`wing_endplate_${tag}`, makeRoundedBox(0.022 * S, 0.18 * S, 0.29 * S, 0.008 * S, 2, sm), matBody);
            endplate.position.set(sgn * 0.605 * S, L.wingY + 0.01 * S, L.wingZ);
            chassisPivot.add(endplate);
        }
    }

    // 9. Optional Tubular Safety Roll Bar (hasRollBar structure knob)
    if (hasRollBar) {
        const hoopGeo = makeTaperedTube([
            [-L.frameHalfW, railY + 0.04 * S, L.seatZ - 0.16 * S],
            [-0.30 * S, 0.92 * S, L.seatZ - 0.22 * S],
            [0, 1.00 * S, L.seatZ - 0.24 * S],
            [0.30 * S, 0.92 * S, L.seatZ - 0.22 * S],
            [L.frameHalfW, railY + 0.04 * S, L.seatZ - 0.16 * S]
        ], 0.022 * S, 20, 8);
        chassisPivot.add(markNamedPart(makeMesh('safety_roll_hoop', hoopGeo, matFrame)));
        hoopGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`roll_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, 0.90 * S, L.seatZ - 0.22 * S], [sgn * L.frameHalfW * 0.92, railY + 0.06 * S, L.rearAxleZ - 0.08 * S], 0.016 * S, matFrame, { parent: chassisPivot });
        }
        const beacon = makeMesh('rollbar_fia_beacon', makeRoundedBox(0.10 * S, 0.042 * S, 0.06 * S, 0.012 * S, 2, sm), matLight, false);
        beacon.position.set(0, 1.032 * S, L.seatZ - 0.24 * S);
        chassisPivot.add(beacon);
    }

    // 10. Articulated Front Steering Linkages & 4 Slick Racing Wheels
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Front kingpin & suspension struts bridging frame to steer hub
        makeStrutBetween(`front_arm_lower_${side}`, [sgn * (L.frameHalfW * 0.84), railY, L.frontAxleZ - 0.05 * S], [sgn * (L.frontTrackHalfW - 0.07 * S), L.rWheel - 0.03 * S, L.frontAxleZ], 0.014 * S, matAlloy, { parent: chassisPivot });
        makeStrutBetween(`front_tie_rod_${side}`, [sgn * 0.08 * S, railY + 0.05 * S, L.steerColBaseZ - 0.06 * S], [sgn * (L.frontTrackHalfW - 0.09 * S), L.rWheel + 0.02 * S, L.frontAxleZ - 0.04 * S], 0.011 * S, matBrass, { parent: chassisPivot });

        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rWheel, L.frontAxleZ], {
            role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-30, 30] }
        }));
        const kingpin = makeMesh(`kingpin_hub_f${side}`, makeRoundedBox(0.055 * S, 0.11 * S, 0.065 * S, 0.012 * S, 2, sm), matAlloy);
        kingpin.position.set(-sgn * 0.075 * S, 0, 0);
        steerPivot.add(kingpin);

        const wfPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${side}`, wfPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireWFront, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

        const wrPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wrPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireWRear, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    // Sockets & Collider
    addSocket('driver_seat', chassisPivot, [0, L.seatBaseY + 0.08 * S, L.seatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [muffPos[0], muffPos[1], muffPos[2] - 0.25 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_kart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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