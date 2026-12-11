// Asset: pro_esports_gaming_chair | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated 5-star esports racing chair with swivel, reclining backrest, side lever, and sliding footrest.

export const meta = {
    id: 'pro_esports_gaming_chair',
    name: 'Pro Esports Gaming Chair',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_chair', 'reclining_backrest', 'retractable_footrest'],
    sceneTags: ['gaming_chair', 'esports', 'chair', 'furniture', 'creator_studio', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'cyber_cyan', 'stealth_gold', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 0.82, min: 0.72, max: 0.94, step: 0.04 },
        comfortKit: { type: 'select', group: 'structure', default: 'full_pro', options: ['full_pro', 'pillows_only', 'minimal_racer'] },
        reclineAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Pro Esports Hero', values: { colorway: 'obsidian_crimson', accentColor: '', backHeight: 0.82, comfortKit: 'full_pro', reclineAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact GT Racer', values: { colorway: 'stealth_gold', accentColor: '', backHeight: 0.72, comfortKit: 'minimal_racer', reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Recline Lounge', values: { colorway: 'cyber_cyan', accentColor: '', backHeight: 0.94, comfortKit: 'full_pro', reclineAmount: 0.90, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Stream RGB', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', backHeight: 0.86, comfortKit: 'full_pro', reclineAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Studio Spec', values: { colorway: 'arctic_cobalt', accentColor: '#2F6FD6', backHeight: 0.78, comfortKit: 'pillows_only', reclineAmount: 0.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dual_monitor_streaming_desk', 'boom_arm_studio_mic', 'rgb_streaming_pc_tower', 'acoustic_foam_wall_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'cyber_cyan', 'stealth_gold', 'arctic_cobalt'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.72, 0.94, 0.82);
    const comfortKit = pick(options.comfortKit, ['full_pro', 'pillows_only', 'minimal_racer'], 'full_pro');
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, comfortKit, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { leather: '#242830', suede: '#323844', accent: '#C93B4B', carbon: '#1E222A', frame: '#2E343E', chrome: '#C2CDD8', glow: '#FF3B6B' },
        cyber_cyan: { leather: '#1F2633', suede: '#2C3546', accent: '#00B8D4', carbon: '#181E28', frame: '#2B3240', chrome: '#B8C6D6', glow: '#00E5FF' },
        stealth_gold: { leather: '#262528', suede: '#35333A', accent: '#D4A24C', carbon: '#1D1C20', frame: '#2A292E', chrome: '#D6B87A', glow: '#FF9E2C' },
        arctic_cobalt: { leather: '#DDE4EE', suede: '#C4D0E0', accent: '#2F6FD6', carbon: '#3A4352', frame: '#3C4452', chrome: '#C8D2DC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasPillows = comfortKit !== 'minimal_racer';
    const hasFootrest = comfortKit === 'full_pro';
    const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const L = strictLayout({
        S,
        rCaster: 0.030 * S,
        rBase: 0.32 * S,
        rHub: 0.056 * S,
        rPiston: 0.024 * S,
        rRail: 0.008 * S,
        hubY: 0.118 * S,
        swivelY: 0.355 * S,
        seatTopY: 0.460 * S,
        seatPanY: 0.398 * S,
        seatW: 0.50 * S,
        seatD: 0.49 * S,
        seatThick: 0.072 * S,
        armX: 0.315 * S,
        armTopY: 0.655 * S,
        backH: backHeight * S,
        backW: 0.47 * S,
        backThick: 0.088 * S,
        backHingeY: 0.425 * S,
        backHingeZ: -0.225 * S,
        footrestW: 0.34 * S,
        footrestD: 0.21 * S,
        footrestStroke: 0.28 * S,
        reclineRad: -reclineAmount * 0.64,
        footrestOut: hasFootrest ? reclineAmount * 0.28 * S : 0
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather'
    });
    const matSuede = makeMat('mat_chair_suede', 'cloth_accent', {
        color: pal.suede, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_chair_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.56, metalness: 0.05, microKind: 'leather'
    });
    const matCarbon = makeMat('mat_chair_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.44, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeadCrest = makeCanvasDecal('mat_chair_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.34);
        ctx.lineTo(cx + w * 0.28, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.20, cy + h * 0.28);
        ctx.lineTo(cx, cy + h * 0.38);
        ctx.lineTo(cx - w * 0.20, cy + h * 0.28);
        ctx.lineTo(cx - w * 0.28, cy - h * 0.12);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.chrome;
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO', cx, cy + h * 0.02, w * 0.44);
    }, { size: 512, roughness: 0.42, metalness: 0.18, alphaTest: 0.25 });

    const matRearBadge = makeCanvasDecal('mat_chair_rear_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.chrome;
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-01', w * 0.5, h * 0.40, w * 0.80);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ESPORTS EDITION', w * 0.5, h * 0.74, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_suede) matByName.mat_chair_suede.color.set(p.suede);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(p.accent);
        if (matByName.mat_chair_carbon) matByName.mat_chair_carbon.color.set(p.carbon);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // ---- 1. 5-Star Wheelbase, Casters & Gas-Lift Hydraulic Column ----
    const hubGeo = makeLatheProfile([
        [0, 0.082 * S], [L.rHub * 0.85, 0.082 * S], [L.rHub, 0.105 * S],
        [L.rHub * 0.94, 0.148 * S], [L.rHub * 0.65, 0.162 * S], [0, 0.162 * S]
    ], 14);
    const baseHub = markNamedPart(makeMesh('chair_base_hub', hubGeo, matFrame));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCaster * 0.72, -0.022 * S], [L.rCaster, -0.014 * S],
        [L.rCaster, 0.014 * S], [L.rCaster * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 14);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const capGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rCaster * 0.48, -0.024 * S], [L.rCaster * 0.48, 0.024 * S], [0, 0.024 * S]
    ], 10);
    capGeo.rotateZ(Math.PI * 0.5);
    const hoodGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const treadGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.072 * S, 0.005 * S, 1, 2.5);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
        const sx = Math.sin(ang), sz = Math.cos(ang);
        const tipX = sx * L.rBase, tipZ = sz * L.rBase;
        makeStrutBetween(`chair_star_arm_${i + 1}`, [sx * 0.032 * S, L.hubY + 0.012 * S, sz * 0.032 * S], [tipX, 0.092 * S, tipZ], [0.024 * S, 0.019 * S], matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
        const tread = makeMesh(`chair_arm_tread_${i + 1}`, treadGeo, matAccent);
        tread.position.set(sx * (L.rBase - 0.032 * S), 0.112 * S, sz * (L.rBase - 0.032 * S));
        tread.rotation.y = ang;
        animGroup.add(tread);

        makeStrutBetween(`chair_caster_stem_${i + 1}`, [tipX, 0.045 * S, tipZ], [tipX, 0.104 * S, tipZ], 0.011 * S, matChrome, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
        const hood = makeMesh(`chair_caster_hood_${i + 1}`, hoodGeo, matFrame);
        hood.position.set(tipX, 0.054 * S, tipZ);
        hood.rotation.y = ang;
        const wheel = markNamedPart(makeMesh(`chair_caster_wheel_${i + 1}`, wheelGeo, matRubber));
        wheel.position.set(tipX, L.rCaster, tipZ);
        wheel.rotation.y = ang;
        const hubCap = makeMesh(`chair_caster_cap_${i + 1}`, capGeo, matAccent);
        hubCap.position.set(tipX, L.rCaster, tipZ);
        hubCap.rotation.y = ang;
        animGroup.add(hood, wheel, hubCap);
    }
    wheelGeo.dispose(); capGeo.dispose(); hoodGeo.dispose(); treadGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [0, 0.135 * S], [0.036 * S, 0.135 * S], [0.035 * S, 0.205 * S],
        [0.031 * S, 0.210 * S], [0.030 * S, 0.275 * S], [0, 0.275 * S]
    ], 14);
    const pistonShroud = markNamedPart(makeMesh('chair_piston_shroud', shroudGeo, matFrame));
    const pistonRodGeo = makeLatheProfile([
        [0, 0.255 * S], [L.rPiston, 0.255 * S], [L.rPiston, 0.372 * S], [0, 0.372 * S]
    ], 12);
    const pistonRod = markNamedPart(makeMesh('chair_piston_rod', pistonRodGeo, matChrome));
    animGroup.add(pistonShroud, pistonRod);
    shroudGeo.dispose(); pistonRodGeo.dispose();

    // ---- 2. Swivel Pivot, Under-Seat Frog Mechanism & Side Lever ----
    const chairSwivelPivot = markNamedPart(mountPivotAtLocal('chair_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const frogBox = markNamedPart(makeMesh('chair_tilt_mechanism', makeRoundedBox(0.19 * S, 0.056 * S, 0.23 * S, 0.012 * S, 2, 2.5), matFrame));
    frogBox.position.set(0, 0.016 * S, -0.015 * S);
    const tensionKnobGeo = makeLatheProfile([
        [0, -0.055 * S], [0.024 * S, -0.055 * S], [0.028 * S, -0.032 * S], [0.015 * S, -0.012 * S], [0.015 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const tensionKnob = makeMesh('chair_tension_knob', tensionKnobGeo, matRubber);
    tensionKnob.position.set(0, -0.008 * S, 0.068 * S);
    tensionKnob.rotation.x = 0.22;
    chairSwivelPivot.add(frogBox, tensionKnob);
    tensionKnobGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', chairSwivelPivot, [-0.10 * S, 0.012 * S, 0.015 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [-reclineAmount * 0.22, 0, 0] });
    makeStrutBetween('chair_lever_rod', [0.012 * S, 0, 0], [-0.145 * S, 0.005 * S, 0.01 * S], 0.007 * S, matChrome, { parent: leverOff, embed: 0.012 * S, radialSeg: 8 });
    const leverPaddle = makeMesh('chair_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.014 * S, 0.044 * S, 0.006 * S, 2, 2.4)), matAccent);
    leverPaddle.position.set(-0.165 * S, 0.005 * S, 0.012 * S);
    leverOff.add(leverPaddle);

    // ---- 3. Sculpted Bucket Seat Cushion, Side Bolsters & 4D Armrests ----
    const seatBaseLocalY = L.seatPanY - L.swivelY;
    const seatTopLocalY = L.seatTopY - L.swivelY;

    const seatPan = markNamedPart(makeMesh('chair_seat_pan', makeRoundedBox(L.seatW * 0.92, 0.032 * S, L.seatD * 0.90, 0.012 * S, 2, 2.5), matCarbon));
    seatPan.position.set(0, seatBaseLocalY, 0.01 * S);

    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW * 0.78, L.seatThick, L.seatD, 0.028 * S, 3, smoothness), matLeather));
    seatCushion.position.set(0, seatTopLocalY - L.seatThick * 0.5, 0.015 * S);

    const seatCenterPad = makeMesh('chair_seat_center_suede', makeRoundedBox(L.seatW * 0.56, 0.018 * S, L.seatD * 0.80, 0.008 * S, 2, 2.3), matSuede);
    seatCenterPad.position.set(0, seatTopLocalY - 0.003 * S, 0.01 * S);

    const seatFrontTrim = makeMesh('chair_seat_front_stripe', makeRoundedBox(L.seatW * 0.52, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4), matAccent);
    seatFrontTrim.position.set(0, seatTopLocalY - 0.028 * S, L.seatD * 0.5 + 0.011 * S);
    chairSwivelPivot.add(seatPan, seatCushion, seatCenterPad, seatFrontTrim);

    const bolsterGeo = makeRoundedBox(0.088 * S, 0.096 * S, L.seatD * 0.94, 0.028 * S, 3, 2.25);
    const bolsterTrimGeo = makeRoundedBox(0.018 * S, 0.064 * S, L.seatD * 0.78, 0.006 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = markNamedPart(makeMesh(`chair_seat_bolster_${tag}`, bolsterGeo, matLeather));
        bolster.position.set(sgn * (L.seatW * 0.41), seatTopLocalY - 0.016 * S, 0.012 * S);
        bolster.rotation.z = -sgn * 0.28;
        const bTrim = makeMesh(`chair_seat_bolster_trim_${tag}`, bolsterTrimGeo, matAccent);
        bTrim.position.set(sgn * (L.seatW * 0.455), seatTopLocalY - 0.008 * S, 0.012 * S);
        bTrim.rotation.z = -sgn * 0.28;
        chairSwivelPivot.add(bolster, bTrim);

        // 4D Adjustable Armrests
        const armLocalTopY = L.armTopY - L.swivelY;
        makeStrutBetween(`chair_arm_bracket_h_${tag}`, [sgn * 0.16 * S, seatBaseLocalY - 0.005 * S, -0.02 * S], [sgn * L.armX, seatBaseLocalY - 0.005 * S, -0.02 * S], 0.018 * S, matFrame, { parent: chairSwivelPivot, embed: 0.018 * S, radialSeg: 8 });
        makeStrutBetween(`chair_arm_post_low_${tag}`, [sgn * L.armX, seatBaseLocalY - 0.01 * S, -0.02 * S], [sgn * L.armX, armLocalTopY - 0.09 * S, -0.02 * S], 0.022 * S, matFrame, { parent: chairSwivelPivot, embed: 0.015 * S, radialSeg: 8 });
        makeStrutBetween(`chair_arm_post_up_${tag}`, [sgn * L.armX, armLocalTopY - 0.10 * S, -0.02 * S], [sgn * L.armX, armLocalTopY - 0.012 * S, -0.02 * S], 0.016 * S, matChrome, { parent: chairSwivelPivot, embed: 0.014 * S, radialSeg: 8 });

        const armPad = markNamedPart(makeMesh(`chair_armrest_pad_${tag}`, makeRoundedBox(0.095 * S, 0.032 * S, 0.265 * S, 0.012 * S, 2, 2.3), matRubber));
        armPad.position.set(sgn * L.armX, armLocalTopY, 0.01 * S);
        const armTrigger = makeMesh(`chair_armrest_trigger_${tag}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.5), matChrome);
        armTrigger.position.set(sgn * (L.armX + 0.046 * S), armLocalTopY - 0.022 * S, 0.02 * S);
        chairSwivelPivot.add(armPad, armTrigger);
    }
    bolsterGeo.dispose(); bolsterTrimGeo.dispose();

    // ---- 4. Retractable Under-Seat Footrest (prismatic_slide) ----
    if (hasFootrest) {
        const footLocalY = seatBaseLocalY - 0.022 * S;
        const footPivot = markNamedPart(mountPivotAtLocal('drawer_footrest_pivot', chairSwivelPivot, [0, footLocalY, 0.15 * S], {
            role: 'footrest_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.footrestStroke] }, defaultOpenRatio: reclineAmount
        }));
        const footOff = makeOffsetGroup(footPivot, 'footrest_slide_offset', { rot: [0, 0, 0], pos: [0, 0, L.footrestOut] });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`chair_footrest_rail_${tag}`, [sgn * 0.105 * S, 0, -0.34 * S], [sgn * 0.105 * S, 0, 0.08 * S], L.rRail, matChrome, { parent: footOff, embed: 0.012 * S, radialSeg: 8 });
            const sleeve = makeMesh(`chair_footrest_sleeve_${tag}`, makeRoundedBox(0.028 * S, 0.024 * S, 0.16 * S, 0.006 * S, 1, 2.5), matFrame);
            sleeve.position.set(sgn * 0.105 * S, footLocalY, 0.05 * S);
            chairSwivelPivot.add(sleeve);
        }
        const footPad = markNamedPart(makeMesh('chair_footrest_pad', makeRoundedBox(L.footrestW, 0.048 * S, L.footrestD, 0.018 * S, 2, 2.3), matLeather));
        footPad.position.set(0, 0.012 * S, 0.085 * S);
        const footTrim = makeMesh('chair_footrest_stripe', makeRoundedBox(L.footrestW * 0.72, 0.014 * S, L.footrestD * 0.56, 0.006 * S, 1, 2.4), matAccent);
        footTrim.position.set(0, 0.033 * S, 0.085 * S);
        footOff.add(footPad, footTrim);
    }

    // ---- 5. Reclining Backrest Hinge, Racing Bucket Shell & Rear Detailing ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', chairSwivelPivot, [0, L.backHingeY - L.swivelY, L.backHingeZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [L.reclineRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeCover = makeMesh(`chair_hinge_cover_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.15 * S, 0.14 * S, 0.012 * S, 2, 2.4)), matCarbon);
        hingeCover.position.set(sgn * (L.seatW * 0.455), L.backHingeY - L.swivelY + 0.01 * S, L.backHingeZ + 0.045 * S);
        const hingeBolt = makeMesh(`chair_hinge_bolt_${tag}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.044 * S, 8), matChrome);
        hingeBolt.rotation.z = Math.PI * 0.5;
        hingeBolt.position.set(sgn * (L.seatW * 0.455), L.backHingeY - L.swivelY, L.backHingeZ);
        chairSwivelPivot.add(hingeCover, hingeBolt);
    }

    const backCoreH = L.backH * 0.80;
    const backCore = markNamedPart(makeMesh('chair_backrest_core', makeRoundedBox(L.backW * 0.78, backCoreH, L.backThick, 0.032 * S, 3, smoothness, 1.06), matLeather));
    backCore.position.set(0, backCoreH * 0.5 + 0.01 * S, 0);

    const backSuede = makeMesh('chair_backrest_suede', makeRoundedBox(L.backW * 0.54, backCoreH * 0.82, 0.022 * S, 0.010 * S, 2, 2.3), matSuede);
    backSuede.position.set(0, backCoreH * 0.48 + 0.01 * S, L.backThick * 0.44);

    const headCrownH = L.backH * 0.26;
    const headCrown = markNamedPart(makeMesh('chair_headrest_crown', makeRoundedBox(L.backW * 0.62, headCrownH, L.backThick * 0.96, 0.032 * S, 3, 2.25, 0.86), matLeather));
    headCrown.position.set(0, backCoreH + headCrownH * 0.42, 0.008 * S);

    const headAccentTop = makeMesh('chair_headrest_cap', makeRoundedBox(L.backW * 0.46, 0.026 * S, L.backThick * 0.68, 0.010 * S, 2, 2.4), matAccent);
    headAccentTop.position.set(0, backCoreH + headCrownH * 0.88, 0.008 * S);
    backrestOff.add(backCore, backSuede, headCrown, headAccentTop);

    // Side Torso Bolsters, Shoulder Wings, Harness Grommets & Localized RGB Piping
    const sideBackGeo = makeRoundedBox(0.082 * S, backCoreH * 0.56, 0.095 * S, 0.026 * S, 3, 2.25);
    const wingGeo = makeRoundedBox(0.115 * S, L.backH * 0.30, 0.086 * S, 0.026 * S, 3, 2.25);
    const grommetGeo = makeRecessedPanel(0.084 * S, 0.056 * S, 0.096 * S, 0.014 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' });
    const rgbStripGeo = makeRoundedBox(0.014 * S, L.backH * 0.52, 0.014 * S, 0.005 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBolster = markNamedPart(makeMesh(`chair_back_bolster_${tag}`, sideBackGeo, matLeather));
        sideBolster.position.set(sgn * (L.backW * 0.40), backCoreH * 0.34, 0.022 * S);
        sideBolster.rotation.y = -sgn * 0.32;

        const wing = markNamedPart(makeMesh(`chair_shoulder_wing_${tag}`, wingGeo, matLeather));
        wing.position.set(sgn * (L.backW * 0.43), backCoreH * 0.78, 0.026 * S);
        wing.rotation.set(0, -sgn * 0.36, -sgn * 0.14);

        const wingAccent = makeMesh(`chair_shoulder_stripe_${tag}`, makeRoundedBox(0.022 * S, L.backH * 0.24, 0.022 * S, 0.007 * S, 1, 2.4), matAccent);
        wingAccent.position.set(sgn * (L.backW * 0.475), backCoreH * 0.78, 0.048 * S);
        wingAccent.rotation.set(0, -sgn * 0.36, -sgn * 0.14);

        const grommet = makeMesh(`chair_harness_grommet_${tag}`, grommetGeo, matAccent);
        grommet.position.set(sgn * (L.backW * 0.20), backCoreH * 0.90, 0.006 * S);

        const rgbPipe = makeMesh(`chair_rgb_edge_${tag}`, rgbStripGeo, matGlow, false);
        rgbPipe.position.set(sgn * (L.backW * 0.445), backCoreH * 0.48, -0.022 * S);
        rgbPipe.rotation.z = -sgn * 0.06;

        backrestOff.add(sideBolster, wing, wingAccent, grommet, rgbPipe);
    }
    sideBackGeo.dispose(); wingGeo.dispose(); grommetGeo.dispose(); rgbStripGeo.dispose();

    // Rear Carbon Shell, Recessed Spine Channel, Structural Spine Rib & Rear Emblem (Back 3/4 Polish)
    const rearShell = markNamedPart(makeMesh('chair_rear_carbon_shell', makeRecessedPanel(L.backW * 0.74, backCoreH * 0.86, 0.036 * S, 0.045 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }), matCarbon));
    rearShell.position.set(0, backCoreH * 0.50 + 0.01 * S, -L.backThick * 0.48);

    const rearSpineRib = makeMesh('chair_rear_spine_rib', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, backCoreH * 0.72, 0.024 * S, 0.008 * S, 2, 2.4)), matFrame);
    rearSpineRib.position.set(0, backCoreH * 0.46, -L.backThick * 0.56);

    const rearRgbBar = makeMesh('chair_rear_rgb_bar', makeRoundedBox(0.016 * S, backCoreH * 0.46, 0.012 * S, 0.005 * S, 1, 2.5), matGlow, false);
    rearRgbBar.position.set(0, backCoreH * 0.42, -L.backThick * 0.68);

    const rearPlate = makeMesh('chair_rear_badge_plate', makeRoundedBox(0.16 * S, 0.08 * S, 0.014 * S, 0.005 * S, 1, 2.5), matFrame);
    rearPlate.position.set(0, backCoreH * 0.82, -L.backThick * 0.58);
    backrestOff.add(rearShell, rearSpineRib, rearRgbBar, rearPlate);

    mountSurfaceDecal('chair_headrest_emblem', headCrown, matHeadCrest, [0.11 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestOff });
    mountSurfaceDecal('chair_rear_spec_decal', rearPlate, matRearBadge, [0.145 * S, 0.070 * S], { face: '-z', surfaceOffset: 0.0045, parent: backrestOff });

    // ---- 6. Ergonomic Headrest & Lumbar Pillows (comfortKit) ----
    if (hasPillows) {
        const neckPillow = markNamedPart(makeMesh('chair_neck_pillow', makeRoundedBox(0.25 * S, 0.125 * S, 0.078 * S, 0.036 * S, 3, 2.15), matSuede));
        neckPillow.position.set(0, backCoreH + 0.035 * S, L.backThick * 0.72);
        const neckStripe = makeMesh('chair_neck_pillow_trim', makeRoundedBox(0.036 * S, 0.120 * S, 0.082 * S, 0.010 * S, 2, 2.3), matAccent);
        neckStripe.position.set(0, backCoreH + 0.035 * S, L.backThick * 0.72);

        const lumbarPillow = markNamedPart(makeMesh('chair_lumbar_pillow', makeRoundedBox(0.32 * S, 0.175 * S, 0.088 * S, 0.042 * S, 3, 2.15), matSuede));
        lumbarPillow.position.set(0, 0.165 * S, L.backThick * 0.78);
        const lumbarStripe = makeMesh('chair_lumbar_pillow_trim', makeRoundedBox(0.31 * S, 0.026 * S, 0.092 * S, 0.008 * S, 2, 2.3), matAccent);
        lumbarStripe.position.set(0, 0.165 * S, L.backThick * 0.78);

        backrestOff.add(neckPillow, neckStripe, lumbarPillow, lumbarStripe);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`chair_pillow_strap_${tag}`, [sgn * 0.09 * S, backCoreH + 0.03 * S, L.backThick * 0.48], [sgn * 0.09 * S, backCoreH * 0.90, -0.02 * S], 0.009 * S, matRubber, { parent: backrestOff, embed: 0.010 * S, radialSeg: 6 });
        }
    }

    // ---- 7. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('seat_point', chairSwivelPivot, [0, seatTopLocalY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', backrestOff, [0, backCoreH + headCrownH * 0.96, 0.008 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, L.swivelY * 0.5, 0], halfExtents: [L.rBase, L.swivelY * 0.5, L.rBase], layer: 'prop'
    });
    addCollider({
        name: 'col_chair_seat', type: 'box', parentNode: chairSwivelPivot,
        center: [0, (L.armTopY - L.swivelY) * 0.52, 0.01 * S],
        halfExtents: [L.armX + 0.05 * S, (L.armTopY - L.swivelY) * 0.52, L.seatD * 0.55], layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest', type: 'box', parentNode: backrestOff,
        center: [0, L.backH * 0.52, 0],
        halfExtents: [L.backW * 0.52, L.backH * 0.52, L.backThick * 0.72], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}