// Asset: chest_press_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Ergonomic Olympic chest press bench with inclinable backrest hinge, under-seat accessory tray,
// twin barbell rack uprights, loaded Olympic barbell, rear storage horns, and digital rep-timer panel.

export const meta = {
    id: 'chest_press_bench',
    name: 'Chest Press Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_bench', 'adjustable_incline', 'barbell_rack', 'seat_interaction'],
    sceneTags: ['bench', 'chest_press', 'gym', 'fitness', 'barbell', 'weights', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'titanium_volt', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateTier: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasSpotterAndLegPad: { type: 'boolean', group: 'structure', default: true },
        inclineRatio: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Olympic Press', values: { colorway: 'iron_crimson', accentColor: '', plateTier: 2, hasSpotterAndLegPad: true, inclineRatio: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Flat Starter Bench', values: { colorway: 'titanium_volt', accentColor: '', plateTier: 1, hasSpotterAndLegPad: false, inclineRatio: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Incline Rig', values: { colorway: 'stealth_cobalt', accentColor: '', plateTier: 3, hasSpotterAndLegPad: true, inclineRatio: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'After-Hours Gym', values: { colorway: 'iron_crimson', accentColor: '#00E5FF', plateTier: 2, hasSpotterAndLegPad: false, inclineRatio: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steep Incline Unloaded', values: { colorway: 'titanium_volt', accentColor: '#FF9E2C', plateTier: 0, hasSpotterAndLegPad: true, inclineRatio: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['squat_power_rack', 'dumbbell_storage_rack', 'adjustable_kettlebell_set', 'gym_cardio_treadmill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'titanium_volt', 'stealth_cobalt'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateTier = clampInt(options.plateTier, 0, 3, 2);
    const hasSpotterAndLegPad = options.hasSpotterAndLegPad !== undefined ? Boolean(options.hasSpotterAndLegPad) : true;
    const inclineRatio = clamp(options.inclineRatio, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plateTier, hasSpotterAndLegPad, inclineRatio, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: { frame: '#323842', pad: '#2B2F36', accent: '#C93B4B', chrome: '#C4CFD9', rubber: '#22252A', glow: '#FF5A5F' },
        titanium_volt: { frame: '#4C5563', pad: '#262B33', accent: '#D8B428', chrome: '#CFD8E2', rubber: '#1F2227', glow: '#C6FF00' },
        stealth_cobalt: { frame: '#252B36', pad: '#1E242E', accent: '#2F6FD6', chrome: '#B8C4D0', rubber: '#1B1E24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.35, 2.6, 2.5),
        footH: 0.048 * S,
        spineY: 0.32 * S,
        spineH: 0.072 * S,
        spineW: 0.078 * S,
        spineFrontZ: 0.56 * S,
        spineRearZ: -0.56 * S,
        seatY: 0.45 * S,
        seatW: 0.30 * S,
        seatD: 0.34 * S,
        seatZ: 0.39 * S,
        hingeZ: 0.19 * S,
        hingeY: 0.365 * S,
        backW: 0.31 * S,
        backLen: 0.72 * S,
        backThick: 0.072 * S,
        uprightX: 0.52 * S,
        uprightZ: -0.54 * S,
        uprightH: 1.24 * S,
        uprightW: 0.076 * S,
        barY: 1.06 * S,
        barZ: -0.45 * S,
        barLen: 1.72 * S,
        rBar: 0.016 * S,
        rSleeve: 0.028 * S,
        rPin: 0.011 * S,
        trayW: 0.24 * S,
        trayH: 0.068 * S,
        trayD: 0.22 * S,
        trayStroke: 0.18 * S,
        maxInclineDeg: 45,
        inclineRad: inclineRatio * (45 * Math.PI / 180)
    });

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matAccent = makeMat('mat_bench_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.38, metalness: 0.36, hdrMetalness: 0.68
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'knurled_grip'
    });
    const matPad = makeMat('mat_bench_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bench_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTimerDecal = makeCanvasDecal('mat_bench_timer_decal', (ctx, w, h) => {
        ctx.fillStyle = '#12161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OLYMPIC PRESS', w * 0.5, 76, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 74px monospace';
        const loadKg = 20 + plateTier * 30;
        ctx.fillText(`${loadKg} KG  ·  ${Math.round(inclineRatio * 45)}°`, w * 0.5, 168, w - 56);
        ctx.fillStyle = '#8FA0B5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SET 03 / 04   ·   READY', w * 0.5, 222, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.28);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
        if (matByName.mat_bench_timer_decal) {
            setDayEmissive(matByName.mat_bench_timer_decal, g, 0.22);
            setNightEmissive(matByName.mat_bench_timer_decal, g, 0.95);
        }
    });

    // ---- 1. Base Frame, Floor Runners, Rubber Boots & Main Spine ----
    const frontFootBar = markNamedPart(makeMesh('bench_front_foot_bar', makeRoundedBox(0.52 * S, 0.052 * S, 0.074 * S, 0.012 * S, 2, L.smooth), matFrame));
    frontFootBar.position.set(0, L.footH * 0.5 + 0.008 * S, L.spineFrontZ);
    animGroup.add(frontFootBar);

    const rubberCapGeo = makeRoundedBox(0.088 * S, L.footH + 0.014 * S, 0.094 * S, 0.014 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fCap = makeMesh(`bench_front_boot_${tag}`, rubberCapGeo, matRubber);
        fCap.position.set(sgn * 0.255 * S, (L.footH + 0.014 * S) * 0.5, L.spineFrontZ);
        animGroup.add(fCap);

        const runner = markNamedPart(makeMesh(`rack_floor_runner_${tag}`, makeRoundedBox(0.076 * S, 0.056 * S, 0.62 * S, 0.012 * S, 2, L.smooth), matFrame));
        runner.position.set(sgn * L.uprightX, L.footH * 0.5 + 0.008 * S, -0.46 * S);
        animGroup.add(runner);

        for (const sz of [-1, 1]) {
            const rBoot = makeMesh(`rack_boot_${tag}_${sz > 0 ? 'f' : 'b'}`, rubberCapGeo, matRubber);
            rBoot.position.set(sgn * L.uprightX, (L.footH + 0.014 * S) * 0.5, -0.46 * S + sz * 0.305 * S);
            animGroup.add(rBoot);
        }
    }
    rubberCapGeo.dispose();

    const rearFloorTie = markNamedPart(makeMesh('rack_rear_floor_tie', makeRoundedBox(L.uprightX * 2 - 0.04 * S, 0.058 * S, 0.072 * S, 0.012 * S, 2, L.smooth), matFrame));
    rearFloorTie.position.set(0, L.footH * 0.5 + 0.014 * S, L.uprightZ);
    animGroup.add(rearFloorTie);

    const mainSpine = markNamedPart(makeMesh('bench_main_spine', makeRoundedBox(L.spineW, L.spineH, L.spineFrontZ - L.spineRearZ + 0.04 * S, 0.014 * S, 2, L.smooth), matFrame));
    mainSpine.position.set(0, L.spineY, (L.spineFrontZ + L.spineRearZ) * 0.5);
    animGroup.add(mainSpine);

    const frontStanchion = markNamedPart(makeMesh('bench_front_stanchion', makeRoundedBox(0.074 * S, L.spineY - L.footH * 0.5 + 0.02 * S, 0.074 * S, 0.012 * S, 2, L.smooth), matFrame));
    frontStanchion.position.set(0, (L.spineY + L.footH * 0.5) * 0.5, L.spineFrontZ - 0.02 * S);
    const rearStanchion = markNamedPart(makeMesh('bench_rear_stanchion', makeRoundedBox(0.074 * S, L.spineY - L.footH * 0.5 + 0.02 * S, 0.074 * S, 0.012 * S, 2, L.smooth), matFrame));
    rearStanchion.position.set(0, (L.spineY + L.footH * 0.5) * 0.5, L.uprightZ);
    animGroup.add(frontStanchion, rearStanchion);

    makeStrutBetween('bench_front_gusset', [0, 0.10 * S, L.spineFrontZ - 0.02 * S], [0, L.spineY - 0.01 * S, L.spineFrontZ - 0.20 * S], 0.018 * S, matAccent, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_rear_gusset', [0, 0.10 * S, L.uprightZ], [0, L.spineY - 0.01 * S, L.uprightZ + 0.20 * S], 0.018 * S, matAccent, { parent: animGroup, embed: 0.018 * S });

    // Notched steel incline ladder track mounted atop rear spine
    const ladderTrack = makeMesh('bench_incline_ladder', makeRoundedBox(0.096 * S, 0.032 * S, 0.44 * S, 0.008 * S, 2, 2.5), matChrome);
    ladderTrack.position.set(0, L.spineY + L.spineH * 0.5 + 0.008 * S, -0.22 * S);
    animGroup.add(ladderTrack);

    const notchGeo = makeRoundedBox(0.104 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const notch = makeMesh(`bench_ladder_notch_${i}`, notchGeo, matAccent);
        notch.position.set(0, L.spineY + L.spineH * 0.5 + 0.022 * S, -0.06 * S - i * 0.08 * S);
        animGroup.add(notch);
    }
    notchGeo.dispose();

    // ---- 2. Static Ergonomic Front Seat Pad ----
    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.seatW - 0.02 * S, 0.022 * S, L.seatD - 0.02 * S, 0.008 * S, 1, 2.5), matFrame);
    seatPan.position.set(0, L.seatY - 0.068 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(L.seatW, 0.068 * S, L.seatD, 0.024 * S, 2, 2.25), matPad));
    seatCushion.position.set(0, L.seatY - 0.034 * S, L.seatZ);
    const seatStripe = makeMesh('bench_seat_accent_stripe', makeRoundedBox(0.08 * S, 0.014 * S, L.seatD - 0.06 * S, 0.005 * S, 1, 2.4), matAccent);
    seatStripe.position.set(0, L.seatY - 0.001 * S, L.seatZ);
    animGroup.add(seatPan, seatCushion, seatStripe);

    // ---- 3. Articulated Incline Backrest (lever_pivot) ----
    const clevisGeo = makeRoundedBox(0.022 * S, 0.054 * S, 0.062 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const clevis = makeMesh(`bench_hinge_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matAccent);
        clevis.position.set(sgn * 0.056 * S, L.hingeY - 0.006 * S, L.hingeZ);
        animGroup.add(clevis);
    }
    clevisGeo.dispose();

    const hingePinGeo = makeLatheProfile([[0, -0.078 * S], [L.rPin, -0.078 * S], [L.rPin, 0.078 * S], [0, 0.078 * S]], 10);
    const hingePin = makeMesh('bench_hinge_pin', hingePinGeo, matChrome);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'backrest_incline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, L.maxInclineDeg] }, defaultOpenRatio: inclineRatio
    }));
    const backrestOff = makeOffsetGroup(leverPivot, 'backrest_incline_offset', { rot: [L.inclineRad, 0, 0] });

    const backPan = makeMesh('bench_backrest_pan', makeRoundedBox(L.backW - 0.025 * S, 0.022 * S, L.backLen - 0.02 * S, 0.008 * S, 1, 2.5), matFrame);
    backPan.position.set(0, 0.016 * S, -L.backLen * 0.5);
    const backCushion = markNamedPart(makeMesh('bench_backrest_cushion', makeRoundedBox(L.backW, L.backThick, L.backLen, 0.026 * S, 2, 2.25), matPad));
    backCushion.position.set(0, 0.052 * S, -L.backLen * 0.5);
    const backHeadBolster = makeMesh('bench_backrest_headrest', makeRoundedBox(L.backW - 0.04 * S, 0.022 * S, 0.16 * S, 0.009 * S, 2, 2.3), matAccent);
    backHeadBolster.position.set(0, 0.084 * S, -L.backLen + 0.11 * S);
    const backCenterStripe = makeMesh('bench_backrest_stripe', makeRoundedBox(0.08 * S, 0.012 * S, L.backLen - 0.24 * S, 0.005 * S, 1, 2.4), matAccent);
    backCenterStripe.position.set(0, 0.085 * S, -L.backLen * 0.38);
    backrestOff.add(backPan, backCushion, backHeadBolster, backCenterStripe);

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bench_back_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.028 * S, L.backLen - 0.08 * S, 0.006 * S, 1, 2.5), matChrome);
        rail.position.set(sgn * 0.09 * S, 0.006 * S, -L.backLen * 0.48);
        backrestOff.add(rail);
    }

    // Dynamic incline support strut linking backrest underside to the engaged spine ladder notch
    const propAttachDist = 0.42 * S;
    const propTopY = L.hingeY + Math.sin(L.inclineRad) * propAttachDist;
    const propTopZ = L.hingeZ - Math.cos(L.inclineRad) * propAttachDist;
    const notchIdx = Math.round((1 - inclineRatio) * 4);
    const propBotZ = -0.06 * S - notchIdx * 0.08 * S;
    const propBotY = L.spineY + L.spineH * 0.5 + 0.016 * S;
    makeStrutBetween('bench_incline_prop_strut', [0, propBotY, propBotZ], [0, propTopY, propTopZ], 0.016 * S, matChrome, { parent: animGroup, embed: 0.014 * S });

    // ---- 4. Under-Seat Prismatic Accessory Tray (drawer_tray_pivot) ----
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.spineY - L.spineH * 0.5 - L.trayH * 0.5 + 0.004 * S, L.seatZ + L.trayD * 0.42], {
        role: 'accessory_tray_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: 0.0
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, 0] });
    const trayBox = markNamedPart(makeMesh('bench_accessory_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayHandle = makeMesh('bench_tray_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matChrome);
    trayHandle.position.set(0, 0, 0.012 * S);
    trayOff.add(trayBox, trayHandle);

    // ---- 5. Twin Olympic Rack Uprights, J-Cups, Rear Cross-Bridge & Storage Horns ----
    const jCupBackGeo = makeRoundedBox(0.084 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const jCupLipGeo = makeRoundedBox(0.084 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const jCupSaddleGeo = makeRoundedBox(0.084 * S, 0.024 * S, 0.095 * S, 0.006 * S, 1, 2.5);
    const hornGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.20 * S], [0.022 * S, 0.22 * S], [0, 0.22 * S]], 12);
    const sparePlateGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.034 * S], [0.115 * S, 0.034 * S],
        [0.122 * S, 0.026 * S], [0.122 * S, 0.008 * S], [0.115 * S, 0], [0, 0]
    ], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.uprightX;

        const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, makeRoundedBox(L.uprightW, L.uprightH, L.uprightW, 0.014 * S, 2, L.smooth), matFrame));
        upright.position.set(ux, L.footH + L.uprightH * 0.5 - 0.012 * S, L.uprightZ);
        const capTop = makeMesh(`rack_upright_cap_${tag}`, makeRoundedBox(L.uprightW + 0.012 * S, 0.026 * S, L.uprightW + 0.012 * S, 0.008 * S, 2, 2.4), matAccent);
        capTop.position.set(ux, L.footH + L.uprightH - 0.008 * S, L.uprightZ);
        animGroup.add(upright, capTop);

        // Diagonal upright brace to front of rear runner
        makeStrutBetween(`rack_brace_${tag}`, [ux, 0.06 * S, -0.22 * S], [ux, 0.54 * S, L.uprightZ + 0.02 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

        // J-Cup barbell cradle on +Z face
        const jBack = makeMesh(`rack_jcup_back_${tag}`, jCupBackGeo, matAccent);
        jBack.position.set(ux, L.barY + 0.01 * S, L.uprightZ + L.uprightW * 0.5 + 0.008 * S);
        const jSaddle = markNamedPart(makeMesh(`rack_jcup_saddle_${tag}`, jCupSaddleGeo, matRubber));
        jSaddle.position.set(ux, L.barY - L.rBar - 0.014 * S, L.barZ);
        const jLip = makeMesh(`rack_jcup_lip_${tag}`, jCupLipGeo, matAccent);
        jLip.position.set(ux, L.barY - 0.004 * S, L.barZ + 0.044 * S);
        animGroup.add(jBack, jSaddle, jLip);

        // Outward weight storage horn + stored bumper plate
        const horn = makeMesh(`rack_storage_horn_${tag}`, hornGeo, matChrome);
        horn.rotation.z = -sgn * Math.PI * 0.5;
        horn.position.set(ux + sgn * (L.uprightW * 0.5 - 0.01 * S), 0.30 * S, L.uprightZ);
        animGroup.add(horn);

        const sparePlate = makeMesh(`rack_spare_plate_${tag}`, sparePlateGeo, matRubber);
        sparePlate.rotation.z = -sgn * Math.PI * 0.5;
        sparePlate.position.set(ux + sgn * (L.uprightW * 0.5 + 0.025 * S), 0.30 * S, L.uprightZ);
        animGroup.add(sparePlate);
    }
    jCupBackGeo.dispose(); jCupLipGeo.dispose(); jCupSaddleGeo.dispose(); hornGeo.dispose(); sparePlateGeo.dispose();

    // Rear upper cross-bridge with recessed -Z service panel & digital rep-timer plaque
    const rearBridge = markNamedPart(makeMesh('rack_rear_bridge', makeRecessedPanel(L.uprightX * 2 - L.uprightW * 0.6, 0.16 * S, 0.068 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    rearBridge.position.set(0, 0.88 * S, L.uprightZ);
    animGroup.add(rearBridge);

    const timerBezel = markNamedPart(makeMesh('rack_timer_bezel', makeRoundedBox(0.32 * S, 0.16 * S, 0.028 * S, 0.008 * S, 2, 2.5), matAccent));
    mountOnBounds(timerBezel, rearBridge, '+z', 0.006 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_timer_screen', timerBezel, matTimerDecal, [0.28 * S, 0.135 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Localized rear status LED strip on -Z face for night & back_34 polish
    const rearLedBar = makeMesh('rack_rear_status_led', makeRoundedBox(0.28 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    rearLedBar.position.set(0, 0.94 * S, L.uprightZ - 0.036 * S);
    animGroup.add(rearLedBar);

    // ---- 6. Olympic Barbell & Configurable Weight Plates (plateTier 0..3) ----
    const halfBar = L.barLen * 0.5;
    const barShaftGeo = makeLatheProfile([
        [0, -halfBar], [L.rSleeve, -halfBar], [L.rSleeve, -0.58 * S],
        [L.rSleeve + 0.012 * S, -0.58 * S], [L.rSleeve + 0.012 * S, -0.555 * S],
        [L.rBar, -0.555 * S], [L.rBar, 0.555 * S],
        [L.rSleeve + 0.012 * S, 0.555 * S], [L.rSleeve + 0.012 * S, 0.58 * S],
        [L.rSleeve, 0.58 * S], [L.rSleeve, halfBar], [0, halfBar]
    ], 16);
    const barbell = markNamedPart(makeMesh('olympic_barbell_shaft', barShaftGeo, matChrome));
    barbell.rotation.z = Math.PI * 0.5;
    barbell.position.set(0, L.barY, L.barZ);
    animGroup.add(barbell);
    barShaftGeo.dispose();

    const plateSpecs = [
        { rPlate: 0.21 * S, thick: 0.044 * S, offset: 0.615 * S, mat: matRubber, hasRing: true },
        { rPlate: 0.165 * S, thick: 0.036 * S, offset: 0.665 * S, mat: matFrame, hasRing: false },
        { rPlate: 0.125 * S, thick: 0.028 * S, offset: 0.706 * S, mat: matAccent, hasRing: false }
    ];
    for (let t = 0; t < plateTier; t++) {
        const sp = plateSpecs[t];
        const halfT = sp.thick * 0.5;
        const pGeo = makeLatheProfile([
            [0, -halfT], [sp.rPlate - 0.012 * S, -halfT], [sp.rPlate, -halfT + 0.010 * S],
            [sp.rPlate, halfT - 0.010 * S], [sp.rPlate - 0.012 * S, halfT], [0, halfT]
        ], 20);
        const hubGeo = sp.hasRing ? makeLatheProfile([
            [0, -halfT - 0.004 * S], [0.056 * S, -halfT - 0.004 * S], [0.056 * S, halfT + 0.004 * S], [0, halfT + 0.004 * S]
        ], 14) : null;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pm = markNamedPart(makeMesh(`barbell_plate_${t + 1}_${tag}`, pGeo, sp.mat));
            pm.rotation.z = Math.PI * 0.5;
            pm.position.set(sgn * sp.offset, L.barY, L.barZ);
            animGroup.add(pm);
            if (hubGeo) {
                const hub = makeMesh(`barbell_plate_hub_${t + 1}_${tag}`, hubGeo, matAccent);
                hub.rotation.z = Math.PI * 0.5;
                hub.position.set(sgn * sp.offset, L.barY, L.barZ);
                animGroup.add(hub);
            }
        }
        pGeo.dispose();
        if (hubGeo) hubGeo.dispose();
    }

    if (plateTier > 0) {
        const lastSp = plateSpecs[plateTier - 1];
        const collarX = lastSp.offset + lastSp.thick * 0.5 + 0.022 * S;
        const collarGeo = makeLatheProfile([[0, -0.018 * S], [0.040 * S, -0.018 * S], [0.040 * S, 0.018 * S], [0, 0.018 * S]], 12);
        for (const sgn of [-1, 1]) {
            const collar = makeMesh(`barbell_lock_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matChrome);
            collar.rotation.z = Math.PI * 0.5;
            collar.position.set(sgn * collarX, L.barY, L.barZ);
            animGroup.add(collar);
        }
        collarGeo.dispose();
    }

    // ---- 7. Optional Safety Spotter Arms & Front Leg Developer (hasSpotterAndLegPad) ----
    if (hasSpotterAndLegPad) {
        const spotterGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.38 * S, 0.010 * S, 2, L.smooth);
        const spotterPadGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.34 * S, 0.005 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ux = sgn * L.uprightX;
            const arm = markNamedPart(makeMesh(`rack_spotter_arm_${tag}`, spotterGeo, matFrame));
            arm.position.set(ux, 0.72 * S, L.uprightZ + 0.21 * S);
            const pad = makeMesh(`rack_spotter_pad_${tag}`, spotterPadGeo, matRubber);
            pad.position.set(ux, 0.752 * S, L.uprightZ + 0.21 * S);
            animGroup.add(arm, pad);
        }
        spotterGeo.dispose(); spotterPadGeo.dispose();

        const legPost = markNamedPart(makeMesh('bench_leg_dev_post', makeRoundedBox(0.062 * S, 0.32 * S, 0.062 * S, 0.010 * S, 2, L.smooth), matFrame));
        legPost.position.set(0, 0.29 * S, L.spineFrontZ + 0.14 * S);
        makeStrutBetween('bench_leg_dev_arm', [0, L.spineY, L.spineFrontZ], [0, 0.36 * S, L.spineFrontZ + 0.14 * S], 0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(legPost);

        const rollerGeo = makeLatheProfile([[0, -0.19 * S], [0.044 * S, -0.19 * S], [0.048 * S, -0.17 * S], [0.048 * S, 0.17 * S], [0.044 * S, 0.19 * S], [0, 0.19 * S]], 14);
        for (const [idx, ry] of [[1, 0.42 * S], [2, 0.18 * S]]) {
            const roller = makeMesh(`bench_leg_roller_${idx}`, rollerGeo, matPad);
            roller.rotation.z = Math.PI * 0.5;
            roller.position.set(0, ry, L.spineFrontZ + 0.14 * S);
            animGroup.add(roller);
        }
        rollerGeo.dispose();
    }

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatY, L.seatZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, 0.092 * S, -L.backLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -0.01 * S, -L.trayD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_bench_body', type: 'box', parentNode: animGroup,
        center: [0, 0.26 * S, 0.08 * S], halfExtents: [0.30 * S, 0.26 * S, 0.68 * S], layer: 'prop'
    });
    addCollider({
        name: 'col_barbell_rack', type: 'box', parentNode: animGroup,
        center: [0, 0.64 * S, -0.50 * S], halfExtents: [0.88 * S, 0.64 * S, 0.26 * S], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}