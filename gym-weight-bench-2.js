// Asset: gym_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated incline backrest & pop-pin lever with optional Olympic barbell rack & plates.

export const meta = {
    id: 'gym_weight_bench',
    name: 'Pro Adjustable Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_bench', 'adjustable_backrest', 'barbell_rack', 'seat_point'],
    sceneTags: ['weight_bench', 'gym', 'fitness', 'workout', 'barbell', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_iron', options: ['crimson_iron', 'cobalt_steel', 'volt_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.18, max: 1.48, step: 0.06 },
        hasBarbellRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Pro Bench',
            values: { colorway: 'crimson_iron', accentColor: '', benchLength: 1.32, hasBarbellRack: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Flat Bench',
            values: { colorway: 'cobalt_steel', accentColor: '', benchLength: 1.18, hasBarbellRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Heavy Incline Station',
            values: { colorway: 'volt_carbon', accentColor: '', benchLength: 1.48, hasBarbellRack: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Gym Session',
            values: { colorway: 'crimson_iron', accentColor: '#FF453A', benchLength: 1.36, hasBarbellRack: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Free-Weight Incline',
            values: { colorway: 'cobalt_steel', accentColor: '#00E5FF', benchLength: 1.30, hasBarbellRack: false, openAmount: 0.70, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gym_dumbbell_rack', 'gym_squat_power_rack', 'gym_treadmill_pro', 'gym_kettlebell_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_iron', 'cobalt_steel', 'volt_carbon'], 'crimson_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.18, 1.48, 1.32);
    const hasBarbellRack = options.hasBarbellRack !== undefined ? Boolean(options.hasBarbellRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBarbellRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_iron: { frame: '#2E333C', pad: '#23262D', rubber: '#1C1F24', chrome: '#C4CDD6', accent: '#C93B4B', glow: '#FF453A' },
        cobalt_steel: { frame: '#3B4452', pad: '#252B36', rubber: '#1E2229', chrome: '#CFD8E2', accent: '#2F6FD6', glow: '#00E5FF' },
        volt_carbon: { frame: '#262A30', pad: '#1F2329', rubber: '#181B20', chrome: '#BCC6D0', accent: '#D4A24C', glow: '#C6FF00' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_iron;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchLen = benchLength * S;
    const L = strictLayout({
        S,
        benchLen,
        seatTopY: 0.45 * S,
        seatW: 0.31 * S,
        seatL: 0.34 * S,
        seatThick: 0.068 * S,
        backW: 0.295 * S,
        backL: Math.max(0.66 * S, benchLen * 0.54),
        backThick: 0.066 * S,
        spineW: 0.072 * S,
        spineH: 0.072 * S,
        spineY: 0.315 * S,
        footBarW: 0.56 * S,
        footBarH: 0.056 * S,
        footBarD: 0.062 * S,
        frontFootZ: benchLen * 0.37,
        rearFootZ: -benchLen * 0.40,
        hingeY: 0.372 * S,
        hingeZ: 0.06 * S,
        seatCenterZ: 0.255 * S,
        maxInclineDeg: 65,
        rackHalfX: 0.47 * S,
        rackZ: -benchLen * 0.39,
        rackH: 1.18 * S,
        rackPostW: 0.068 * S,
        barY: 1.06 * S,
        barZ: -benchLen * 0.39 + 0.068 * S,
        barHalfLen: 0.88 * S,
        rBar: 0.015 * S,
        rSleeve: 0.025 * S,
        rPlateBig: 0.21 * S,
        rPlateMed: 0.16 * S,
        rRoller: 0.044 * S,
        rCaster: 0.032 * S,
        rPeg: 0.018 * S,
        hasBarbellRack
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matPad = makeMat('mat_bench_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_bench_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_bench_badge', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF2F6';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-9000', w * 0.5, h * 0.46, w - 36);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MAX LOAD 450 KG', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12, transparent: false });

    const matDecalPlate = makeCanvasDecal('mat_plate_label', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('20 KG', cx, cy - 36, w * 0.65);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('45 LB', cx, cy + 72, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(aHex);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bench_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_bench_glow, gHex, 1.45);
        }
    });

    // ---- 1. Heavy-Duty Steel Base Frame & Stabilizer Feet ----
    const baseGroup = makeGroup('bench_base_group');
    animGroup.add(baseGroup);

    const footY = L.footBarH * 0.5 + 0.006 * S;
    const frontFoot = markNamedPart(makeMesh('bench_front_foot', bakeConvexEdgeHighlight(makeRoundedBox(L.footBarW, L.footBarH, L.footBarD, 0.012 * S, 2, smooth)), matFrame));
    frontFoot.position.set(0, footY, L.frontFootZ);
    const rearFoot = markNamedPart(makeMesh('bench_rear_foot', bakeConvexEdgeHighlight(makeRoundedBox(L.footBarW * 1.08, L.footBarH, L.footBarD, 0.012 * S, 2, smooth)), matFrame));
    rearFoot.position.set(0, footY, L.rearFootZ);
    baseGroup.add(frontFoot, rearFoot);

    const footCapGeo = makeRoundedBox(0.088 * S, L.footBarH + 0.012 * S, L.footBarD + 0.022 * S, 0.014 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const capF = makeMesh(`bench_foot_cap_f_${tag}`, footCapGeo, matRubber);
        capF.position.set(sx * (L.footBarW * 0.5 - 0.01 * S), (L.footBarH + 0.012 * S) * 0.5, L.frontFootZ);
        const capR = makeMesh(`bench_foot_cap_r_${tag}`, footCapGeo, matRubber);
        capR.position.set(sx * (L.footBarW * 0.54 - 0.01 * S), (L.footBarH + 0.012 * S) * 0.5, L.rearFootZ);
        baseGroup.add(capF, capR);
    }
    footCapGeo.dispose();

    // Rear transport caster wheels for back_34 detail
    const casterGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.footBarW * 0.34);
        const bracket = makeMesh(`bench_caster_bracket_${tag}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.5), matFrame);
        bracket.position.set(cx, L.rCaster + 0.016 * S, L.rearFootZ - L.footBarD * 0.5 - 0.016 * S);
        const wheel = makeMesh(`bench_caster_wheel_${tag}`, casterGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(cx, L.rCaster + 0.008 * S, L.rearFootZ - L.footBarD * 0.5 - 0.036 * S);
        const hub = makeMesh(`bench_caster_hub_${tag}`, makeRoundedBox(0.034 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matAccent);
        hub.position.set(cx, L.rCaster + 0.008 * S, L.rearFootZ - L.footBarD * 0.5 - 0.036 * S);
        baseGroup.add(bracket, wheel, hub);
    }
    casterGeo.dispose();

    // Front & rear vertical columns + main horizontal spine beam
    const postH = L.spineY - footY + 0.025 * S;
    const frontPost = markNamedPart(makeMesh('bench_post_front', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, postH, L.spineW, 0.012 * S, 2, smooth)), matFrame));
    frontPost.position.set(0, footY + postH * 0.5 - 0.01 * S, L.frontFootZ);
    const rearPost = markNamedPart(makeMesh('bench_post_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, postH, L.spineW, 0.012 * S, 2, smooth)), matFrame));
    rearPost.position.set(0, footY + postH * 0.5 - 0.01 * S, L.rearFootZ);
    const spineLen = (L.frontFootZ - L.rearFootZ) + L.spineW + 0.04 * S;
    const spineCenterZ = (L.frontFootZ + L.rearFootZ) * 0.5;
    const spineBeam = markNamedPart(makeMesh('bench_spine_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, spineLen, 0.012 * S, 2, smooth)), matFrame));
    spineBeam.position.set(0, L.spineY, spineCenterZ);
    baseGroup.add(frontPost, rearPost, spineBeam);

    // Gusset braces & bolts
    makeStrutBetween('bench_gusset_front', [0, footY + 0.02 * S, L.frontFootZ - 0.02 * S], [0, L.spineY - 0.015 * S, L.frontFootZ - 0.17 * S], 0.022 * S, matFrame, { parent: baseGroup, embed: 0.018 * S });
    makeStrutBetween('bench_gusset_rear', [0, footY + 0.02 * S, L.rearFootZ + 0.02 * S], [0, L.spineY - 0.015 * S, L.rearFootZ + 0.17 * S], 0.022 * S, matFrame, { parent: baseGroup, embed: 0.018 * S });

    // Front recessed model badge + LED status bar
    const badgePanel = makeMesh('bench_front_badge_panel', makeRecessedPanel(0.11 * S, 0.062 * S, 0.024 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matFrame);
    badgePanel.position.set(0, L.spineY - 0.12 * S, L.frontFootZ + L.spineW * 0.5 + 0.006 * S);
    baseGroup.add(badgePanel);
    mountSurfaceDecal('bench_badge_decal', badgePanel, matDecalBadge, [0.086 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.006 * S });

    const frontLed = makeMesh('bench_status_led', makeRoundedBox(0.084 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    frontLed.position.set(0, L.spineY - 0.072 * S, L.frontFootZ + L.spineW * 0.5 + 0.005 * S);
    baseGroup.add(frontLed);

    // Sawtooth incline adjustment ladder rails on top of rear spine
    const ladderPts = [
        [-0.24 * S, 0], [0.24 * S, 0], [0.24 * S, 0.036 * S],
        [0.18 * S, 0.044 * S], [0.15 * S, 0.022 * S],
        [0.09 * S, 0.044 * S], [0.06 * S, 0.022 * S],
        [0.00 * S, 0.044 * S], [-0.03 * S, 0.022 * S],
        [-0.09 * S, 0.044 * S], [-0.12 * S, 0.022 * S],
        [-0.18 * S, 0.044 * S], [-0.24 * S, 0.026 * S]
    ];
    const ladderGeo = makeBeveledExtrude(ladderPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`bench_ladder_rail_${sx > 0 ? 'l' : 'r'}`, ladderGeo, matAccent);
        rail.position.set(sx * (L.spineW * 0.5 + 0.007 * S), L.spineY + L.spineH * 0.5 - 0.012 * S, -0.24 * S);
        baseGroup.add(rail);
    }
    ladderGeo.dispose();

    // ---- 2. Ergonomic Contoured Seat Pad & Front Leg-Hold Rollers ----
    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.seatW * 0.86, 0.022 * S, L.seatL * 0.86, 0.008 * S, 1, 2.5), matFrame);
    seatPan.position.set(0, L.seatTopY - L.seatThick - 0.008 * S, L.seatCenterZ);
    const seatPad = markNamedPart(makeMesh('bench_seat_pad', makeRoundedBox(L.seatW, L.seatThick, L.seatL, 0.026 * S, 3, 2.2), matPad));
    seatPad.position.set(0, L.seatTopY - L.seatThick * 0.5, L.seatCenterZ);
    baseGroup.add(seatPan, seatPad);

    for (const sx of [-1, 1]) {
        const trim = makeMesh(`bench_seat_bolster_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.022 * S, L.seatL * 0.78, 0.008 * S, 1, 2.4), matAccent);
        trim.position.set(sx * (L.seatW * 0.5 - 0.008 * S), L.seatTopY - L.seatThick * 0.58, L.seatCenterZ);
        baseGroup.add(trim);
    }

    // Front leg-hold T-bar & ribbed foam rollers
    const rollerZ = L.frontFootZ + 0.14 * S;
    const rollerY = L.spineY + 0.04 * S;
    makeStrutBetween('bench_leg_hold_arm', [0, L.spineY, L.frontFootZ], [0, rollerY, rollerZ], 0.024 * S, matFrame, { parent: baseGroup, embed: 0.02 * S });
    const rollerShaft = makeMesh('bench_leg_hold_shaft', makeRoundedBox(0.42 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matChrome);
    rollerShaft.position.set(0, rollerY, rollerZ);
    baseGroup.add(rollerShaft);

    const rollerGeo = makeLatheProfile([
        [0, 0], [L.rRoller * 0.85, 0.006 * S], [L.rRoller, 0.02 * S],
        [L.rRoller * 0.96, 0.06 * S], [L.rRoller, 0.10 * S],
        [L.rRoller * 0.96, 0.14 * S], [L.rRoller, 0.165 * S],
        [L.rRoller * 0.85, 0.175 * S], [0, 0.18 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const roller = markNamedPart(makeMesh(`bench_leg_roller_${tag}`, rollerGeo, matRubber));
        roller.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        roller.position.set(sx * 0.032 * S, rollerY, rollerZ);
        const cap = makeMesh(`bench_roller_cap_${tag}`, makeRoundedBox(0.014 * S, L.rRoller * 1.2, L.rRoller * 1.2, 0.006 * S, 1, 2.4), matAccent);
        cap.position.set(sx * 0.214 * S, rollerY, rollerZ);
        baseGroup.add(roller, cap);
    }
    rollerGeo.dispose();

    // ---- 3. Articulated Incline Backrest (hinge_mechanism: backrest_pivot + lever_pivot) ----
    const inclineRad = openAmount * (L.maxInclineDeg * Math.PI / 180);
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'backrest_incline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, L.maxInclineDeg] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_offset', { rot: [inclineRad, 0, 0] });

    // Hinge bracket & chrome axle pin at pivot origin
    const hingeClevis = makeMesh('bench_hinge_clevis', makeRoundedBox(L.spineW + 0.056 * S, 0.058 * S, 0.068 * S, 0.010 * S, 2, 2.5), matFrame);
    hingeClevis.position.set(0, L.hingeY - 0.018 * S, L.hingeZ);
    baseGroup.add(hingeClevis);

    const hingePin = makeMesh('backrest_hinge_pin', makeRoundedBox(L.spineW + 0.088 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5), matChrome);
    backrestOff.add(hingePin);

    // Under-backrest twin steel rails & protective rear shell (detailed back_34 view)
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`backrest_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.032 * S, L.backL * 0.86, 0.006 * S, 1, 2.5), matFrame);
        rail.position.set(sx * 0.082 * S, 0.006 * S, -L.backL * 0.44);
        backrestOff.add(rail);
    }

    const backShell = markNamedPart(makeMesh('backrest_shell_back', makeRecessedPanel(L.backW * 0.88, 0.026 * S, L.backL * 0.84, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '-y' }), matFrame));
    backShell.position.set(0, 0.018 * S, -L.backL * 0.48);
    backrestOff.add(backShell);

    // Plump backrest main pad + upper head/shoulder bolster + contrast side piping
    const backPad = markNamedPart(makeMesh('backrest_pad_main', makeRoundedBox(L.backW, L.backThick, L.backL * 0.78, 0.026 * S, 3, 2.2), matPad));
    backPad.position.set(0, 0.024 * S + L.backThick * 0.5, -L.backL * 0.40);
    const headPad = markNamedPart(makeMesh('backrest_pad_head', makeRoundedBox(L.backW * 0.84, L.backThick * 1.04, L.backL * 0.24, 0.026 * S, 3, 2.2), matPad));
    headPad.position.set(0, 0.026 * S + L.backThick * 0.5, -L.backL * 0.86);
    backrestOff.add(backPad, headPad);

    for (const sx of [-1, 1]) {
        const bolster = makeMesh(`backrest_bolster_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.022 * S, L.backL * 0.70, 0.008 * S, 1, 2.4), matAccent);
        bolster.position.set(sx * (L.backW * 0.5 - 0.008 * S), 0.024 * S + L.backThick * 0.42, -L.backL * 0.40);
        backrestOff.add(bolster);
    }

    // Telescoping support prop bar anchored underneath backrest
    const propLen = 0.24 * S + openAmount * 0.12 * S;
    const propStrut = makeMesh('backrest_support_prop', makeRoundedBox(0.030 * S, propLen, 0.028 * S, 0.007 * S, 1, 2.5), matChrome);
    propStrut.position.set(0, -propLen * 0.42, -L.backL * 0.42);
    propStrut.rotation.x = -0.35 - openAmount * 0.45;
    backrestOff.add(propStrut);

    // Asymmetric left-side incline adjustment pop-pin lever (lever_pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.spineW * 0.5 + 0.024 * S, L.spineY + 0.01 * S, L.hingeZ - 0.08 * S], {
        role: 'incline_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-35, 0] }, defaultOpenRatio: openAmount * 0.5
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, -openAmount * 0.30] });
    const leverStem = makeMesh('incline_lever_stem', makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
    leverStem.position.set(0.028 * S, 0, 0);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.024 * S, 0.016 * S],
        [0.024 * S, 0.036 * S], [0.018 * S, 0.044 * S], [0, 0.046 * S]
    ], 12);
    const leverKnob = markNamedPart(makeMesh('incline_lever_knob', knobGeo, matAccent));
    leverKnob.rotation.z = -Math.PI * 0.5;
    leverKnob.position.set(0.056 * S, 0, 0);
    leverOff.add(leverStem, leverKnob);
    knobGeo.dispose();

    // ---- 4. Optional Olympic Barbell Rack, Spotter Arms & Loaded Barbell ----
    let rackGroup = null;
    if (hasBarbellRack) {
        rackGroup = makeGroup('barbell_rack_group');
        animGroup.add(rackGroup);

        const rackCrossLow = markNamedPart(makeMesh('rack_crossbar_low', bakeConvexEdgeHighlight(makeRoundedBox(L.rackHalfX * 2 + L.rackPostW, 0.056 * S, 0.056 * S, 0.010 * S, 2, smooth)), matFrame));
        rackCrossLow.position.set(0, 0.14 * S, L.rackZ);
        rackGroup.add(rackCrossLow);

        const jcupPts = [
            [-0.035 * S, 0.08 * S], [0.005 * S, 0.08 * S], [0.005 * S, -0.02 * S],
            [0.078 * S, -0.02 * S], [0.095 * S, 0.035 * S], [0.118 * S, 0.035 * S],
            [0.118 * S, -0.055 * S], [-0.035 * S, -0.055 * S]
        ];
        const jcupGeo = makeBeveledExtrude(jcupPts, 0.048 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });

        const storedPlateGeo = makeLatheProfile([
            [0, -0.016 * S], [0.11 * S, -0.016 * S], [0.115 * S, -0.010 * S],
            [0.115 * S, 0.010 * S], [0.11 * S, 0.016 * S], [0, 0.016 * S]
        ], 14);

        const skidFootCapGeo = makeRoundedBox(0.096 * S, 0.062 * S, 0.084 * S, 0.014 * S, 2, 2.3);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const rx = sx * L.rackHalfX;

            // Grounded skid foot + front/rear rubber caps
            const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.56 * S, 0.010 * S, 2, smooth)), matFrame));
            skid.position.set(rx, 0.032 * S, L.rackZ + 0.06 * S);
            const skidCapF = makeMesh(`rack_skid_cap_f_${tag}`, skidFootCapGeo, matRubber);
            skidCapF.position.set(rx, 0.031 * S, L.rackZ + 0.34 * S);
            const skidCapR = makeMesh(`rack_skid_cap_r_${tag}`, skidFootCapGeo, matRubber);
            skidCapR.position.set(rx, 0.031 * S, L.rackZ - 0.22 * S);

            // Tall upright column + top rubber cap
            const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rackPostW, L.rackH, L.rackPostW, 0.012 * S, 2, smooth)), matFrame));
            upright.position.set(rx, L.rackH * 0.5 + 0.02 * S, L.rackZ);
            const topCap = makeMesh(`rack_top_cap_${tag}`, makeRoundedBox(L.rackPostW + 0.012 * S, 0.024 * S, L.rackPostW + 0.012 * S, 0.008 * S, 1, 2.5), matRubber);
            topCap.position.set(rx, L.rackH + 0.026 * S, L.rackZ);

            // Diagonal side brace from skid to upright
            makeStrutBetween(`rack_brace_${tag}`, [rx, 0.04 * S, L.rackZ + 0.26 * S], [rx, 0.42 * S, L.rackZ + 0.01 * S], 0.020 * S, matFrame, { parent: rackGroup, embed: 0.02 * S });

            // J-cup barbell cradle + lower spotter catch arm
            const jcup = markNamedPart(makeMesh(`rack_jcup_${tag}`, jcupGeo, matAccent));
            jcup.position.set(rx, L.barY + 0.006 * S, L.rackZ + 0.008 * S);

            const spotter = makeMesh(`rack_spotter_${tag}`, makeRoundedBox(0.044 * S, 0.038 * S, 0.24 * S, 0.008 * S, 1, 2.5), matFrame);
            spotter.position.set(rx, 0.68 * S, L.rackZ + 0.14 * S);
            const spotterPad = makeMesh(`rack_spotter_pad_${tag}`, makeRoundedBox(0.046 * S, 0.012 * S, 0.22 * S, 0.004 * S, 1, 2.5), matRubber);
            spotterPad.position.set(rx, 0.703 * S, L.rackZ + 0.14 * S);

            // Localized upright LED accent strip
            const rackLed = makeMesh(`rack_led_${tag}`, makeRoundedBox(0.014 * S, 0.22 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
            rackLed.position.set(rx, L.rackH - 0.16 * S, L.rackZ + L.rackPostW * 0.5 + 0.004 * S);

            // Rear weight storage peg + stored 5kg bumper plate (back_34 detail)
            const peg = makeMesh(`rack_storage_peg_${tag}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5), matChrome);
            peg.position.set(rx, 0.36 * S, L.rackZ - L.rackPostW * 0.5 - 0.07 * S);
            const storedPlate = makeMesh(`rack_stored_plate_${tag}`, storedPlateGeo, matRubber);
            storedPlate.rotation.x = Math.PI * 0.5;
            storedPlate.position.set(rx, 0.36 * S, L.rackZ - L.rackPostW * 0.5 - 0.06 * S);

            rackGroup.add(skid, skidCapF, skidCapR, upright, topCap, jcup, spotter, spotterPad, rackLed, peg, storedPlate);
        }
        jcupGeo.dispose();
        storedPlateGeo.dispose();
        skidFootCapGeo.dispose();

        // Olympic Chrome Barbell resting cleanly in the J-cups
        const barShaftGeo = makeLatheProfile([
            [0, -L.barHalfLen], [L.rSleeve, -L.barHalfLen], [L.rSleeve, -0.58 * S],
            [L.rSleeve * 1.38, -0.57 * S], [L.rSleeve * 1.38, -0.55 * S],
            [L.rBar, -0.545 * S], [L.rBar, 0.545 * S],
            [L.rSleeve * 1.38, 0.55 * S], [L.rSleeve * 1.38, 0.57 * S],
            [L.rSleeve, 0.58 * S], [L.rSleeve, L.barHalfLen], [0, L.barHalfLen]
        ], 14);
        const barShaft = markNamedPart(makeMesh('barbell_shaft', barShaftGeo, matChrome));
        barShaft.rotation.z = Math.PI * 0.5;
        barShaft.position.set(0, L.barY, L.barZ);
        rackGroup.add(barShaft);
        barShaftGeo.dispose();

        // Twin knurled dark grip bands on barbell
        const gripGeo = makeLatheProfile([[0, -0.14 * S], [L.rBar * 1.12, -0.14 * S], [L.rBar * 1.12, 0.14 * S], [0, 0.14 * S]], 12);
        for (const sx of [-1, 1]) {
            const grip = makeMesh(`barbell_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
            grip.rotation.z = Math.PI * 0.5;
            grip.position.set(sx * 0.28 * S, L.barY, L.barZ);
            rackGroup.add(grip);
        }
        gripGeo.dispose();

        // Olympic Bumper Weight Plates (20kg inner + 10kg outer + lock collar)
        const plateBigGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rPlateBig * 0.92, -0.026 * S], [L.rPlateBig, -0.018 * S],
            [L.rPlateBig, 0.018 * S], [L.rPlateBig * 0.92, 0.026 * S], [0, 0.026 * S]
        ], 16);
        const plateMedGeo = makeLatheProfile([
            [0, -0.020 * S], [L.rPlateMed * 0.92, -0.020 * S], [L.rPlateMed, -0.014 * S],
            [L.rPlateMed, 0.014 * S], [L.rPlateMed * 0.92, 0.020 * S], [0, 0.020 * S]
        ], 16);
        const collarGeo = makeLatheProfile([
            [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const plateBig = markNamedPart(makeMesh(`barbell_plate_20kg_${tag}`, plateBigGeo, matRubber));
            plateBig.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            plateBig.position.set(sx * 0.615 * S, L.barY, L.barZ);

            const plateMed = markNamedPart(makeMesh(`barbell_plate_10kg_${tag}`, plateMedGeo, matRubber));
            plateMed.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            plateMed.position.set(sx * 0.672 * S, L.barY, L.barZ);

            const collar = makeMesh(`barbell_collar_${tag}`, collarGeo, matAccent);
            collar.rotation.z = Math.PI * 0.5;
            collar.position.set(sx * 0.715 * S, L.barY, L.barZ);

            rackGroup.add(plateBig, plateMed, collar);

            mountSurfaceDecal(`barbell_plate_decal_${tag}`, plateMed, matDecalPlate, [L.rPlateMed * 1.56, L.rPlateMed * 1.56], {
                face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
            });
        }
        plateBigGeo.dispose();
        plateMedGeo.dispose();
        collarGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.seatCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', backrestOff, [0, 0.024 * S + L.backThick, -L.backL * 0.45], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    if (hasBarbellRack) {
        addSocket('slot_1', animGroup, [0, L.barY, L.barZ], [0, 0, 0], {
            accepts: ['weapon_melee', 'tool', 'prop_small', 'pickup']
        });
    } else {
        addSocket('interior_socket', animGroup, [0, L.spineY + L.spineH * 0.5, spineCenterZ], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bench_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_barbell_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}