// Asset: elliptical_cross_trainer | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial Front-Drive Elliptical Cross-Trainer with articulated flywheel, swinging multi-grip handlebars, sliding foot pedals, and 512px telemetry console.

export const meta = {
    id: 'elliptical_cross_trainer',
    name: 'Elliptical Cross-Trainer',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_machine', 'articulated_stride', 'fitness_console', 'bottle_holder'],
    sceneTags: ['elliptical', 'gym', 'fitness', 'cardio', 'equipment', 'workout', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_obsidian', options: ['pro_obsidian', 'studio_arctic', 'cardio_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strideLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.48, max: 1.92, step: 0.08 },
        hasTabletMount: { type: 'boolean', group: 'structure', default: true },
        stridePhase: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Gym Obsidian', values: { colorway: 'pro_obsidian', accentColor: '', strideLength: 1.68, hasTabletMount: true, stridePhase: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Arctic', values: { colorway: 'studio_arctic', accentColor: '', strideLength: 1.48, hasTabletMount: false, stridePhase: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Commercial Crimson Pro', values: { colorway: 'cardio_crimson', accentColor: '', strideLength: 1.92, hasTabletMount: true, stridePhase: 0.50, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Cardio', values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', strideLength: 1.76, hasTabletMount: true, stridePhase: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Trainer', values: { colorway: 'studio_arctic', accentColor: '#FF9E2C', strideLength: 1.60, hasTabletMount: false, stridePhase: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['commercial_treadmill', 'dumbbell_storage_rack', 'adjustable_weight_bench', 'stationary_spin_bike'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_obsidian', 'studio_arctic', 'cardio_crimson'], 'pro_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strideLength = clamp(options.strideLength, 1.48, 1.92, 1.68);
    const hasTabletMount = options.hasTabletMount !== undefined ? Boolean(options.hasTabletMount) : true;
    const stridePhase = clamp(options.stridePhase, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, strideLength, hasTabletMount, stridePhase, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_obsidian: { body: '#2C323B', trim: '#4A5362', steel: '#B8C4D0', rubber: '#22262C', glow: '#00E5FF', stripe: '#3B82F6' },
        studio_arctic: { body: '#DCE3EC', trim: '#7A8699', steel: '#AEB9C6', rubber: '#2B3038', glow: '#FF9E2C', stripe: '#2F6FD6' },
        cardio_crimson: { body: '#B8323F', trim: '#343A44', steel: '#C2CDD8', rubber: '#1F2329', glow: '#FF9E2C', stripe: '#E54856' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const machL = strideLength * S;
    const machW = 0.68 * S;
    const flyZ = -machL * 0.27;
    const flyY = 0.34 * S;
    const rearFootZ = -machL * 0.43;
    const frontFootZ = machL * 0.44;
    const railX = 0.165 * S;
    const railY = 0.145 * S;
    const railH = 0.056 * S;
    const railTopY = railY + railH * 0.5;
    const pedalBaseZ = machL * 0.14;
    const pedalStroke = 0.16 * S;
    const armPivotX = 0.235 * S;
    const armPivotY = 1.04 * S;
    const armPivotZ = flyZ + 0.04 * S;
    const consolePivotY = 1.34 * S;
    const consolePivotZ = flyZ - 0.03 * S;
    const rFlywheel = 0.215 * S;
    const rCrankPin = 0.115 * S;
    const rTube = 0.022 * S;
    const rRoller = 0.024 * S;
    const rWheel = 0.036 * S;

    const L = strictLayout({
        S, machL, machW, flyZ, flyY, rearFootZ, frontFootZ,
        railX, railY, railH, railTopY, pedalBaseZ, pedalStroke,
        armPivotX, armPivotY, armPivotZ, consolePivotY, consolePivotZ,
        rFlywheel, rCrankPin, rTube, rRoller, rWheel,
        footH: 0.032 * S, stabH: 0.058 * S, stabD: 0.072 * S,
        shroudW: 0.24 * S, consoleW: 0.42 * S, consoleH: 0.29 * S, consoleD: 0.078 * S,
        pedalW: 0.165 * S, pedalL: 0.38 * S, pedalH: 0.044 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_ellip_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ellip_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_ellip_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.38, metalness: 0.12
    });
    const matSteel = makeMat('mat_ellip_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_ellip_dark_metal', 'metal_hardware', {
        color: '#363D47', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRubber = makeMat('mat_ellip_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_ellip_grip', 'secondary_trim', {
        color: '#1E2228', roughness: 0.80, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_ellip_glass', 'glass_clear', {
        color: '#9ADAF8', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ellip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHud = makeCanvasDecal('mat_ellip_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B121B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3348';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#132436';
        ctx.fillRect(22, 22, w - 44, 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CARDIO PRO X-900', 36, 54, 260);
        ctx.fillStyle = '#8FAEC9';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('LVL 12', w - 118, 53, 92);

        const bars = [0.28, 0.42, 0.56, 0.72, 0.86, 0.94, 0.82, 0.68, 0.78, 0.90, 0.64, 0.48];
        const barBaseY = 205;
        const barW = 24;
        const gap = 11;
        const startX = 34;
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 108);
            ctx.fillStyle = i <= 6 ? glowHex : '#233B52';
            ctx.fillRect(startX + i * (barW + gap), barBaseY - bh, barW, bh);
        }

        ctx.fillStyle = '#101E2D';
        ctx.fillRect(22, 222, w - 44, 76);
        const metrics = [
            { lbl: 'TIME', val: '24:15', x: 36 },
            { lbl: 'BPM', val: '142', x: 162 },
            { lbl: 'WATTS', val: '185', x: 274 },
            { lbl: 'DIST KM', val: '4.82', x: 386 }
        ];
        for (const m of metrics) {
            ctx.fillStyle = '#7E9BB5';
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText(m.lbl, m.x, 246, 104);
            ctx.fillStyle = '#F2F7FC';
            ctx.font = 'bold 30px monospace';
            ctx.fillText(m.val, m.x, 282, 108);
        }
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matRearBadge = makeCanvasDecal('mat_ellip_rear_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A2029';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#9BA7B6';
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('PRO-STRIDE 900', 22, 46, w - 44);
        ctx.fillStyle = '#9BA7B6';
        ctx.font = '16px monospace';
        ctx.fillText('MAX LOAD: 160 KG', 22, 76, w - 44);
        ctx.fillText('240V ~ 50/60HZ', 22, 102, w - 44);
    }, { width: 256, height: 128, transparent: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ellip_body) matByName.mat_ellip_body.color.set(p.body);
        if (matByName.mat_ellip_trim) matByName.mat_ellip_trim.color.set(p.trim);
        if (matByName.mat_ellip_stripe) matByName.mat_ellip_stripe.color.set(p.stripe);
        if (matByName.mat_ellip_steel) matByName.mat_ellip_steel.color.set(p.steel);
        if (matByName.mat_ellip_rubber) matByName.mat_ellip_rubber.color.set(p.rubber);
        if (matByName.mat_ellip_glow) {
            matByName.mat_ellip_glow.color.set(g);
            setDayEmissive(matByName.mat_ellip_glow, g, 0.35);
            setNightEmissive(matByName.mat_ellip_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('elliptical_base_group');
    animGroup.add(baseGroup);

    const stabY = L.footH + L.stabH * 0.5 - 0.008 * S;
    const rearStab = markNamedPart(makeMesh('stabilizer_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.machW, L.stabH, L.stabD, 0.016 * S, 2, L.smooth)), matBody));
    rearStab.position.set(0, stabY, L.rearFootZ);
    const frontStab = markNamedPart(makeMesh('stabilizer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.machW * 0.94, L.stabH, L.stabD, 0.016 * S, 2, L.smooth)), matBody));
    frontStab.position.set(0, stabY, L.frontFootZ);
    const spineLen = L.frontFootZ - L.rearFootZ;
    const centerSpine = markNamedPart(makeMesh('frame_center_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, spineLen, 0.016 * S, 2, L.smooth)), matBody));
    centerSpine.position.set(0, stabY + 0.014 * S, (L.rearFootZ + L.frontFootZ) * 0.5);
    baseGroup.add(rearStab, frontStab, centerSpine);

    const footPadGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.014 * S], [0.026 * S, L.footH], [0, L.footH]], 12);
    const endCapGeo = makeRoundedBox(0.036 * S, L.stabH + 0.014 * S, L.stabD + 0.014 * S, 0.014 * S, 2, 2.4);
    for (const [zPos, halfSpan, prefix] of [[L.rearFootZ, L.machW * 0.5, 'rear'], [L.frontFootZ, L.machW * 0.47, 'front']]) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pad = makeMesh(`level_foot_${prefix}_${tag}`, footPadGeo, matRubber);
            pad.position.set(sgn * (halfSpan - 0.055 * S), 0, zPos);
            const cap = makeMesh(`stab_cap_${prefix}_${tag}`, endCapGeo, matRubber);
            cap.position.set(sgn * (halfSpan + 0.004 * S), stabY, zPos);
            baseGroup.add(pad, cap);
        }
    }
    footPadGeo.dispose();
    endCapGeo.dispose();

    const wheelGeo = makeLatheProfile([[0, -0.014 * S], [L.rWheel, -0.014 * S], [L.rWheel, 0.014 * S], [0, 0.014 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.machW * 0.34);
        const bracket = makeMesh(`transport_bracket_${tag}`, makeRoundedBox(0.042 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        bracket.position.set(wx, stabY, L.rearFootZ - L.stabD * 0.5 - 0.016 * S);
        const roller = makeMesh(`transport_wheel_${tag}`, wheelGeo, matRubber);
        roller.rotation.z = Math.PI * 0.5;
        roller.position.set(wx, L.rWheel + 0.006 * S, L.rearFootZ - L.stabD * 0.5 - 0.036 * S);
        baseGroup.add(bracket, roller);
    }
    wheelGeo.dispose();

    const railLen = L.frontFootZ - L.flyZ + 0.04 * S;
    const railMidZ = (L.frontFootZ + L.flyZ) * 0.5 + 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;
        const rail = markNamedPart(makeMesh(`slide_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.railH, railLen, 0.010 * S, 2, 2.5)), matSteel));
        rail.position.set(rx, L.railY, railMidZ);
        const trackTop = makeMesh(`slide_track_inlay_${tag}`, makeRoundedBox(0.028 * S, 0.010 * S, railLen - 0.06 * S, 0.004 * S, 1, 2.6), matDarkMetal);
        trackTop.position.set(rx, L.railTopY + 0.003 * S, railMidZ);
        const railStop = makeMesh(`rail_bumper_${tag}`, makeRoundedBox(0.064 * S, L.railH + 0.016 * S, 0.038 * S, 0.012 * S, 2, 2.3), matRubber);
        railStop.position.set(rx, L.railY + 0.004 * S, L.frontFootZ + 0.024 * S);
        baseGroup.add(rail, trackTop, railStop);

        makeStrutBetween(`rail_front_post_${tag}`, [rx, stabY, L.frontFootZ], [rx, L.railY, L.frontFootZ - 0.02 * S], 0.022 * S, matBody, { parent: baseGroup, embed: 0.015 * S });
        makeStrutBetween(`rail_mid_brace_${tag}`, [0, stabY + 0.018 * S, railMidZ], [rx, L.railY - 0.01 * S, railMidZ], 0.016 * S, matDarkMetal, { parent: baseGroup, embed: 0.015 * S });
    }

    const shroudPts = [
        [-0.26 * S, -0.22 * S], [0.24 * S, -0.22 * S], [0.34 * S, -0.10 * S],
        [0.28 * S, 0.14 * S], [0.10 * S, 0.27 * S], [-0.12 * S, 0.26 * S],
        [-0.27 * S, 0.14 * S], [-0.30 * S, -0.06 * S]
    ];
    const shroudGeo = makeBeveledExtrude(shroudPts, L.shroudW, 0.022 * S, { axis: 'x', cornerRadius: 0.065 * S, cornerSegments: 4, bevelSegments: 2 });
    const shroudMesh = markNamedPart(makeMesh('flywheel_shroud', bakeConvexEdgeHighlight(shroudGeo), matBody));
    shroudMesh.position.set(0, L.flyY, L.flyZ);
    baseGroup.add(shroudMesh);

    const shroudTopCap = makeMesh('shroud_accent_stripe', makeRoundedBox(L.shroudW * 0.56, 0.026 * S, 0.42 * S, 0.010 * S, 2, 2.4), matStripe);
    shroudTopCap.position.set(0, L.flyY + 0.255 * S, L.flyZ + 0.01 * S);
    baseGroup.add(shroudTopCap);

    const rearLouvers = markNamedPart(makeMesh('shroud_rear_louvers', makeRecessedPanel(L.shroudW * 0.72, 0.22 * S, 0.036 * S, 0.020 * S, 0.016 * S, 0.006 * S), matTrim));
    rearLouvers.rotation.y = Math.PI;
    rearLouvers.position.set(0, L.flyY - 0.01 * S, L.flyZ - 0.295 * S);
    baseGroup.add(rearLouvers);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowlFace = sgn > 0 ? '+x' : '-x';
        const sideCowl = makeMesh(`shroud_side_cowl_${tag}`, makeRecessedPanel(0.032 * S, 0.30 * S, 0.36 * S, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: cowlFace }), matTrim);
        sideCowl.position.set(sgn * (L.shroudW * 0.5 + 0.012 * S), L.flyY, L.flyZ + 0.01 * S);
        baseGroup.add(sideCowl);

        const ringGeo = makeLatheProfile([[L.rFlywheel * 0.74, -0.008 * S], [L.rFlywheel * 0.86, -0.008 * S], [L.rFlywheel * 0.86, 0.008 * S], [L.rFlywheel * 0.74, 0.008 * S], [L.rFlywheel * 0.74, -0.008 * S]], 20);
        const glowRing = makeMesh(`flywheel_led_ring_${tag}`, ringGeo, matGlow, false);
        glowRing.rotation.z = Math.PI * 0.5;
        glowRing.position.set(sgn * (L.shroudW * 0.5 + 0.028 * S), L.flyY, L.flyZ);
        baseGroup.add(glowRing);
        ringGeo.dispose();
    }

    const phaseRad = stridePhase * Math.PI * 2;
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'rotary_flywheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'x' }
    }));
    const flywheelOff = makeOffsetGroup(flywheelPivot, 'flywheel_phase_offset', { rot: [phaseRad, 0, 0] });

    const discGeo = makeLatheProfile([[0, -L.shroudW * 0.52], [L.rFlywheel * 0.72, -L.shroudW * 0.52], [L.rFlywheel * 0.72, L.shroudW * 0.52], [0, L.shroudW * 0.52]], 20);
    const discMesh = makeMesh('flywheel_inertia_disc', discGeo, matDarkMetal);
    discMesh.rotation.z = Math.PI * 0.5;
    flywheelOff.add(discMesh);
    discGeo.dispose();

    const hubCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.052 * S, 0.028 * S], [0.036 * S, 0.038 * S], [0, 0.038 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hubX = sgn * (L.shroudW * 0.5 + 0.022 * S);
        const cap = makeMesh(`crank_hub_${tag}`, hubCapGeo, matSteel);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(hubX, 0, 0);
        flywheelOff.add(cap);

        const crankDir = sgn > 0 ? 1 : -1;
        const pinY = crankDir * L.rCrankPin;
        makeStrutBetween(`crank_arm_${tag}`, [hubX + sgn * 0.026 * S, 0, 0], [hubX + sgn * 0.026 * S, pinY, 0], 0.018 * S, matSteel, { parent: flywheelOff, embed: 0.012 * S });
        const pinMesh = makeMesh(`crank_pin_${tag}`, makeRoundedBox(0.042 * S, 0.034 * S, 0.034 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        pinMesh.position.set(hubX + sgn * 0.040 * S, pinY, 0);
        flywheelOff.add(pinMesh);
    }
    hubCapGeo.dispose();

    const mastGroup = makeGroup('elliptical_mast_group');
    animGroup.add(mastGroup);

    const mastPts = [
        [0, L.flyY + 0.16 * S, L.flyZ + 0.04 * S],
        [0, L.flyY + 0.44 * S, L.flyZ + 0.06 * S],
        [0, L.armPivotY, L.armPivotZ],
        [0, L.consolePivotY - 0.02 * S, L.consolePivotZ]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.068 * S, 0.056 * S, 0.048 * S, 0.044 * S], 14, 12, { profile: 'rect', aspect: 1.35, squareness: 0.72 });
    const mastMesh = markNamedPart(makeMesh('upright_mast', bakeConvexEdgeHighlight(mastGeo), matBody));
    const mastCollar = makeMesh('mast_base_collar', makeRoundedBox(0.17 * S, 0.08 * S, 0.19 * S, 0.018 * S, 2, 2.4), matTrim);
    mastCollar.position.set(0, L.flyY + 0.24 * S, L.flyZ + 0.045 * S);
    const mastCableCover = makeMesh('mast_rear_cable_channel', makeRoundedBox(0.052 * S, 0.72 * S, 0.026 * S, 0.008 * S, 1, 2.5), matTrim);
    mastCableCover.position.set(0, L.flyY + 0.62 * S, L.flyZ - 0.018 * S);
    mastCableCover.rotation.x = 0.06;
    mastGroup.add(mastMesh, mastCollar, mastCableCover);

    const pivotAxleGeo = makeLatheProfile([[0, -L.armPivotX - 0.025 * S], [0.036 * S, -L.armPivotX - 0.025 * S], [0.036 * S, L.armPivotX + 0.025 * S], [0, L.armPivotX + 0.025 * S]], 14);
    const pivotAxle = makeMesh('handlebar_cross_axle', pivotAxleGeo, matSteel);
    pivotAxle.rotation.z = Math.PI * 0.5;
    pivotAxle.position.set(0, L.armPivotY, L.armPivotZ);
    mastGroup.add(pivotAxle);
    pivotAxleGeo.dispose();

    const pulseY = L.armPivotY + 0.05 * S;
    const pulseZ = L.armPivotZ + 0.05 * S;
    const pulseBarPts = [
        [-0.145 * S, pulseY + 0.04 * S, pulseZ + 0.20 * S],
        [-0.135 * S, pulseY + 0.01 * S, pulseZ + 0.09 * S],
        [-0.065 * S, pulseY, pulseZ + 0.01 * S],
        [0.065 * S, pulseY, pulseZ + 0.01 * S],
        [0.135 * S, pulseY + 0.01 * S, pulseZ + 0.09 * S],
        [0.145 * S, pulseY + 0.04 * S, pulseZ + 0.20 * S]
    ];
    const pulseBar = markNamedPart(makeMesh('pulse_bullhorn_bar', makeTaperedTube(pulseBarPts, 0.017 * S, 18, 10), matDarkMetal));
    mastGroup.add(pulseBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripPts = [
            [sgn * 0.138 * S, pulseY + 0.016 * S, pulseZ + 0.11 * S],
            [sgn * 0.145 * S, pulseY + 0.038 * S, pulseZ + 0.195 * S]
        ];
        const sensor = makeMesh(`pulse_sensor_plate_${tag}`, makeTaperedTube(gripPts, 0.021 * S, 6, 10), matSteel);
        mastGroup.add(sensor);
    }

    const cageY = L.flyY + 0.52 * S;
    const cageZ = L.flyZ + 0.135 * S;
    const bottleMount = makeMesh('bottle_holder_bracket', makeRoundedBox(0.055 * S, 0.11 * S, 0.055 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    bottleMount.position.set(0, cageY, cageZ - 0.042 * S);
    const bottleCage = markNamedPart(makeMesh('bottle_holder_cage', makeRecessedPanel(0.105 * S, 0.135 * S, 0.105 * S, 0.014 * S, 0.115 * S, 0.008 * S, { upAxis: '+y' }), matTrim));
    bottleCage.position.set(0, cageY, cageZ + 0.012 * S);
    mastGroup.add(bottleMount, bottleCage);

    const armSwingRad = Math.sin(phaseRad) * 0.26;
    const pedalOffL = Math.sin(phaseRad) * L.pedalStroke;
    const pedalOffR = -pedalOffL;
    let pedalLOff = null;
    let pedalROff = null;

    const rollerGeo = makeLatheProfile([[0, -0.026 * S], [L.rRoller, -0.026 * S], [L.rRoller, 0.026 * S], [0, 0.026 * S]], 12);
    const armBossGeo = makeLatheProfile([[0, -0.028 * S], [0.042 * S, -0.028 * S], [0.042 * S, 0.028 * S], [0, 0.028 * S]], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swing = sgn > 0 ? armSwingRad : -armSwingRad;
        const slideZ = sgn > 0 ? pedalOffL : pedalOffR;

        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, animGroup, [sgn * L.armPivotX, L.armPivotY, L.armPivotZ], {
            role: 'handlebar_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-28, 28] }
        }));
        const armOff = makeOffsetGroup(armPivot, `arm_${tag}_swing_offset`, { rot: [swing, 0, 0] });

        const boss = makeMesh(`arm_boss_${tag}`, armBossGeo, matTrim);
        boss.rotation.z = Math.PI * 0.5;
        armOff.add(boss);

        const upperPts = [
            [sgn * 0.012 * S, 0, 0],
            [sgn * 0.055 * S, 0.18 * S, 0.02 * S],
            [sgn * 0.072 * S, 0.36 * S, 0.09 * S],
            [sgn * 0.052 * S, 0.50 * S, 0.13 * S]
        ];
        const upperTube = markNamedPart(makeMesh(`handlebar_upper_${tag}`, makeTaperedTube(upperPts, L.rTube, 14, 10), matSteel));
        const gripPts = [
            [sgn * 0.068 * S, 0.31 * S, 0.07 * S],
            [sgn * 0.064 * S, 0.42 * S, 0.11 * S],
            [sgn * 0.050 * S, 0.515 * S, 0.135 * S]
        ];
        const gripSleeve = makeMesh(`handlebar_grip_${tag}`, makeTaperedTube(gripPts, L.rTube + 0.006 * S, 10, 10), matGrip);
        const lowerPts = [
            [sgn * 0.008 * S, 0, 0],
            [sgn * 0.008 * S, -0.34 * S, 0.01 * S],
            [sgn * 0.004 * S, -0.64 * S, 0.02 * S]
        ];
        const lowerTube = makeMesh(`handlebar_lower_${tag}`, makeTaperedTube(lowerPts, L.rTube * 0.92, 10, 10), matBody);
        const clevis = makeMesh(`arm_clevis_${tag}`, makeRoundedBox(0.044 * S, 0.052 * S, 0.052 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        clevis.position.set(sgn * 0.004 * S, -0.64 * S, 0.02 * S);
        armOff.add(upperTube, gripSleeve, lowerTube, clevis);

        const pedalPivot = markNamedPart(mountPivotAtLocal(`pedal_${tag}_pivot`, animGroup, [sgn * L.railX, L.railTopY, L.pedalBaseZ], {
            role: 'pedal_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.pedalStroke, L.pedalStroke] }, defaultOpenRatio: stridePhase
        }));
        const pOff = makeOffsetGroup(pedalPivot, `pedal_${tag}_slide_offset`, { pos: [0, 0, slideZ] });
        if (sgn > 0) pedalLOff = pOff;
        else pedalROff = pOff;

        const rFront = makeMesh(`pedal_roller_f_${tag}`, rollerGeo, matRubber);
        rFront.rotation.z = Math.PI * 0.5;
        rFront.position.set(0, L.rRoller - 0.002 * S, 0.10 * S);
        const rRear = makeMesh(`pedal_roller_b_${tag}`, rollerGeo, matRubber);
        rRear.rotation.z = Math.PI * 0.5;
        rRear.position.set(0, L.rRoller - 0.002 * S, -0.10 * S);

        const carriage = makeMesh(`pedal_carriage_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, L.pedalL * 0.84, 0.008 * S, 2, 2.4)), matDarkMetal);
        carriage.position.set(0, L.rRoller + 0.022 * S, 0);
        const footplate = markNamedPart(makeMesh(`pedal_footplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalL, 0.014 * S, 2, 2.3)), matRubber));
        footplate.position.set(0, L.rRoller + 0.052 * S, 0);
        const toeGuard = makeMesh(`pedal_toe_guard_${tag}`, makeRoundedBox(L.pedalW + 0.010 * S, 0.054 * S, 0.034 * S, 0.010 * S, 2, 2.3), matTrim);
        toeGuard.position.set(0, L.rRoller + 0.072 * S, -L.pedalL * 0.5 + 0.014 * S);
        const sideLip = makeMesh(`pedal_side_lip_${tag}`, makeRoundedBox(0.020 * S, 0.040 * S, L.pedalL * 0.78, 0.006 * S, 1, 2.4), matStripe);
        sideLip.position.set(sgn * (L.pedalW * 0.5 - 0.008 * S), L.rRoller + 0.068 * S, 0);
        pOff.add(rFront, rRear, carriage, footplate, toeGuard, sideLip);

        const armEndLocal = new THREE.Vector3(sgn * 0.004 * S, -0.64 * S, 0.02 * S);
        armEndLocal.applyAxisAngle(new THREE.Vector3(1, 0, 0), swing);
        const armWorld = [
            sgn * L.armPivotX + armEndLocal.x,
            L.armPivotY + armEndLocal.y,
            L.armPivotZ + armEndLocal.z
        ];
        const pedalLinkWorld = [
            sgn * L.railX,
            L.railTopY + L.rRoller + 0.024 * S,
            L.pedalBaseZ + slideZ - L.pedalL * 0.40
        ];
        makeStrutBetween(`stride_linkage_${tag}`, armWorld, pedalLinkWorld, 0.017 * S, matSteel, { parent: animGroup, embed: 0.018 * S });

        const crankDir = sgn > 0 ? 1 : -1;
        const pinLocal = new THREE.Vector3(sgn * (L.shroudW * 0.5 + 0.058 * S), crankDir * L.rCrankPin, 0);
        pinLocal.applyAxisAngle(new THREE.Vector3(1, 0, 0), phaseRad);
        const pinWorld = [pinLocal.x, L.flyY + pinLocal.y, L.flyZ + pinLocal.z];
        const linkMidWorld = [
            (armWorld[0] + pedalLinkWorld[0]) * 0.5,
            (armWorld[1] + pedalLinkWorld[1]) * 0.5,
            (armWorld[2] + pedalLinkWorld[2]) * 0.5
        ];
        makeStrutBetween(`crank_tie_rod_${tag}`, pinWorld, linkMidWorld, 0.014 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });
    }
    rollerGeo.dispose();
    armBossGeo.dispose();

    const consolePivot = markNamedPart(mountPivotAtLocal('console_tilt_pivot', animGroup, [0, L.consolePivotY, L.consolePivotZ], {
        role: 'console_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-18, 18] }
    }));
    const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.42, 0, 0] });

    const consoleBody = markNamedPart(makeMesh('console_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.022 * S, 2, L.smooth)), matBody));
    consoleBody.position.set(0, 0.08 * S, 0.02 * S);
    consoleOff.add(consoleBody);

    const screenBezel = makeMesh('console_screen_bezel', makeRecessedPanel(L.consoleW * 0.84, L.consoleH * 0.62, 0.028 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    screenBezel.position.set(0, 0.115 * S, 0.02 * S + L.consoleD * 0.5 + 0.004 * S);
    consoleOff.add(screenBezel);

    mountSurfaceDecal('console_hud_screen', screenBezel, matHud, [L.consoleW * 0.72, L.consoleH * 0.48], {
        face: '+z', insideRecess: true, recessDepth: 0.013 * S, surfaceOffset: 0.0045 * S
    });

    const screenGlass = makeMesh('console_screen_glass', makeRoundedBox(L.consoleW * 0.74, L.consoleH * 0.50, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, 0.115 * S, 0.02 * S + L.consoleD * 0.5 + 0.018 * S);
    consoleOff.add(screenGlass);

    const btnDeck = makeMesh('console_button_deck', makeRoundedBox(L.consoleW * 0.82, 0.056 * S, 0.022 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    btnDeck.position.set(0, -0.008 * S, 0.02 * S + L.consoleD * 0.5 + 0.004 * S);
    const startBtn = makeMesh('console_start_btn', makeRoundedBox(0.068 * S, 0.028 * S, 0.016 * S, 0.006 * S, 1, 2.4), matGlow, false);
    startBtn.position.set(0, -0.008 * S, 0.02 * S + L.consoleD * 0.5 + 0.016 * S);
    consoleOff.add(btnDeck, startBtn);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rocker = makeMesh(`console_rocker_${tag}`, makeRoundedBox(0.056 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.4), matSteel);
        rocker.position.set(sgn * 0.11 * S, -0.008 * S, 0.02 * S + L.consoleD * 0.5 + 0.014 * S);
        consoleOff.add(rocker);
    }

    const consoleBackVent = makeMesh('console_rear_vent', makeRecessedPanel(L.consoleW * 0.68, L.consoleH * 0.44, 0.026 * S, 0.016 * S, 0.012 * S, 0.006 * S), matTrim);
    consoleBackVent.rotation.y = Math.PI;
    consoleBackVent.position.set(0, 0.095 * S, 0.02 * S - L.consoleD * 0.5 - 0.004 * S);
    consoleOff.add(consoleBackVent);

    mountSurfaceDecal('console_rear_spec_plate', consoleBody, matRearBadge, [0.16 * S, 0.08 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.085 * S]
    });

    if (hasTabletMount) {
        const shelfW = L.consoleW * 0.72;
        const tabletLedge = markNamedPart(makeMesh('tablet_mount_ledge', bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.022 * S, 0.058 * S, 0.008 * S, 2, 2.4)), matSteel));
        tabletLedge.position.set(0, 0.228 * S, 0.042 * S);
        const tabletLip = makeMesh('tablet_mount_lip', makeRoundedBox(shelfW, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.4), matRubber);
        tabletLip.position.set(0, 0.244 * S, 0.066 * S);
        const fanPod = makeMesh('console_cooling_fan', makeRecessedPanel(0.11 * S, 0.044 * S, 0.024 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matTrim);
        fanPod.position.set(0, -0.058 * S, 0.02 * S + L.consoleD * 0.5 + 0.004 * S);
        consoleOff.add(tabletLedge, tabletLip, fanPod);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clip = makeMesh(`tablet_clamp_${tag}`, makeRoundedBox(0.024 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.4), matRubber);
            clip.position.set(sgn * (shelfW * 0.34), 0.258 * S, 0.026 * S);
            consoleOff.add(clip);
        }

        const towelY = L.consolePivotY - 0.16 * S;
        const towelZ = L.consolePivotZ - 0.105 * S;
        makeStrutBetween('towel_bar_rail', [-0.15 * S, towelY, towelZ], [0.15 * S, towelY, towelZ], 0.011 * S, matSteel, { parent: mastGroup, embed: 0.010 * S });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`towel_bar_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.028 * S, towelY, L.consolePivotZ - 0.02 * S], [sgn * 0.135 * S, towelY, towelZ], 0.010 * S, matDarkMetal, { parent: mastGroup, embed: 0.012 * S });
        }
    }

    addSocket('cup_slot', animGroup, [0, cageY + 0.02 * S, cageZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', consoleOff, [0, hasTabletMount ? 0.248 * S : 0.228 * S, 0.044 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.railTopY + L.rRoller + 0.075 * S, L.pedalBaseZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('foot_ik_l', pedalLOff, [0, L.rRoller + 0.076 * S, 0], [0, Math.PI, 0], { accepts: ['character_foot_ik'] });
    addSocket('foot_ik_r', pedalROff, [0, L.rRoller + 0.076 * S, 0], [0, Math.PI, 0], { accepts: ['character_foot_ik'] });

    addAutoCollider(baseGroup, { name: 'col_elliptical_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([mastGroup, consolePivot], { name: 'col_elliptical_mast', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}