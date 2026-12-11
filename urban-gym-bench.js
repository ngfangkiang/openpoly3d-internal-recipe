// Asset: urban_gym_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty urban street-gym adjustable weight bench with hinged backrest,
// telescoping support strut, notched ladder rail, leg-lock roller, and sliding dumbbell tray.

export const meta = {
    id: 'urban_gym_bench',
    name: 'Urban Gym Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_workout', 'adjustable_incline', 'openable_drawer', 'surface_placement'],
    sceneTags: ['gym', 'bench', 'fitness', 'urban', 'industrial', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'street_charcoal', options: ['street_charcoal', 'hazard_yellow', 'cobalt_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lengthSpan: { type: 'number', group: 'proportion', default: 1.34, min: 1.18, max: 1.50, step: 0.08 },
        attachmentKit: { type: 'select', group: 'structure', default: 'full_pro', options: ['full_pro', 'roller_only', 'minimal_flat'] },
        inclineAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Iron Pro', values: { colorway: 'street_charcoal', accentColor: '', lengthSpan: 1.34, attachmentKit: 'full_pro', inclineAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flat Utility', values: { colorway: 'cobalt_pro', accentColor: '', lengthSpan: 1.18, attachmentKit: 'minimal_flat', inclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Hazard Incline', values: { colorway: 'hazard_yellow', accentColor: '', lengthSpan: 1.50, attachmentKit: 'full_pro', inclineAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Gym Session', values: { colorway: 'street_charcoal', accentColor: '#FF9E2C', lengthSpan: 1.34, attachmentKit: 'roller_only', inclineAmount: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Athletic Bench', values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', lengthSpan: 1.42, attachmentKit: 'roller_only', inclineAmount: 0.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_dumbbell_rack', 'urban_power_cage', 'urban_gym_locker', 'urban_punching_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['street_charcoal', 'hazard_yellow', 'cobalt_pro'], 'street_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lengthSpan = clamp(options.lengthSpan, 1.18, 1.50, 1.34);
    const attachmentKit = pick(options.attachmentKit, ['full_pro', 'roller_only', 'minimal_flat'], 'full_pro');
    const inclineAmount = clamp(options.inclineAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lengthSpan, attachmentKit, inclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const hasLegRoller = attachmentKit !== 'minimal_flat';
    const hasGearTray = attachmentKit === 'full_pro';
    const benchL = lengthSpan * S;
    const seatH = 0.45 * S;
    const padThick = 0.072 * S;
    const padW = 0.32 * S;
    const seatL = 0.37 * S;
    const backrestL = benchL - seatL - 0.16 * S;
    const hingeZ = 0.10 * S;
    const hingeY = seatH - padThick - 0.018 * S;
    const spineY = 0.23 * S;
    const spineH = 0.074 * S;
    const spineW = 0.088 * S;
    const spineTopY = spineY + spineH * 0.5;
    const zFrontFoot = hingeZ + seatL + 0.05 * S;
    const zRearFoot = hingeZ - backrestL + 0.09 * S;
    const footH = 0.058 * S;
    const footFrontW = 0.48 * S;
    const footRearW = 0.58 * S;
    const inclineRad = inclineAmount * (65 * Math.PI / 180);

    const L = strictLayout({
        S, benchL, seatH, padThick, padW, seatL, backrestL,
        hingeZ, hingeY, spineY, spineH, spineW, spineTopY,
        zFrontFoot, zRearFoot, footH, footFrontW, footRearW,
        seatCenterZ: hingeZ + seatL * 0.5 + 0.02 * S,
        inclineRad,
        rWheel: 0.046 * S,
        rRoller: 0.048 * S,
        rBolt: 0.008 * S,
        trayW: 0.28 * S,
        trayH: 0.068 * S,
        trayD: 0.36 * S,
        trayStroke: 0.24 * S
    });

    const PALETTES = {
        street_charcoal: { pad: '#2C3038', frame: '#3D4450', accent: '#E0483E', rubber: '#22262C', chrome: '#C2CDD8', glow: '#FF9E2C' },
        hazard_yellow: { pad: '#262A30', frame: '#343A44', accent: '#E5A823', rubber: '#1F2329', chrome: '#BCC8D4', glow: '#FF9E2C' },
        cobalt_pro: { pad: '#2B3442', frame: '#455060', accent: '#2F6FD6', rubber: '#22272F', chrome: '#C8D3DE', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.street_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const matPad = makeMat('mat_bench_pad', 'primary_surface', {
        color: pal.pad, roughness: 0.72, metalness: 0.03, microKind: 'leather',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAccent = makeMat('mat_bench_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.14
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const sideDecalMat = makeCanvasDecal('decal_bench_side', (ctx, w, h) => {
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(14 + i * 24, h - 10);
            ctx.lineTo(28 + i * 24, h - 10);
            ctx.lineTo(42 + i * 24, 10);
            ctx.lineTo(28 + i * 24, 10);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN IRON', 132, h * 0.42, 340);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('PRO BENCH · 0° 30° 45° 65°', 132, h * 0.76, 350);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

    const rearDecalMat = makeCanvasDecal('decal_bench_rear', (ctx, w, h) => {
        ctx.fillStyle = '#20242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX LOAD 350 KG', w * 0.5, h * 0.40, w - 40);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SERIES U-09 // HEAVY DUTY', w * 0.5, h * 0.72, w - 40);
    }, { width: 512, height: 160, roughness: 0.40, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.street_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    const capGeo = makeRoundedBox(0.068 * S, L.footH + 0.014 * S, 0.088 * S, 0.014 * S, 2, 2.4);

    // 1. Primary Chassis: Front & Rear Stabilizer Feet + Rubber Anti-Slip Caps
    const footFront = markNamedPart(makeMesh('bench_foot_front', bakeConvexEdgeHighlight(makeRoundedBox(L.footFrontW, L.footH, 0.074 * S, 0.010 * S, 2, 2.55)), matFrame));
    footFront.position.set(0, L.footH * 0.5 + 0.007 * S, L.zFrontFoot);
    const footRear = markNamedPart(makeMesh('bench_foot_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.footRearW, L.footH, 0.078 * S, 0.010 * S, 2, 2.55)), matFrame));
    footRear.position.set(0, L.footH * 0.5 + 0.007 * S, L.zRearFoot);
    animGroup.add(footFront, footRear);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const capF = makeMesh(`bench_cap_front_${tag}`, capGeo, matRubber);
        capF.position.set(sx * (L.footFrontW * 0.5 + 0.012 * S), (L.footH + 0.014 * S) * 0.5, L.zFrontFoot);
        const capR = makeMesh(`bench_cap_rear_${tag}`, capGeo, matRubber);
        capR.position.set(sx * (L.footRearW * 0.5 + 0.012 * S), (L.footH + 0.014 * S) * 0.5, L.zRearFoot);
        animGroup.add(capF, capR);
    }
    capGeo.dispose();

    // Main Central Steel Spine & Upright Stanchions
    const spineLen = L.zFrontFoot - L.zRearFoot + 0.04 * S;
    const spineCenterZ = (L.zFrontFoot + L.zRearFoot) * 0.5;
    const mainSpine = markNamedPart(makeMesh('bench_main_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, spineLen, 0.012 * S, 2, 2.55)), matFrame));
    mainSpine.position.set(0, L.spineY, spineCenterZ);
    animGroup.add(mainSpine);

    const stanchionFront = markNamedPart(makeMesh('bench_stanchion_front', bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, L.spineY - L.footH * 0.5 + 0.04 * S, 0.074 * S, 0.010 * S, 2, 2.55)), matFrame));
    stanchionFront.position.set(0, (L.spineY + L.footH * 0.5) * 0.5, L.zFrontFoot - 0.01 * S);
    const stanchionRear = markNamedPart(makeMesh('bench_stanchion_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.spineY - L.footH * 0.5 + 0.04 * S, 0.078 * S, 0.010 * S, 2, 2.55)), matFrame));
    stanchionRear.position.set(0, (L.spineY + L.footH * 0.5) * 0.5, L.zRearFoot + 0.01 * S);
    animGroup.add(stanchionFront, stanchionRear);

    // Bolted Structural Gusset Plates (Front & Rear)
    const gussetPts = [[0, 0], [0.11 * S, 0], [0.11 * S, 0.028 * S], [0.028 * S, 0.11 * S], [0, 0.11 * S]];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gRear = makeMesh(`bench_gusset_rear_${tag}`, gussetGeo, matAccent);
        gRear.position.set(sx * (L.spineW * 0.5 + 0.004 * S), L.spineY - L.spineH * 0.5 - 0.095 * S, L.zRearFoot + 0.032 * S);
        const gFront = makeMesh(`bench_gusset_front_${tag}`, gussetGeo, matAccent);
        gFront.rotation.y = Math.PI;
        gFront.position.set(sx * (L.spineW * 0.5 + 0.004 * S), L.spineY - L.spineH * 0.5 - 0.095 * S, L.zFrontFoot - 0.032 * S);
        animGroup.add(gRear, gFront);

        // Hex Bolts along gussets
        const boltF = makeMesh(`bench_bolt_front_${tag}`, boltGeo, matChrome);
        boltF.position.set(sx * (L.spineW * 0.5 + 0.010 * S), L.spineY, L.zFrontFoot - 0.06 * S);
        const boltR = makeMesh(`bench_bolt_rear_${tag}`, boltGeo, matChrome);
        boltR.position.set(sx * (L.spineW * 0.5 + 0.010 * S), L.spineY, L.zRearFoot + 0.06 * S);
        animGroup.add(boltF, boltR);

        // Localized Under-Spine Night LED Accent Strip
        const ledStrip = makeMesh(`bench_led_strip_${tag}`, makeRoundedBox(0.008 * S, 0.012 * S, spineLen * 0.42, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sx * (L.spineW * 0.5 + 0.002 * S), L.spineY - L.spineH * 0.34, spineCenterZ);
        animGroup.add(ledStrip);
    }
    gussetGeo.dispose();

    // Side Brand & Angle Gauge Decals on Main Spine
    mountSurfaceDecal('decal_spine_l', mainSpine, sideDecalMat, [spineLen * 0.42, L.spineH * 0.68], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_spine_r', mainSpine, sideDecalMat, [spineLen * 0.42, L.spineH * 0.68], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Rear Spec Plaque on Rear Stanchion (ensures Back 3/4 detail)
    const rearPlaque = markNamedPart(makeMesh('bench_rear_plaque', makeRoundedBox(0.18 * S, 0.062 * S, 0.012 * S, 0.004 * S, 1, 2.5), matChrome));
    rearPlaque.position.set(0, L.spineY - 0.055 * S, L.zRearFoot - 0.036 * S);
    animGroup.add(rearPlaque);
    mountSurfaceDecal('decal_rear_spec', rearPlaque, rearDecalMat, [0.165 * S, 0.050 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Rear Transport Caster Wheels
    const tireGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.008 * S],
        [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]
    ], 14);
    tireGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.017 * S], [L.rWheel * 0.52, -0.017 * S], [L.rWheel * 0.52, 0.017 * S], [0, 0.017 * S]], 10);
    hubGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.footRearW * 0.34);
        const bracket = makeMesh(`bench_wheel_bracket_${tag}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.064 * S, 0.006 * S, 1, 2.5), matFrame);
        bracket.position.set(wx, L.rWheel + 0.012 * S, L.zRearFoot - 0.045 * S);
        const wheel = markNamedPart(makeMesh(`bench_transport_wheel_${tag}`, tireGeo, matRubber));
        wheel.position.set(wx, L.rWheel + 0.006 * S, L.zRearFoot - 0.064 * S);
        const hub = makeMesh(`bench_wheel_hub_${tag}`, hubGeo, matAccent);
        hub.position.set(wx, L.rWheel + 0.006 * S, L.zRearFoot - 0.064 * S);
        animGroup.add(bracket, wheel, hub);
    }
    tireGeo.dispose(); hubGeo.dispose();

    // 2. Notched Inclination Ladder Rail + Pop-Pin Adjustment Lever
    const ladderLen = L.backrestL * 0.58;
    const ladderPts = [[0, 0], [ladderLen, 0], [ladderLen, 0.032 * S]];
    const notchCount = 5;
    for (let i = 0; i < notchCount; i++) {
        const u1 = ladderLen * (1 - (i + 0.25) / notchCount);
        const u2 = ladderLen * (1 - (i + 0.72) / notchCount);
        ladderPts.push([u1, 0.032 * S], [u1 - 0.012 * S, 0.014 * S], [u2, 0.014 * S], [u2 - 0.008 * S, 0.032 * S]);
    }
    ladderPts.push([0, 0.032 * S]);
    const ladderGeo = makeBeveledExtrude(ladderPts, 0.014 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 });
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`bench_ladder_rail_${sx > 0 ? 'l' : 'r'}`, ladderGeo, matChrome));
        rail.position.set(sx * 0.028 * S, L.spineTopY - 0.004 * S, L.zRearFoot + 0.06 * S);
        animGroup.add(rail);
    }
    ladderGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.spineW * 0.5 + 0.012 * S, L.spineTopY + 0.016 * S, L.hingeZ - 0.16 * S], {
        role: 'lock_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-30, 30] }, defaultOpenRatio: inclineAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_handle_offset', { rot: [-inclineAmount * 0.35, 0, 0] });
    const leverStem = makeMesh('bench_lever_stem', makeRoundedBox(0.044 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
    leverStem.position.set(0.020 * S, 0, 0);
    const leverKnobGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.005 * S], [0.022 * S, 0.024 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 12);
    leverKnobGeo.rotateZ(-Math.PI * 0.5);
    const leverKnob = markNamedPart(makeMesh('bench_lever_knob', leverKnobGeo, matAccent));
    leverKnob.position.set(0.036 * S, 0, 0);
    leverOff.add(leverStem, leverKnob);
    leverKnobGeo.dispose();

    // 3. Ergonomic Seat Pad Assembly (Front +Z)
    const seatSupport = makeMesh('bench_seat_support', makeRoundedBox(0.088 * S, L.hingeY - L.spineTopY + 0.02 * S, 0.088 * S, 0.010 * S, 2, 2.5), matFrame);
    seatSupport.position.set(0, (L.hingeY + L.spineTopY) * 0.5, L.seatCenterZ);
    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.padW - 0.026 * S, 0.020 * S, L.seatL - 0.02 * S, 0.006 * S, 1, 2.5), matFrame);
    seatPan.position.set(0, L.seatH - L.padThick - 0.006 * S, L.seatCenterZ);
    const seatPad = markNamedPart(makeMesh('bench_seat_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padThick, L.seatL, 0.022 * S, 3, 2.25)), matPad));
    seatPad.position.set(0, L.seatH - L.padThick * 0.5, L.seatCenterZ);
    animGroup.add(seatSupport, seatPan, seatPad);

    for (const sx of [-1, 1]) {
        const seatTrim = makeMesh(`bench_seat_bolster_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, L.padThick * 0.55, L.seatL * 0.78, 0.005 * S, 1, 2.4), matAccent);
        seatTrim.position.set(sx * (L.padW * 0.5 - 0.002 * S), L.seatH - L.padThick * 0.58, L.seatCenterZ);
        animGroup.add(seatTrim);
    }

    // 4. Hinged Adjustable Backrest Assembly (backrest_pivot -> backrest_incline_offset)
    const hingeClevis = makeMesh('bench_hinge_clevis', makeRoundedBox(0.135 * S, L.hingeY - L.spineTopY + 0.032 * S, 0.072 * S, 0.010 * S, 2, 2.5), matFrame);
    hingeClevis.position.set(0, (L.hingeY + L.spineTopY) * 0.5, L.hingeZ);
    const hingePinGeo = makeLatheProfile([[0, -0.082 * S], [0.014 * S, -0.082 * S], [0.014 * S, 0.082 * S], [0, 0.082 * S]], 10);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    const hingePin = markNamedPart(makeMesh('bench_hinge_pin', hingePinGeo, matChrome));
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingeClevis, hingePin);
    hingePinGeo.dispose();

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 65] }, defaultOpenRatio: inclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_incline_offset', { rot: [L.inclineRad, 0, 0] });

    const backZMid = -L.backrestL * 0.5 - 0.018 * S;
    const backPan = makeMesh('bench_backrest_pan', makeRoundedBox(L.padW - 0.028 * S, 0.022 * S, L.backrestL - 0.02 * S, 0.006 * S, 1, 2.5), matFrame);
    backPan.position.set(0, 0.008 * S, backZMid);
    const backPad = markNamedPart(makeMesh('bench_backrest_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padThick, L.backrestL, 0.022 * S, 3, 2.25)), matPad));
    backPad.position.set(0, 0.018 * S + L.padThick * 0.5, backZMid);
    const headBolster = makeMesh('bench_head_bolster', makeRoundedBox(L.padW * 0.86, L.padThick * 0.42, 0.14 * S, 0.014 * S, 2, 2.3), matPad);
    headBolster.position.set(0, 0.018 * S + L.padThick * 0.92, -L.backrestL + 0.075 * S);
    backrestOff.add(backPan, backPad, headBolster);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const backTrim = makeMesh(`bench_back_stripe_${tag}`, makeRoundedBox(0.014 * S, L.padThick * 0.52, L.backrestL * 0.82, 0.005 * S, 1, 2.4), matAccent);
        backTrim.position.set(sx * (L.padW * 0.5 - 0.002 * S), 0.018 * S + L.padThick * 0.44, backZMid);
        const backRib = makeMesh(`bench_back_rib_${tag}`, makeRoundedBox(0.024 * S, 0.028 * S, L.backrestL * 0.84, 0.005 * S, 1, 2.5), matFrame);
        backRib.position.set(sx * 0.068 * S, -0.010 * S, backZMid);
        backrestOff.add(backTrim, backRib);
    }

    // Coupled Telescoping Support Strut between Main Spine & Hinged Backrest
    buildTelescopingPiston(
        'incline_piston',
        animGroup, [0, L.spineTopY + 0.006 * S, L.hingeZ - 0.20 * S],
        backrestOff, [0, -0.016 * S, -L.backrestL * 0.48],
        [0.020 * S, 0.012 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.016 * S, maxStrokeRatio: 2.15 }
    );

    // 5. Optional Front Leg-Lock Foam Roller & Front Transport Handle (attachmentKit !== 'minimal_flat')
    if (hasLegRoller) {
        const zRollerPost = L.zFrontFoot + 0.072 * S;
        makeStrutBetween('bench_roller_arm', [0, L.spineY, L.zFrontFoot - 0.01 * S], [0, L.spineY + 0.03 * S, zRollerPost], 0.024 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        const rollerPost = markNamedPart(makeMesh('bench_roller_post', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.26 * S, 0.044 * S, 0.008 * S, 2, 2.5)), matChrome));
        rollerPost.position.set(0, L.spineY + 0.04 * S, zRollerPost);
        const rollerCollar = makeMesh('bench_roller_collar', makeRoundedBox(0.062 * S, 0.048 * S, 0.062 * S, 0.008 * S, 1, 2.5), matAccent);
        rollerCollar.position.set(0, L.spineY + 0.02 * S, zRollerPost);
        animGroup.add(rollerPost, rollerCollar);

        const rollerGeo = makeLatheProfile([
            [0, -0.085 * S], [L.rRoller * 0.82, -0.085 * S], [L.rRoller, -0.072 * S],
            [L.rRoller, 0.072 * S], [L.rRoller * 0.82, 0.085 * S], [0, 0.085 * S]
        ], 14);
        rollerGeo.rotateZ(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const rPad = markNamedPart(makeMesh(`bench_leg_roller_${tag}`, rollerGeo, matRubber));
            rPad.position.set(sx * 0.115 * S, L.spineY + 0.145 * S, zRollerPost);
            const rCap = makeMesh(`bench_leg_roller_cap_${tag}`, makeRoundedBox(0.014 * S, L.rRoller * 1.15, L.rRoller * 1.15, 0.005 * S, 1, 2.4), matAccent);
            rCap.position.set(sx * 0.204 * S, L.spineY + 0.145 * S, zRollerPost);
            animGroup.add(rPad, rCap);
        }
        makeStrutBetween('bench_roller_axle', [-0.19 * S, L.spineY + 0.145 * S, zRollerPost], [0.19 * S, L.spineY + 0.145 * S, zRollerPost], 0.013 * S, matChrome, { parent: animGroup });
        rollerGeo.dispose();

        // Front Pull Handle Bar
        const handleZ = L.zFrontFoot + 0.065 * S;
        makeStrutBetween('bench_pull_handle', [-0.10 * S, L.footH + 0.015 * S, handleZ], [0.10 * S, L.footH + 0.015 * S, handleZ], 0.012 * S, matChrome, { parent: animGroup });
        makeStrutBetween('bench_pull_leg_l', [0.095 * S, L.footH + 0.015 * S, L.zFrontFoot], [0.095 * S, L.footH + 0.015 * S, handleZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('bench_pull_leg_r', [-0.095 * S, L.footH + 0.015 * S, L.zFrontFoot], [-0.095 * S, L.footH + 0.015 * S, handleZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }

    // 6. Optional Under-Bench Sliding Dumbbell & Chalk Gear Tray (attachmentKit === 'full_pro')
    let traySocketHost = animGroup;
    let traySocketPos = [0, L.spineY - L.spineH * 0.5 - 0.02 * S, spineCenterZ];
    if (hasGearTray) {
        const trayY = L.spineY - L.spineH * 0.5 - L.trayH * 0.5 - 0.008 * S;
        const traySlidePreview = 0.22 * L.trayStroke;
        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, trayY, spineCenterZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, L.trayStroke] }, defaultOpenRatio: 0.22
        }));
        const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [traySlidePreview, 0, 0] });
        const trayBox = markNamedPart(makeMesh('bench_gear_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' }), matFrame));
        const trayHandle = makeMesh('bench_gear_tray_pull', makeRoundedBox(0.018 * S, 0.022 * S, 0.11 * S, 0.005 * S, 1, 2.5), matAccent);
        trayHandle.position.set(L.trayW * 0.5 + 0.010 * S, 0, 0);
        drawerOff.add(trayBox, trayHandle);

        // Two Hex Dumbbells inside the gear tray
        const hexHeadGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.032 * S, 6);
        hexHeadGeo.rotateZ(Math.PI * 0.5);
        for (let i = 0; i < 2; i++) {
            const dbGroup = makeGroup(`bench_dumbbell_${i + 1}`);
            const dz = (i === 0 ? -0.075 : 0.075) * S;
            dbGroup.position.set(0, -L.trayH * 0.14 + 0.024 * S, dz);
            dbGroup.rotation.y = (rand() - 0.5) * 0.12;
            const bar = makeMesh(`bench_db_bar_${i + 1}`, makeRoundedBox(0.11 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4), matChrome);
            const hL = makeMesh(`bench_db_head_l_${i + 1}`, hexHeadGeo, matRubber);
            hL.position.set(0.064 * S, 0, 0);
            const hR = makeMesh(`bench_db_head_r_${i + 1}`, hexHeadGeo, matRubber);
            hR.position.set(-0.064 * S, 0, 0);
            dbGroup.add(bar, hL, hR);
            drawerOff.add(dbGroup);
        }
        hexHeadGeo.dispose();

        traySocketHost = drawerOff;
        traySocketPos = [0, 0.01 * S, 0];
    }

    boltGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, L.seatCenterZ], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, 0.018 * S + L.padThick, backZMid], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', traySocketHost, traySocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([footFront, footRear, mainSpine, seatPad], { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bench_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}