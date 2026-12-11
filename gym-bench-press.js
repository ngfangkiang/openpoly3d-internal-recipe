// Asset: gym_bench_press | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial Olympic adjustable bench press with incline hinge, gas damper, barbell rack & bumper plates.

export const meta = {
    id: 'gym_bench_press',
    name: 'Gym Bench Press',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'adjustable_incline', 'barbell_rack', 'strength_training'],
    sceneTags: ['gym', 'fitness', 'bench_press', 'barbell', 'weights', 'equipment', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'titanium_volt', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.05, max: 1.35, step: 0.05 },
        plateLoad: { type: 'select', group: 'structure', default: 'medium', options: ['bare', 'light', 'medium', 'heavy'] },
        inclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Iron Bench', values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.20, plateLoad: 'medium', inclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Rack', values: { colorway: 'titanium_volt', accentColor: '', rackWidth: 1.05, plateLoad: 'bare', inclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Powerlifting Rig', values: { colorway: 'obsidian_gold', accentColor: '', rackWidth: 1.35, plateLoad: 'heavy', inclineAmount: 0.5, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Smart Gym', values: { colorway: 'iron_crimson', accentColor: '#00E5FF', rackWidth: 1.20, plateLoad: 'medium', inclineAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'High Incline Trainer', values: { colorway: 'titanium_volt', accentColor: '#FF9E2C', rackWidth: 1.25, plateLoad: 'light', inclineAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_dumbbell_rack', 'gym_squat_power_rack', 'gym_treadmill_pro', 'gym_kettlebell_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'titanium_volt', 'obsidian_gold'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackWidth = clamp(options.rackWidth, 1.05, 1.35, 1.20);
    const plateLoad = pick(options.plateLoad, ['bare', 'light', 'medium', 'heavy'], 'medium');
    const inclineAmount = clamp(options.inclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, rackWidth, plateLoad, inclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: { frame: '#323842', pad: '#262A32', rubber: '#1F232A', chrome: '#C4CFD9', accent: '#C93B4B', glow: '#FF5252', plate25: '#C93B4B', plate20: '#2F6FD6', plate10: '#3B8C5A' },
        titanium_volt: { frame: '#525B68', pad: '#2D343E', rubber: '#22262E', chrome: '#CED8E2', accent: '#D8E028', glow: '#B8FF2C', plate25: '#D8E028', plate20: '#2F6FD6', plate10: '#E57C23' },
        obsidian_gold: { frame: '#23272F', pad: '#3A2E28', rubber: '#1B1E24', chrome: '#D4A24C', accent: '#D4A24C', glow: '#FF9E2C', plate25: '#D4A24C', plate20: '#5A6472', plate10: '#8E44AD' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plateCounts = { bare: 0, light: 1, medium: 2, heavy: 3 };
    const plateTier = plateCounts[plateLoad];
    const hasSpotters = plateLoad === 'medium' || plateLoad === 'heavy';
    const maxInclineDeg = 42;
    const inclineRad = inclineAmount * (maxInclineDeg * Math.PI / 180);

    const L = strictLayout({
        S,
        rackW: rackWidth * S,
        halfRackW: rackWidth * 0.5 * S,
        rackZ: -0.54 * S,
        rackH: 1.26 * S,
        postW: 0.072 * S,
        skidW: 0.072 * S,
        skidH: 0.060 * S,
        skidLen: 1.06 * S,
        skidCenterZ: -0.32 * S,
        footH: 0.022 * S,
        frontFootZ: 0.58 * S,
        frontFootW: 0.50 * S,
        spineY: 0.330 * S,
        spineW: 0.068 * S,
        spineH: 0.056 * S,
        spineTopY: 0.358 * S,
        seatY: 0.450 * S,
        padW: 0.320 * S,
        padThick: 0.076 * S,
        seatLen: 0.360 * S,
        seatZ: 0.420 * S,
        hingeZ: 0.220 * S,
        backLen: 0.780 * S,
        barY: 1.020 * S,
        barZ: -0.460 * S,
        barLen: Math.max(1.92 * S, rackWidth * S + 0.68 * S),
        barSlideStroke: 0.36 * S,
        rBar: 0.015 * S,
        rSleeve: 0.025 * S,
        rCollar: 0.036 * S,
        spotterY: 0.680 * S,
        spotterLen: 0.440 * S,
        plateTier,
        hasSpotters: hasSpotters ? 1 : 0,
        maxInclineDeg,
        inclineRad
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matPad = makeMat('mat_bench_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_bench_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.14
    });
    const matPlate20 = makeMat('mat_plate_20', 'secondary_trim', {
        color: pal.plate20, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matPlate10 = makeMat('mat_plate_10', 'secondary_trim', {
        color: pal.plate10, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const loadKg = 20 + (plateTier === 1 ? 20 : plateTier === 2 ? 60 : plateTier === 3 ? 110 : 0);
    const decalRearSpec = makeCanvasDecal('decal_bench_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#181C23';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OLYMPIC PRO-900', w * 0.5, 82, w - 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 64px monospace';
        ctx.fillText(`${loadKg} KG`, w * 0.5, 162, w - 48);
        ctx.fillStyle = '#9AA6B5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(`INCLINE ${Math.round(inclineAmount * maxInclineDeg)} DEG  |  MAX 450 KG`, w * 0.5, 218, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const decalFrontBadge = makeCanvasDecal('decal_bench_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO', w * 0.5, h * 0.48, w * 0.72);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('SERIES', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_plate_20) matByName.mat_plate_20.color.set(p.plate20);
        if (matByName.mat_plate_10) matByName.mat_plate_10.color.set(p.plate10);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.25);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
        if (matByName.decal_bench_telemetry) {
            setDayEmissive(matByName.decal_bench_telemetry, g, 0.18);
            setNightEmissive(matByName.decal_bench_telemetry, g, 0.95);
        }
    });

    // ---- 1. Base Floor Skids, Rubber Feet & Central Bench Spine ----
    const skidY = L.footH + L.skidH * 0.5 - 0.008 * S;
    const footGeo = makeRoundedBox(L.skidW + 0.024 * S, L.footH, 0.120 * S, 0.007 * S, 2, 2.4);
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.012 * S, 2, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.halfRackW;
        const skid = markNamedPart(makeMesh(`rack_floor_skid_${tag}`, skidGeo, matFrame));
        skid.position.set(sx, skidY, L.skidCenterZ);
        animGroup.add(skid);

        for (const [fzTag, fz] of [['front', L.skidCenterZ + L.skidLen * 0.44], ['rear', L.skidCenterZ - L.skidLen * 0.44]]) {
            const foot = makeMesh(`rack_rubber_foot_${tag}_${fzTag}`, footGeo, matRubber);
            foot.position.set(sx, L.footH * 0.5, fz);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();
    skidGeo.dispose();

    const rearCrossBase = markNamedPart(makeMesh('rack_base_crossbar_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + L.skidW * 0.6, L.skidH * 0.92, L.skidW * 0.92, 0.010 * S, 2, smoothVal)), matFrame));
    rearCrossBase.position.set(0, skidY, L.rackZ - 0.02 * S);
    const midCrossBase = makeMesh('rack_base_crossbar_mid', makeRoundedBox(L.rackW - L.skidW * 0.2, L.skidH * 0.84, L.skidW * 0.84, 0.009 * S, 2, smoothVal), matFrame);
    midCrossBase.position.set(0, skidY, -0.18 * S);
    animGroup.add(rearCrossBase, midCrossBase);

    const frontTBar = markNamedPart(makeMesh('bench_front_foot_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.frontFootW, L.skidH * 0.90, L.skidW * 0.92, 0.011 * S, 2, smoothVal)), matFrame));
    frontTBar.position.set(0, skidY, L.frontFootZ);
    animGroup.add(frontTBar);
    const frontPadGeo = makeRoundedBox(0.110 * S, L.footH, L.skidW + 0.024 * S, 0.007 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const fp = makeMesh(`bench_front_foot_pad_${sgn > 0 ? 'l' : 'r'}`, frontPadGeo, matRubber);
        fp.position.set(sgn * (L.frontFootW * 0.42), L.footH * 0.5, L.frontFootZ);
        animGroup.add(fp);
    }
    frontPadGeo.dispose();

    const frontLegH = L.spineY - skidY + 0.012 * S;
    const frontPost = markNamedPart(makeMesh('bench_leg_front', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, frontLegH, L.spineW, 0.010 * S, 2, smoothVal)), matFrame));
    frontPost.position.set(0, skidY + frontLegH * 0.5 - 0.006 * S, L.frontFootZ);
    const rearPost = markNamedPart(makeMesh('bench_leg_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, frontLegH, L.spineW, 0.010 * S, 2, smoothVal)), matFrame));
    rearPost.position.set(0, skidY + frontLegH * 0.5 - 0.006 * S, L.rackZ - 0.02 * S);
    const spineLen = L.frontFootZ - L.rackZ + 0.08 * S;
    const mainSpine = markNamedPart(makeMesh('bench_main_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, spineLen, 0.010 * S, 2, smoothVal)), matFrame));
    mainSpine.position.set(0, L.spineY, (L.frontFootZ + L.rackZ) * 0.5);
    animGroup.add(frontPost, rearPost, mainSpine);

    // Front foot-brace roller bar & badge
    const badgePlate = makeMesh('bench_front_badge_plate', makeRoundedBox(0.11 * S, 0.11 * S, 0.014 * S, 0.004 * S, 2, 2.5), matFrame);
    badgePlate.position.set(0, L.spineY - 0.11 * S, L.frontFootZ + L.spineW * 0.5 + 0.005 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('bench_front_badge_decal', badgePlate, decalFrontBadge, [0.092 * S, 0.092 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    // Bolted triangular steel gussets along spine junctions
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.14 * S, 0], [0, 0.14 * S]], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.010 * S });
    const gussetFront = makeMesh('bench_gusset_front', gussetGeo, matAccent);
    gussetFront.position.set(0, L.spineY - 0.145 * S, L.frontFootZ - L.spineW * 0.45);
    gussetFront.rotation.y = Math.PI;
    const gussetRear = makeMesh('bench_gusset_rear', gussetGeo, matAccent);
    gussetRear.position.set(0, L.spineY - 0.145 * S, L.rackZ + L.spineW * 0.45);
    animGroup.add(gussetFront, gussetRear);
    gussetGeo.dispose();

    // Chrome incline adjustment ladder rail along spine
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bench_incline_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.032 * S, 0.48 * S, 0.004 * S, 1, 2.4), matChrome);
        rail.position.set(sgn * (L.spineW * 0.5 + 0.008 * S), L.spineY + 0.022 * S, L.hingeZ - 0.34 * S);
        animGroup.add(rail);
    }
    const notchGeo = makeRoundedBox(L.spineW + 0.028 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const notch = makeMesh(`bench_incline_notch_${i}`, notchGeo, matChrome);
        notch.position.set(0, L.spineY + 0.034 * S, L.hingeZ - 0.16 * S - i * 0.085 * S);
        animGroup.add(notch);
    }
    notchGeo.dispose();

    // ---- 2. Stationary Front Seat Pad ----
    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.padW - 0.04 * S, 0.018 * S, L.seatLen - 0.03 * S, 0.006 * S, 2, 2.5), matFrame);
    seatPan.position.set(0, L.spineTopY + 0.008 * S, L.seatZ);
    const seatPad = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(L.padW, L.padThick, L.seatLen, 0.026 * S, 3, 2.25), matPad));
    seatPad.position.set(0, L.seatY - L.padThick * 0.5, L.seatZ);
    const seatStripeGeo = makeRoundedBox(0.018 * S, 0.016 * S, L.seatLen - 0.06 * S, 0.006 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const stripe = makeMesh(`bench_seat_trim_${sgn > 0 ? 'l' : 'r'}`, seatStripeGeo, matAccent);
        stripe.position.set(sgn * (L.padW * 0.5 - 0.002 * S), L.seatY - L.padThick * 0.54, L.seatZ);
        animGroup.add(stripe);
    }
    seatStripeGeo.dispose();
    animGroup.add(seatPan, seatPad);

    // ---- 3. Adjustable Incline Backrest (`lever_pivot`) + Gas-Assist Damper ----
    const pivotY = L.seatY - L.padThick - 0.006 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, pivotY, L.hingeZ], {
        role: 'backrest_incline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, L.maxInclineDeg] }, defaultOpenRatio: inclineAmount
    }));
    const backrestOff = makeOffsetGroup(leverPivot, 'backrest_incline_offset', { rot: [L.inclineRad, 0, 0] });

    const hingePinGeo = makeLatheProfile([[0, -0.095 * S], [0.018 * S, -0.095 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]], 10);
    const hingePin = makeMesh('bench_hinge_pin', hingePinGeo, matChrome);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePinGeo.dispose();

    const backCenterZ = -L.backLen * 0.5 - 0.018 * S;
    const backPan = makeMesh('bench_backrest_pan', makeRoundedBox(L.padW - 0.04 * S, 0.020 * S, L.backLen - 0.04 * S, 0.006 * S, 2, 2.5), matFrame);
    backPan.position.set(0, 0.004 * S, backCenterZ);
    const backPad = markNamedPart(makeMesh('bench_backrest_cushion', makeRoundedBox(L.padW, L.padThick, L.backLen, 0.026 * S, 3, 2.25), matPad));
    backPad.position.set(0, L.padThick * 0.5 + 0.006 * S, backCenterZ);
    const headBolster = makeMesh('bench_headrest_bolster', makeRoundedBox(L.padW * 0.84, 0.022 * S, 0.16 * S, 0.009 * S, 2, 2.2), matAccent);
    headBolster.position.set(0, L.padThick + 0.002 * S, -L.backLen + 0.09 * S);
    backrestOff.add(hingePin, backPan, backPad, headBolster);

    const backTrimGeo = makeRoundedBox(0.018 * S, 0.016 * S, L.backLen - 0.08 * S, 0.006 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const trim = makeMesh(`bench_backrest_trim_${sgn > 0 ? 'l' : 'r'}`, backTrimGeo, matAccent);
        trim.position.set(sgn * (L.padW * 0.5 - 0.002 * S), L.padThick * 0.46 + 0.006 * S, backCenterZ);
        backrestOff.add(trim);
    }
    backTrimGeo.dispose();

    buildTelescopingPiston(
        'incline_damper',
        animGroup, [0, L.spineY + 0.012 * S, L.hingeZ - 0.48 * S],
        backrestOff, [0, -0.006 * S, -L.backLen * 0.52],
        [0.016 * S, 0.010 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.014 * S, maxExtensionMeters: 0.48 * S }
    );

    // ---- 4. Twin Upright Barbell Towers, Rear Crossbeam, J-Hooks & Spotters ----
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH, L.postW, 0.012 * S, 2, smoothVal));
    const capGeo = makeRoundedBox(L.postW + 0.012 * S, 0.028 * S, L.postW + 0.012 * S, 0.008 * S, 2, 2.4);
    const jHookGeo = makeBeveledExtrude([
        [-0.036 * S, -0.065 * S], [0.036 * S, -0.065 * S], [0.036 * S, 0.030 * S],
        [0.095 * S, 0.030 * S], [0.112 * S, 0.068 * S], [0.092 * S, 0.074 * S],
        [0.072 * S, 0.048 * S], [0.036 * S, 0.048 * S], [0.036 * S, 0.090 * S], [-0.036 * S, 0.090 * S]
    ], 0.056 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.halfRackW;
        const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matFrame));
        upright.position.set(ux, skidY + L.rackH * 0.5, L.rackZ);
        const cap = makeMesh(`rack_upright_cap_${tag}`, capGeo, matRubber);
        cap.position.set(ux, skidY + L.rackH + 0.010 * S, L.rackZ);
        animGroup.add(upright, cap);

        // Diagonal rear brace strut for heavy-duty stability
        makeStrutBetween(
            `rack_rear_brace_${tag}`,
            [ux, skidY + 0.80 * S, L.rackZ - L.postW * 0.35],
            [ux, skidY + 0.01 * S, L.skidCenterZ - L.skidLen * 0.44],
            0.022 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
        );

        // Primary J-hook & high rack-out hook
        const jLow = markNamedPart(makeMesh(`rack_jhook_low_${tag}`, jHookGeo, matAccent));
        jLow.position.set(ux, L.barY - 0.058 * S, L.rackZ);
        const jHigh = makeMesh(`rack_jhook_high_${tag}`, jHookGeo, matFrame);
        jHigh.position.set(ux, L.barY + 0.135 * S, L.rackZ);
        animGroup.add(jLow, jHigh);

        // Chrome rear plate storage horn
        const hornLen = 0.22 * S;
        const hornGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, hornLen], [0.024 * S, hornLen], [0, hornLen + 0.008 * S]], 10);
        const horn = makeMesh(`rack_plate_horn_${tag}`, hornGeo, matChrome);
        horn.rotation.x = -Math.PI * 0.5;
        horn.position.set(ux, 0.36 * S, L.rackZ - L.postW * 0.42);
        animGroup.add(horn);
        hornGeo.dispose();

        // Optional heavy safety spotter catcher arms
        if (hasSpotters) {
            const spotArm = markNamedPart(makeMesh(`rack_spotter_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, L.spotterLen, 0.009 * S, 2, smoothVal)), matFrame));
            spotArm.position.set(ux, L.spotterY, L.rackZ + L.spotterLen * 0.5 + L.postW * 0.35);
            const spotPad = makeMesh(`rack_spotter_pad_${tag}`, makeRoundedBox(0.062 * S, 0.016 * S, L.spotterLen - 0.03 * S, 0.005 * S, 1, 2.4), matRubber);
            spotPad.position.set(ux, L.spotterY + 0.032 * S, L.rackZ + L.spotterLen * 0.5 + L.postW * 0.35);
            const spotStop = makeMesh(`rack_spotter_tip_${tag}`, makeRoundedBox(0.060 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.4), matAccent);
            spotStop.position.set(ux, L.spotterY + 0.034 * S, L.rackZ + L.spotterLen + L.postW * 0.35 - 0.010 * S);
            animGroup.add(spotArm, spotPad, spotStop);
        }
    }
    uprightGeo.dispose();
    capGeo.dispose();
    jHookGeo.dispose();

    // Rear upper structural crossbeam + recessed telemetry display + localized LED bar (BACK 3/4 focal detail)
    const upperCrossY = 0.76 * S;
    const upperCross = markNamedPart(makeMesh('rack_upper_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - L.postW * 0.2, 0.14 * S, 0.064 * S, 0.010 * S, 2, smoothVal)), matFrame));
    upperCross.position.set(0, upperCrossY, L.rackZ);
    const rearHousing = makeMesh('rack_rear_telemetry_housing', makeRecessedPanel(0.36 * S, 0.18 * S, 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matFrame);
    rearHousing.position.set(0, upperCrossY, L.rackZ - 0.044 * S);
    const rearLedBar = makeMesh('rack_rear_led_strip', makeRoundedBox(L.rackW * 0.58, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4), matGlow, false);
    rearLedBar.position.set(0, upperCrossY - 0.095 * S, L.rackZ - 0.028 * S);
    animGroup.add(upperCross, rearHousing, rearLedBar);
    mountSurfaceDecal('rack_rear_telemetry_screen', rearHousing, decalRearSpec, [0.30 * S, 0.135 * S], { face: '-z', surfaceOffset: 0.0045 });

    // ---- 5. Olympic Barbell (`barbell_pivot`, prismatic vertical lift) & Bumper Plates ----
    const barbellPivot = markNamedPart(mountPivotAtLocal('barbell_pivot', animGroup, [0, L.barY, L.barZ], {
        role: 'barbell_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.barSlideStroke] }, defaultOpenRatio: 0
    }));

    const halfBar = L.barLen * 0.5;
    const sleeveStart = L.halfRackW + 0.08 * S;
    const barGeo = makeLatheProfile([
        [0, -halfBar], [L.rSleeve, -halfBar], [L.rSleeve, -sleeveStart - 0.028 * S],
        [L.rCollar, -sleeveStart - 0.028 * S], [L.rCollar, -sleeveStart],
        [L.rBar, -sleeveStart], [L.rBar, sleeveStart],
        [L.rCollar, sleeveStart], [L.rCollar, sleeveStart + 0.028 * S],
        [L.rSleeve, sleeveStart + 0.028 * S], [L.rSleeve, halfBar], [0, halfBar]
    ], 14);
    const barMesh = markNamedPart(makeMesh('olympic_barbell_shaft', barGeo, matChrome));
    barMesh.rotation.z = Math.PI * 0.5;
    barbellPivot.add(barMesh);
    barGeo.dispose();

    const knurlGeo = makeLatheProfile([[0, -0.14 * S], [L.rBar + 0.0025 * S, -0.14 * S], [L.rBar + 0.0025 * S, 0.14 * S], [0, 0.14 * S]], 12);
    for (const sgn of [-1, 1]) {
        const knurl = makeMesh(`barbell_knurl_${sgn > 0 ? 'l' : 'r'}`, knurlGeo, matRubber);
        knurl.rotation.z = Math.PI * 0.5;
        knurl.position.set(sgn * 0.34 * S, 0, 0);
        barbellPivot.add(knurl);
    }
    knurlGeo.dispose();

    const plateSpecs = [
        { kg: 25, rOuter: 0.220 * S, thick: 0.048 * S, mat: matAccent },
        { kg: 20, rOuter: 0.200 * S, thick: 0.042 * S, mat: matPlate20 },
        { kg: 10, rOuter: 0.165 * S, thick: 0.034 * S, mat: matPlate10 }
    ];
    const activePlates = plateTier === 1 ? [plateSpecs[2]] : plateTier === 2 ? [plateSpecs[1], plateSpecs[2]] : plateTier === 3 ? plateSpecs : [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        let curX = sleeveStart + 0.036 * S;
        for (let pIdx = 0; pIdx < activePlates.length; pIdx++) {
            const ps = activePlates[pIdx];
            const ht = ps.thick * 0.5;
            const rInner = L.rSleeve + 0.018 * S;
            const rDish = ps.rOuter * 0.72;
            const pGeo = makeLatheProfile([
                [0, -ht], [rInner, -ht], [rDish, -ht * 0.68], [ps.rOuter - 0.012 * S, -ht],
                [ps.rOuter, -ht * 0.72], [ps.rOuter, ht * 0.72], [ps.rOuter - 0.012 * S, ht],
                [rDish, ht * 0.68], [rInner, ht], [0, ht]
            ], 18);
            const plate = markNamedPart(makeMesh(`barbell_plate_${tag}_${ps.kg}kg`, pGeo, matRubber));
            plate.rotation.z = Math.PI * 0.5;
            plate.position.set(sgn * (curX + ht), 0, 0);
            barbellPivot.add(plate);
            pGeo.dispose();

            const ringGeo = makeLatheProfile([
                [0, -ht * 0.42], [ps.rOuter + 0.003 * S, -ht * 0.42], [ps.rOuter + 0.003 * S, ht * 0.42], [0, ht * 0.42]
            ], 18);
            const ring = makeMesh(`barbell_plate_ring_${tag}_${ps.kg}kg`, ringGeo, ps.mat);
            ring.rotation.z = Math.PI * 0.5;
            ring.position.set(sgn * (curX + ht), 0, 0);
            barbellPivot.add(ring);
            ringGeo.dispose();

            curX += ps.thick + 0.005 * S;
        }

        // Locking Olympic spring collar
        const collarGeo = makeLatheProfile([[0, -0.018 * S], [L.rCollar + 0.004 * S, -0.018 * S], [L.rCollar + 0.004 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const collar = makeMesh(`barbell_collar_${tag}`, collarGeo, matAccent);
        collar.rotation.z = Math.PI * 0.5;
        collar.position.set(sgn * (curX + 0.022 * S), 0, 0);
        barbellPivot.add(collar);
        collarGeo.dispose();

        // Spare bumper plate on rear storage horn for medium/heavy tiers
        if (plateTier >= 2) {
            const spareSpec = plateTier === 3 ? plateSpecs[0] : plateSpecs[2];
            const sht = spareSpec.thick * 0.45;
            const sr = spareSpec.rOuter * 0.84;
            const sGeo = makeLatheProfile([
                [0, -sht], [sr - 0.010 * S, -sht], [sr, -sht * 0.7], [sr, sht * 0.7], [sr - 0.010 * S, sht], [0, sht]
            ], 16);
            const sparePlate = makeMesh(`rack_spare_plate_${tag}`, sGeo, matRubber);
            sparePlate.rotation.x = Math.PI * 0.5;
            sparePlate.position.set(sgn * L.halfRackW, 0.36 * S, L.rackZ - L.postW * 0.5 - 0.08 * S);
            animGroup.add(sparePlate);
            sGeo.dispose();
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatY, L.seatZ], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.padThick + 0.008 * S, backCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', barbellPivot, [0, L.rBar + 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([frontTBar, mainSpine, seatPad], { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([rearCrossBase, upperCross, barMesh], { name: 'col_rack_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backPad], { name: 'col_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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