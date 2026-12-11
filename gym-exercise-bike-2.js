// Asset: gym_exercise_bike | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial-grade indoor spin bike with articulated flywheel, crankset, resistance lever, and sliding seatpost.
// Rig: hinge_mechanism (lever_pivot, seat_post_pivot) + flywheel_pivot + crank_pivot | Pack: gym_fitness

export const meta = {
    id: 'gym_exercise_bike',
    name: 'Gym Exercise Bike',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_trainer', 'seating', 'adjustable_seatpost', 'rotary_flywheel'],
    sceneTags: ['gym', 'fitness', 'exercise_bike', 'spin_bike', 'cardio', 'equipment', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_crimson', options: ['carbon_crimson', 'studio_titanium', 'volt_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.04 },
        hasConsoleTablet: { type: 'boolean', group: 'structure', default: true },
        hasAccessoryKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carbon Pro Spin', values: { colorway: 'carbon_crimson', accentColor: '', frameLength: 1.18, hasConsoleTablet: true, hasAccessoryKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Lite', values: { colorway: 'studio_titanium', accentColor: '', frameLength: 1.04, hasConsoleTablet: false, hasAccessoryKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Volt Club Trainer', values: { colorway: 'volt_obsidian', accentColor: '#C8FF00', frameLength: 1.32, hasConsoleTablet: true, hasAccessoryKit: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Spin Class', values: { colorway: 'carbon_crimson', accentColor: '#00E5FF', frameLength: 1.22, hasConsoleTablet: true, hasAccessoryKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Titanium Track Pure', values: { colorway: 'studio_titanium', accentColor: '#FF9E2C', frameLength: 1.12, hasConsoleTablet: false, hasAccessoryKit: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['gym_adjustable_bench', 'gym_dumbbell_rack', 'gym_smart_treadmill', 'gym_rowing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_crimson', 'studio_titanium', 'volt_obsidian'], 'carbon_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 1.04, 1.32, 1.18);
    const hasConsoleTablet = options.hasConsoleTablet !== undefined ? Boolean(options.hasConsoleTablet) : true;
    const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasConsoleTablet, hasAccessoryKit, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_crimson: { frame: '#2B3038', shroud: '#1F232A', steel: '#B8C4D0', accent: '#D63848', pad: '#262A30', rubber: '#1C1F24', glow: '#FF4D5A', bottle: '#2F6FD6' },
        studio_titanium: { frame: '#7A8390', shroud: '#464E59', steel: '#D0D9E2', accent: '#E07A2F', pad: '#323740', rubber: '#22262C', glow: '#FF9E2C', bottle: '#3B8C5A' },
        volt_obsidian: { frame: '#23272F', shroud: '#181B21', steel: '#AEB9C6', accent: '#9BE01E', pad: '#2A2F38', rubber: '#191C21', glow: '#B8FF2E', bottle: '#2B8FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        bikeL: frameLength * S,
        baseW: 0.56 * S,
        footH: 0.042 * S,
        baseBarY: 0.064 * S,
        baseBarH: 0.056 * S,
        baseBarD: 0.072 * S,
        frontBaseZ: frameLength * 0.41 * S,
        rearBaseZ: -frameLength * 0.42 * S,
        rFlywheel: 0.235 * S,
        flywheelW: 0.052 * S,
        flywheelY: 0.44 * S,
        flywheelZ: frameLength * 0.30 * S,
        crankY: 0.33 * S,
        crankZ: -frameLength * 0.07 * S,
        crankArmL: 0.165 * S,
        crankHalfW: 0.118 * S,
        seatCollarY: 0.68 * S,
        seatCollarZ: -frameLength * 0.25 * S,
        seatSlideMax: 0.14 * S,
        seatSlideInit: 0.055 * S,
        headTopY: 0.78 * S,
        headTopZ: frameLength * 0.21 * S,
        handleY: 1.02 * S,
        handleZ: frameLength * 0.25 * S,
        handleW: 0.44 * S,
        consoleW: 0.34 * S,
        consoleH: 0.22 * S,
        shroudX: -0.052 * S,
        smooth: roleProfile.smoothness || 2.55,
        bevelSeg: roleProfile.bevelSegments || 2
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matShroud = makeMat('mat_bike_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.52, metalness: 0.18, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_bike_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_bike_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.62
    });
    const matPad = makeMat('mat_bike_saddle', 'secondary_trim', {
        color: pal.pad, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBottle = makeMat('mat_bike_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.22, metalness: 0.04, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_bike_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B111A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3248';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#132234';
        ctx.fillRect(18, 18, w - 36, 44);
        ctx.fillStyle = '#E8F4FF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('VELOTRAX STUDIO PRO', 32, 48, 300);
        ctx.fillStyle = '#00E5FF';
        ctx.textAlign = 'right';
        ctx.fillText('LIVE 45:00', w - 32, 48, 130);
        // RPM arc dial
        ctx.strokeStyle = '#1F3A52';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(130, 186, 68, Math.PI * 0.78, Math.PI * 2.22);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(130, 186, 68, Math.PI * 0.78, Math.PI * 1.88);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('94', 130, 198, 96);
        ctx.fillStyle = '#8FB4D0';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('CADENCE RPM', 130, 232, 120);
        // Metric cards
        const cards = [
            { label: 'OUTPUT', val: '248 W', col: '#FF9E2C', y: 84 },
            { label: 'HEART RATE', val: '152 BPM', col: '#FF4D5A', y: 158 },
            { label: 'RESISTANCE', val: 'LVL 14', col: '#9BE01E', y: 232 }
        ];
        for (const c of cards) {
            ctx.fillStyle = '#132030';
            ctx.fillRect(240, c.y, 244, 60);
            ctx.fillStyle = c.col;
            ctx.fillRect(240, c.y, 8, 60);
            ctx.fillStyle = '#8AA8C0';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(c.label, 260, c.y + 22, 180);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText(c.val, 260, c.y + 50, 200);
        }
    }, {
        width: 512, height: 320, roughness: 0.12, metalness: 0.04, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matSideDecal = makeCanvasDecal('mat_bike_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(16, 46, w - 32, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('VELOTRAX X1', 20, 40, w - 40);
        ctx.fillStyle = '#A8B6C6';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('MAG-DRIVE COMMERCIAL SERIES', 20, 86, w - 40);
    }, { width: 384, height: 112, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_shroud) matByName.mat_bike_shroud.color.set(p.shroud);
        if (matByName.mat_bike_steel) matByName.mat_bike_steel.color.set(p.steel);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(a);
        if (matByName.mat_bike_bottle) matByName.mat_bike_bottle.color.set(p.bottle);
        if (matByName.mat_bike_glow) {
            matByName.mat_bike_glow.color.set(g);
            setDayEmissive(matByName.mat_bike_glow, g, 0.22);
            setNightEmissive(matByName.mat_bike_glow, g, 1.55);
        }
        if (matByName.mat_bike_screen) {
            setDayEmissive(matByName.mat_bike_screen, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_bike_screen, '#FFFFFF', 0.95);
        }
    });

    // ---- 1. Primary Base Stabilizers, Leveling Feet & Front Transport Casters ----
    const baseFront = markNamedPart(makeMesh('bike_base_front', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseBarH, L.baseBarD, 0.016 * S, L.bevelSeg, L.smooth)), matFrame));
    baseFront.position.set(0, L.baseBarY, L.frontBaseZ);
    const baseRear = markNamedPart(makeMesh('bike_base_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseBarH, L.baseBarD, 0.016 * S, L.bevelSeg, L.smooth)), matFrame));
    baseRear.position.set(0, L.baseBarY, L.rearBaseZ);
    animGroup.add(baseFront, baseRear);

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.016 * S], [0.022 * S, 0.026 * S], [0.016 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], lodSeg(12, 8));
    const casterGeo = makeLatheProfile([[0, -0.012 * S], [0.034 * S, -0.012 * S], [0.036 * S, -0.008 * S], [0.036 * S, 0.008 * S], [0.034 * S, 0.012 * S], [0, 0.012 * S]], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const fx = sx * (L.baseW * 0.5 - 0.052 * S);
        for (const [zTag, fz] of [['f', L.frontBaseZ], ['r', L.rearBaseZ]]) {
            const foot = makeMesh(`bike_foot_${sTag}_${zTag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
        }
        const capF = makeMesh(`bike_endcap_f_${sTag}`, makeRoundedBox(0.026 * S, L.baseBarH * 1.06, L.baseBarD * 1.06, 0.010 * S, 1, 2.5), matRubber);
        capF.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.baseBarY, L.frontBaseZ);
        const capR = makeMesh(`bike_endcap_r_${sTag}`, makeRoundedBox(0.026 * S, L.baseBarH * 1.06, L.baseBarD * 1.06, 0.010 * S, 1, 2.5), matRubber);
        capR.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.baseBarY, L.rearBaseZ);
        // Front transport caster wheel + steel bracket
        const casterX = sx * (L.baseW * 0.5 - 0.11 * S);
        const casterZ = L.frontBaseZ + L.baseBarD * 0.5 + 0.022 * S;
        const caster = makeMesh(`bike_caster_${sTag}`, casterGeo, matRubber);
        caster.rotation.z = -Math.PI * 0.5;
        caster.position.set(casterX, 0.044 * S, casterZ);
        const casterBrk = makeMesh(`bike_caster_bracket_${sTag}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.052 * S, 0.006 * S, 1, 2.5), matSteel);
        casterBrk.position.set(casterX, 0.052 * S, L.frontBaseZ + L.baseBarD * 0.42);
        animGroup.add(capF, capR, caster, casterBrk);
    }
    footGeo.dispose(); casterGeo.dispose();

    // ---- 2. Main Sculpted Frame, Gussets & Asymmetric Belt Drive Shroud ----
    const spineLen = L.frontBaseZ - L.rearBaseZ;
    const spineMidZ = (L.frontBaseZ + L.rearBaseZ) * 0.5;
    const spineMesh = markNamedPart(makeMesh('bike_frame_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, spineLen + 0.02 * S, 0.018 * S, L.bevelSeg, L.smooth)), matFrame));
    spineMesh.position.set(0, L.baseBarY + 0.028 * S, spineMidZ);
    animGroup.add(spineMesh);

    // Swept rear upright seat tube + angled front head tube + upper bridge
    makeStrutBetween('bike_seat_tube', [0, L.baseBarY + 0.04 * S, L.rearBaseZ + 0.18 * S], [0, L.seatCollarY, L.seatCollarZ], [0.036 * S, 0.032 * S], matFrame, { parent: animGroup, embed: 0.028 * S, radialSeg: 10 });
    makeStrutBetween('bike_head_tube', [0, L.baseBarY + 0.04 * S, L.frontBaseZ - 0.14 * S], [0, L.headTopY, L.headTopZ], [0.038 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.028 * S, radialSeg: 10 });
    makeStrutBetween('bike_top_bridge', [0, L.seatCollarY - 0.14 * S, L.seatCollarZ + 0.04 * S], [0, L.headTopY - 0.10 * S, L.headTopZ - 0.02 * S], [0.034 * S, 0.032 * S], matFrame, { parent: animGroup, embed: 0.028 * S, radialSeg: 10 });
    makeStrutBetween('bike_rear_stay', [0, L.baseBarY + 0.03 * S, L.rearBaseZ + 0.02 * S], [0, L.crankY + 0.02 * S, L.crankZ - 0.02 * S], [0.024 * S, 0.026 * S], matFrame, { parent: animGroup, embed: 0.024 * S, radialSeg: 8 });

    // Bolted gusset plates at front & rear spine junctions
    const gussetFrontPts = [
        [L.frontBaseZ - 0.02 * S, L.baseBarY + 0.04 * S],
        [L.frontBaseZ - 0.22 * S, L.baseBarY + 0.04 * S],
        [L.frontBaseZ - 0.16 * S, L.baseBarY + 0.19 * S]
    ];
    const gussetFront = makeMesh('bike_gusset_front', bakeConvexEdgeHighlight(makeBeveledExtrude(gussetFrontPts, 0.048 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S })), matShroud);
    const gussetRearPts = [
        [L.rearBaseZ + 0.03 * S, L.baseBarY + 0.04 * S],
        [L.rearBaseZ + 0.22 * S, L.baseBarY + 0.04 * S],
        [L.rearBaseZ + 0.16 * S, L.baseBarY + 0.18 * S]
    ];
    const gussetRear = makeMesh('bike_gusset_rear', bakeConvexEdgeHighlight(makeBeveledExtrude(gussetRearPts, 0.048 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S })), matShroud);
    animGroup.add(gussetFront, gussetRear);

    // Bottom bracket cast shell
    const bbGeo = makeLatheProfile([[0, -0.072 * S], [0.056 * S, -0.072 * S], [0.062 * S, -0.056 * S], [0.062 * S, 0.056 * S], [0.056 * S, 0.072 * S], [0, 0.072 * S]], lodSeg(14, 8));
    const bbShell = markNamedPart(makeMesh('bike_bottom_bracket', bbGeo, matShroud));
    bbShell.rotation.z = -Math.PI * 0.5;
    bbShell.position.set(0, L.crankY, L.crankZ);
    animGroup.add(bbShell);
    bbGeo.dispose();

    // Asymmetric sculpted Belt Drive Shroud on right (-X) side
    const shroudPts = [
        [L.crankZ - 0.11 * S, L.crankY - 0.075 * S],
        [L.flywheelZ - 0.04 * S, L.flywheelY - 0.068 * S],
        [L.flywheelZ + 0.04 * S, L.flywheelY - 0.020 * S],
        [L.flywheelZ + 0.02 * S, L.flywheelY + 0.064 * S],
        [L.crankZ - 0.06 * S, L.crankY + 0.105 * S],
        [L.crankZ - 0.125 * S, L.crankY + 0.035 * S]
    ];
    const beltShroud = markNamedPart(makeMesh('bike_belt_shroud', bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.022 * S })), matShroud));
    beltShroud.position.set(L.shroudX, 0, 0);
    animGroup.add(beltShroud);

    // Accent racing trim rib on belt shroud + brand stencil decal
    const shroudStripe = makeMesh('bike_shroud_accent', makeRoundedBox(0.012 * S, 0.022 * S, 0.28 * S, 0.004 * S, 1, 2.5), matAccent);
    shroudStripe.position.set(L.shroudX - 0.022 * S, (L.crankY + L.flywheelY) * 0.5 + 0.012 * S, (L.crankZ + L.flywheelZ) * 0.5 - 0.02 * S);
    shroudStripe.rotation.x = -0.24;
    animGroup.add(shroudStripe);

    mountSurfaceDecal('bike_brand_decal', beltShroud, matSideDecal, [0.24 * S, 0.072 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.02 * S, 0.015 * S]
    });

    // ---- 3. Twin Front Fork Blades, Brake Caliper & Articulated Flywheel (`flywheel_pivot`) ----
    const forkHalfX = 0.056 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`bike_fork_${tag}`, [sx * 0.026 * S, L.headTopY - 0.14 * S, L.headTopZ - 0.01 * S], [sx * forkHalfX, L.flywheelY, L.flywheelZ], [0.018 * S, 0.016 * S], matFrame, { parent: animGroup, embed: 0.022 * S, radialSeg: 8 });
        makeStrutBetween(`bike_fork_stay_${tag}`, [sx * 0.036 * S, L.baseBarY + 0.05 * S, L.frontBaseZ - 0.06 * S], [sx * forkHalfX, L.flywheelY, L.flywheelZ], [0.014 * S, 0.014 * S], matFrame, { parent: animGroup, embed: 0.020 * S, radialSeg: 8 });
    }

    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flywheelY, L.flywheelZ], {
        role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'x' }
    }));
    const hw = L.flywheelW * 0.5;
    const rF = L.rFlywheel;
    const fwRimGeo = makeLatheProfile([
        [0, -hw * 0.45], [rF * 0.80, -hw * 0.45], [rF * 0.84, -hw], [rF * 0.98, -hw], [rF, -hw * 0.82],
        [rF, hw * 0.82], [rF * 0.98, hw], [rF * 0.84, hw], [rF * 0.80, hw * 0.45], [0, hw * 0.45]
    ], lodSeg(24, 14));
    const fwRim = markNamedPart(makeMesh('bike_flywheel_rim', fwRimGeo, matSteel));
    fwRim.rotation.z = -Math.PI * 0.5;
    const fwAccentRingGeo = makeLatheProfile([
        [rF * 0.72, -hw * 0.62], [rF * 0.81, -hw * 0.62], [rF * 0.81, hw * 0.62], [rF * 0.72, hw * 0.62], [rF * 0.72, -hw * 0.62]
    ], lodSeg(20, 12));
    const fwAccentRing = makeMesh('bike_flywheel_accent_ring', fwAccentRingGeo, matAccent);
    fwAccentRing.rotation.z = -Math.PI * 0.5;
    const fwLedGeo = makeLatheProfile([
        [rF * 0.66, -hw * 0.68], [rF * 0.71, -hw * 0.68], [rF * 0.71, hw * 0.68], [rF * 0.66, hw * 0.68], [rF * 0.66, -hw * 0.68]
    ], lodSeg(20, 12));
    const fwLed = makeMesh('bike_flywheel_led_ring', fwLedGeo, matGlow, false);
    fwLed.rotation.z = -Math.PI * 0.5;
    const fwHubGeo = makeLatheProfile([[0, -forkHalfX - 0.012 * S], [0.036 * S, -forkHalfX - 0.012 * S], [0.044 * S, -hw * 0.7], [0.044 * S, hw * 0.7], [0.036 * S, forkHalfX + 0.012 * S], [0, forkHalfX + 0.012 * S]], lodSeg(12, 8));
    const fwHub = makeMesh('bike_flywheel_hub', fwHubGeo, matShroud);
    fwHub.rotation.z = -Math.PI * 0.5;
    flywheelPivot.add(fwRim, fwAccentRing, fwLed, fwHub);
    fwRimGeo.dispose(); fwAccentRingGeo.dispose(); fwLedGeo.dispose(); fwHubGeo.dispose();

    // Radial machined flywheel spokes
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const spoke = makeMesh(`bike_flywheel_spoke_${i}`, makeRoundedBox(L.flywheelW * 0.62, rF * 0.64, 0.024 * S, 0.005 * S, 1, 2.5), matShroud);
        spoke.position.set(0, Math.cos(ang) * rF * 0.36, Math.sin(ang) * rF * 0.36);
        spoke.rotation.x = ang;
        flywheelPivot.add(spoke);
    }

    // Magnetic brake caliper straddling flywheel top-rear
    const caliper = markNamedPart(makeMesh('bike_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(L.flywheelW + 0.042 * S, 0.064 * S, 0.095 * S, 0.010 * S, 2, 2.5)), matShroud));
    caliper.position.set(0, L.flywheelY + rF * 0.86, L.flywheelZ - rF * 0.44);
    caliper.rotation.x = -0.45;
    const caliperFin = makeMesh('bike_caliper_accent', makeRoundedBox(L.flywheelW + 0.050 * S, 0.018 * S, 0.052 * S, 0.004 * S, 1, 2.5), matAccent);
    caliperFin.position.set(0, L.flywheelY + rF * 0.92, L.flywheelZ - rF * 0.47);
    caliperFin.rotation.x = -0.45;
    animGroup.add(caliper, caliperFin);

    // ---- 4. Resistance Tension Lever (`lever_pivot`, mandatory hinge_mechanism node) ----
    const leverBaseY = L.headTopY - 0.14 * S;
    const leverBaseZ = L.headTopZ - 0.09 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, leverBaseY, leverBaseZ], {
        role: 'resistance_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.18, 0, 0] });
    const knobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.045 * S], [0.032 * S, 0.052 * S], [0.034 * S, 0.076 * S], [0.026 * S, 0.084 * S], [0, 0.084 * S]], lodSeg(14, 8));
    const tensionKnob = markNamedPart(makeMesh('bike_resistance_knob', knobGeo, matAccent));
    const leverPaddle = makeMesh('bike_resistance_paddle', makeRoundedBox(0.018 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.5), matSteel);
    leverPaddle.position.set(0, 0.036 * S, -0.028 * S);
    leverOff.add(tensionKnob, leverPaddle);
    knobGeo.dispose();

    // ---- 5. Articulated Crankset & Caged Pedals (`crank_pivot`) ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'crank_spin', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armDirY = sx > 0 ? 1 : -1;
        const armX = sx * L.crankHalfW;
        const arm = markNamedPart(makeMesh(`bike_crank_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.crankArmL + 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.5)), matSteel));
        arm.position.set(armX, armDirY * L.crankArmL * 0.5, 0);
        const axleJoin = makeStrutBetween(`bike_crank_spindle_${tag}`, [0, 0, 0], [armX, 0, 0], 0.015 * S, matSteel, { parent: crankPivot, embed: 0.008 * S, radialSeg: 8 });
        const pedalX = sx * (L.crankHalfW + 0.068 * S);
        const pedalY = armDirY * L.crankArmL;
        makeStrutBetween(`bike_pedal_shaft_${tag}`, [armX, pedalY, 0], [pedalX, pedalY, 0], 0.010 * S, matSteel, { parent: crankPivot, embed: 0.010 * S, radialSeg: 8 });
        const pedalBody = markNamedPart(makeMesh(`bike_pedal_${tag}`, makeRoundedBox(0.098 * S, 0.024 * S, 0.115 * S, 0.006 * S, 1, 2.5), matRubber));
        pedalBody.position.set(pedalX, pedalY, 0);
        const cagePts = [
            [pedalX - 0.036 * S, pedalY + 0.006 * S, -0.025 * S],
            [pedalX - 0.026 * S, pedalY + 0.056 * S, 0.015 * S],
            [pedalX, pedalY + 0.064 * S, 0.044 * S],
            [pedalX + 0.026 * S, pedalY + 0.056 * S, 0.015 * S],
            [pedalX + 0.036 * S, pedalY + 0.006 * S, -0.025 * S]
        ];
        const toeCage = makeMesh(`bike_pedal_cage_${tag}`, makeTaperedTube(cagePts, 0.0065 * S, 10, 6, { profile: 'strap', aspect: 1.8 }), matShroud);
        crankPivot.add(arm, axleJoin, pedalBody, toeCage);
    }

    // ---- 6. Sliding Seatpost (`seat_post_pivot`) & Sculpted Ergonomic Saddle ----
    const seatCollar = makeMesh('bike_seat_collar', makeRoundedBox(0.082 * S, 0.044 * S, 0.082 * S, 0.012 * S, 2, 2.5), matShroud);
    seatCollar.position.set(0, L.seatCollarY, L.seatCollarZ);
    const seatPin = makeMesh('bike_seat_lock_knob', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.034 * S], [0, 0.034 * S]], 10), matAccent);
    seatPin.rotation.x = -Math.PI * 0.5;
    seatPin.position.set(0, L.seatCollarY, L.seatCollarZ - 0.038 * S);
    animGroup.add(seatCollar, seatPin);

    const seatPostPivot = markNamedPart(mountPivotAtLocal('seat_post_pivot', animGroup, [0, L.seatCollarY, L.seatCollarZ], {
        role: 'seat_height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.seatSlideMax] }, defaultOpenRatio: L.seatSlideInit / L.seatSlideMax
    }));
    const seatPostOff = makeOffsetGroup(seatPostPivot, 'seat_post_offset', { pos: [0, L.seatSlideInit, 0] });
    const postStem = markNamedPart(makeMesh('bike_seat_post', makeRoundedBox(0.042 * S, 0.24 * S, 0.052 * S, 0.010 * S, 2, 2.5), matSteel));
    postStem.position.set(0, 0.08 * S, 0);
    const slideRail = makeMesh('bike_saddle_slider', makeRoundedBox(0.054 * S, 0.036 * S, 0.16 * S, 0.009 * S, 1, 2.5), matShroud);
    slideRail.position.set(0, 0.195 * S, 0.012 * S);
    const saddleRear = markNamedPart(makeMesh('bike_saddle_base', makeRoundedBox(0.185 * S, 0.054 * S, 0.175 * S, 0.024 * S, 3, 2.2, 0.90), matPad));
    saddleRear.position.set(0, 0.238 * S, -0.026 * S);
    const saddleNose = makeMesh('bike_saddle_nose', makeRoundedBox(0.072 * S, 0.044 * S, 0.135 * S, 0.020 * S, 2, 2.2, 0.82), matPad);
    saddleNose.position.set(0, 0.236 * S, 0.092 * S);
    const saddleStripe = makeMesh('bike_saddle_accent', makeRoundedBox(0.028 * S, 0.012 * S, 0.195 * S, 0.005 * S, 1, 2.5), matAccent);
    saddleStripe.position.set(0, 0.264 * S, 0.028 * S);
    seatPostOff.add(postStem, slideRail, saddleRear, saddleNose, saddleStripe);

    // ---- 7. Handlebar Stem, Bullhorn Multi-Grip Bars & Forearm Pads ----
    const headCollar = makeMesh('bike_head_collar', makeRoundedBox(0.086 * S, 0.046 * S, 0.086 * S, 0.012 * S, 2, 2.5), matShroud);
    headCollar.position.set(0, L.headTopY, L.headTopZ);
    animGroup.add(headCollar);

    makeStrutBetween('bike_handle_stem', [0, L.headTopY - 0.02 * S, L.headTopZ], [0, L.handleY - 0.02 * S, L.handleZ - 0.03 * S], [0.024 * S, 0.022 * S], matSteel, { parent: animGroup, embed: 0.020 * S, radialSeg: 10 });
    const stemClamp = makeMesh('bike_handle_clamp', makeRoundedBox(0.12 * S, 0.042 * S, 0.068 * S, 0.010 * S, 2, 2.5), matShroud);
    stemClamp.position.set(0, L.handleY - 0.015 * S, L.handleZ - 0.025 * S);
    animGroup.add(stemClamp);

    // Sculpted continuous multi-grip bullhorn handlebar loop
    const hwBar = L.handleW * 0.5;
    const barPts = [
        [-hwBar * 0.35, L.handleY + 0.038 * S, L.handleZ + 0.105 * S],
        [-hwBar * 0.92, L.handleY + 0.028 * S, L.handleZ + 0.095 * S],
        [-hwBar, L.handleY, L.handleZ - 0.020 * S],
        [-hwBar * 0.45, L.handleY - 0.012 * S, L.handleZ - 0.035 * S],
        [0, L.handleY - 0.014 * S, L.handleZ - 0.030 * S],
        [hwBar * 0.45, L.handleY - 0.012 * S, L.handleZ - 0.035 * S],
        [hwBar, L.handleY, L.handleZ - 0.020 * S],
        [hwBar * 0.92, L.handleY + 0.028 * S, L.handleZ + 0.095 * S],
        [hwBar * 0.35, L.handleY + 0.038 * S, L.handleZ + 0.105 * S]
    ];
    const handleBars = markNamedPart(makeMesh('bike_handlebars', makeTaperedTube(barPts, 0.0175 * S, lodSeg(26, 16), lodSeg(10, 6), { capEnds: true }), matRubber));
    animGroup.add(handleBars);

    // Forearm rest pads & chrome heart-rate grip collars
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPad = makeMesh(`bike_arm_pad_${tag}`, makeRoundedBox(0.088 * S, 0.026 * S, 0.115 * S, 0.011 * S, 2, 2.3), matPad);
        armPad.position.set(sx * (hwBar * 0.64), L.handleY + 0.018 * S, L.handleZ + 0.025 * S);
        const hrRing = makeMesh(`bike_hr_sensor_${tag}`, makeRoundedBox(0.022 * S, 0.040 * S, 0.044 * S, 0.008 * S, 1, 2.5), matSteel);
        hrRing.position.set(sx * (hwBar * 0.36), L.handleY + 0.038 * S, L.handleZ + 0.104 * S);
        animGroup.add(armPad, hrRing);
    }

    // ---- 8. Optional Telemetry Console Tablet (`hasConsoleTablet`) ----
    if (hasConsoleTablet) {
        const conY = L.handleY + 0.175 * S;
        const conZ = L.handleZ + 0.068 * S;
        makeStrutBetween('bike_console_arm', [0, L.handleY - 0.01 * S, L.handleZ - 0.01 * S], [0, conY - 0.04 * S, conZ + 0.01 * S], 0.015 * S, matSteel, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 });
        const conGroup = makeOffsetGroup(animGroup, 'bike_console_tilt', { rot: [-0.26, 0, 0], pos: [0, conY, conZ] });
        const conChassis = markNamedPart(makeMesh('bike_console_chassis', makeRecessedPanel(L.consoleW, L.consoleH, 0.024 * S, 0.016 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' }), matShroud));
        const conScreenBacking = makeMesh('bike_console_screen_plate', makeRoundedBox(L.consoleW - 0.036 * S, L.consoleH - 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.6), matRubber);
        conScreenBacking.position.set(0, 0, -0.006 * S);
        const conBackPlate = makeMesh('bike_console_backplate', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.78, L.consoleH * 0.68, 0.012 * S, 0.005 * S, 2, 2.5)), matSteel);
        conBackPlate.position.set(0, 0, 0.014 * S);
        const conLedBar = makeMesh('bike_console_status_led', makeRoundedBox(L.consoleW * 0.42, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        conLedBar.position.set(0, L.consoleH * 0.36, 0.016 * S);
        conGroup.add(conChassis, conScreenBacking, conBackPlate, conLedBar);
        mountSurfaceDecal('bike_console_hud_decal', conScreenBacking, matScreen, [L.consoleW - 0.042 * S, L.consoleH - 0.042 * S], {
            face: '-z', surfaceOffset: 0.0045, parent: conGroup
        });
    }

    // ---- 9. Optional Accessory Kit: Front Bottle Cage + Rear Twin Dumbbells (`hasAccessoryKit`) ----
    const cageX = 0.068 * S, cageY = L.headTopY - 0.16 * S, cageZ = L.headTopZ - 0.055 * S;
    if (hasAccessoryKit) {
        // Front water bottle cage + sport bottle
        const cageMount = makeMesh('bike_bottle_mount', makeRoundedBox(0.046 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.5), matShroud);
        cageMount.position.set(cageX - 0.032 * S, cageY, cageZ);
        const cageRing = makeMesh('bike_bottle_cage', makeRoundedBox(0.088 * S, 0.086 * S, 0.088 * S, 0.018 * S, 2, 2.4), matShroud);
        cageRing.position.set(cageX + 0.012 * S, cageY - 0.012 * S, cageZ);
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.018 * S], [0.038 * S, 0.135 * S],
            [0.032 * S, 0.152 * S], [0.036 * S, 0.168 * S], [0.026 * S, 0.184 * S], [0, 0.184 * S]
        ], lodSeg(12, 8));
        const bottle = markNamedPart(makeMesh('bike_water_bottle', bottleGeo, matBottle));
        bottle.position.set(cageX + 0.012 * S, cageY - 0.046 * S, cageZ);
        const capGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.024 * S], [0.010 * S, 0.028 * S], [0.009 * S, 0.042 * S], [0, 0.042 * S]], 10);
        const bottleCap = makeMesh('bike_bottle_cap', capGeo, matAccent);
        bottleCap.position.set(cageX + 0.012 * S, cageY + 0.134 * S, cageZ);
        animGroup.add(cageMount, cageRing, bottle, bottleCap);
        bottleGeo.dispose(); capGeo.dispose();

        // Rear dumbbell holster & twin studio dumbbells behind saddle rail
        const rackY = L.seatCollarY - 0.06 * S;
        const rackZ = L.seatCollarZ - 0.088 * S;
        const rackBridge = makeMesh('bike_dumbbell_rack', makeRoundedBox(0.24 * S, 0.036 * S, 0.074 * S, 0.009 * S, 2, 2.5), matShroud);
        rackBridge.position.set(0, rackY, rackZ);
        makeStrutBetween('bike_rack_brace', [0, L.seatCollarY - 0.06 * S, L.seatCollarZ], [0, rackY, rackZ + 0.01 * S], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
        animGroup.add(rackBridge);

        const hexBellGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.038 * S, 0.038 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]], 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const dbX = sx * 0.095 * S;
            const dbOff = makeOffsetGroup(animGroup, `bike_dumbbell_${tag}_group`, {
                rot: [0.18 + (rand() - 0.5) * 0.05, 0, sx * -0.10],
                pos: [dbX, rackY + 0.018 * S, rackZ - 0.016 * S]
            });
            const handle = makeMesh(`bike_db_handle_${tag}`, makeRoundedBox(0.022 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.5), matSteel);
            const bellTop = makeMesh(`bike_db_head_top_${tag}`, hexBellGeo, matRubber);
            bellTop.position.set(0, 0.056 * S, 0);
            const bellBot = makeMesh(`bike_db_head_bot_${tag}`, hexBellGeo, matRubber);
            bellBot.position.set(0, -0.098 * S, 0);
            const band = makeMesh(`bike_db_band_${tag}`, makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5), matAccent);
            dbOff.add(handle, bellTop, bellBot, band);
        }
        hexBellGeo.dispose();
    }

    // ---- 10. Structural Hardware Bolts ----
    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
    const boltPositions = [
        [0.050 * S, L.baseBarY + 0.03 * S, L.frontBaseZ - 0.02 * S],
        [-0.050 * S, L.baseBarY + 0.03 * S, L.frontBaseZ - 0.02 * S],
        [0.050 * S, L.baseBarY + 0.03 * S, L.rearBaseZ + 0.02 * S],
        [-0.050 * S, L.baseBarY + 0.03 * S, L.rearBaseZ + 0.02 * S]
    ];
    for (const [i, bp] of boltPositions.entries()) {
        const bolt = makeMesh(`bike_bolt_${i}`, boltGeo, matSteel, false);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(bp[0], bp[1], bp[2]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatPostOff, [0, 0.265 * S, 0.01 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('cup_slot', animGroup, [cageX + 0.012 * S, cageY + 0.02 * S, cageZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.handleY + 0.06 * S, L.handleZ + 0.04 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_bike_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}