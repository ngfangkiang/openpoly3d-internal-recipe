// Asset: stationary_spin_bike | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial indoor cycling ergometer with perimeter-weighted flywheel, belt shroud, adjustable posts & telemetry console.
// Rig: hinge_mechanism (lever_pivot + prismatic seat/handlebar posts + concentric flywheel/crank pivots)

export const meta = {
    id: 'stationary_spin_bike',
    name: 'Stationary Spin Bike',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_exercise', 'adjustable_seat', 'rotary_flywheel', 'resistance_lever'],
    sceneTags: ['gym', 'fitness', 'spin_bike', 'cardio', 'ergometer', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_crimson', options: ['carbon_crimson', 'studio_titanium', 'volt_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.07 },
        hasConsole: { type: 'boolean', group: 'structure', default: true },
        hasDumbbellRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.06 }
    },
    presets: {
        default_hero: { label: 'Carbon Crimson Pro', values: { colorway: 'carbon_crimson', accentColor: '', frameLength: 1.18, hasConsole: true, hasDumbbellRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Trainer', values: { colorway: 'studio_titanium', accentColor: '', frameLength: 1.04, hasConsole: false, hasDumbbellRack: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Studio Club Racer', values: { colorway: 'volt_obsidian', accentColor: '', frameLength: 1.32, hasConsole: true, hasDumbbellRack: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Spin Studio', values: { colorway: 'carbon_crimson', accentColor: '#00E5FF', frameLength: 1.18, hasConsole: true, hasDumbbellRack: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Endurance Weight Trainer', values: { colorway: 'studio_titanium', accentColor: '#FF9E2C', frameLength: 1.25, hasConsole: false, hasDumbbellRack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'commercial_treadmill', 'dumbbell_storage_rack', 'rowing_ergometer_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_crimson', 'studio_titanium', 'volt_obsidian'], 'carbon_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 1.04, 1.32, 1.18);
    const hasConsole = options.hasConsole !== undefined ? Boolean(options.hasConsole) : true;
    const hasDumbbellRack = options.hasDumbbellRack !== undefined ? Boolean(options.hasDumbbellRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasConsole, hasDumbbellRack, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_crimson: { frame: '#2B303A', shroud: '#1F232B', chrome: '#C6D0DA', accent: '#D63848', rubber: '#262930', saddle: '#32363F', glow: '#FF3B5C' },
        studio_titanium: { frame: '#5E6876', shroud: '#363C46', chrome: '#D4DCE4', accent: '#2F88E8', rubber: '#2B2E35', saddle: '#3B404A', glow: '#00E5FF' },
        volt_obsidian: { frame: '#23272F', shroud: '#181B21', chrome: '#B8C4D0', accent: '#C8E62E', rubber: '#22252B', saddle: '#2E323B', glow: '#B8FF2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = frameLength * 0.5 * S;
    const L = strictLayout({
        S,
        halfL,
        baseW: 0.56 * S,
        footH: 0.030 * S,
        stabBarY: 0.056 * S,
        stabFrontZ: halfL * 0.78,
        stabRearZ: -halfL * 0.78,
        spineY: 0.088 * S,
        bbY: 0.34 * S,
        bbZ: -0.05 * S,
        flyY: 0.42 * S,
        flyZ: halfL * 0.56,
        rFlywheel: 0.225 * S,
        flyW: 0.064 * S,
        headTopY: 0.72 * S,
        headTopZ: halfL * 0.62,
        seatCollarY: 0.66 * S,
        seatCollarZ: -halfL * 0.50,
        saddleY: 0.87 * S,
        saddleZ: -halfL * 0.58,
        barStemY: 0.94 * S,
        barStemZ: halfL * 0.66,
        crankLen: 0.165 * S,
        seatStroke: 0.14 * S,
        barStroke: 0.10 * S,
        rTube: 0.026 * S,
        rCaster: 0.032 * S,
        hasConsole,
        hasDumbbellRack
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.40,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matShroud = makeMat('mat_bike_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.58, metalness: 0.12, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlywheel = makeMat('mat_bike_flywheel', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_bike_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.32, metalness: 0.44, hdrMetalness: 0.74
    });
    const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSaddle = makeMat('mat_bike_saddle', 'cloth_accent', {
        color: pal.saddle, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matConsoleScreen = makeCanvasDecal('mat_bike_console_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#24344D';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#182436';
        ctx.fillRect(24, 24, w - 48, 52);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SPIN PRO · ZONE 4', 38, 59, w - 180);
        ctx.fillStyle = '#FF9E2C';
        ctx.textAlign = 'right';
        ctx.fillText('24:18', w - 38, 59, 120);

        const cards = [
            { label: 'CADENCE', val: '94 RPM', x: 24, col: '#00E5FF' },
            { label: 'OUTPUT', val: '268 W', x: 184, col: '#B8FF2C' },
            { label: 'RESIST', val: 'LVL 14', x: 344, col: '#FF5277' }
        ];
        for (const c of cards) {
            ctx.fillStyle = '#152030';
            ctx.fillRect(c.x, 92, 144, 118);
            ctx.fillStyle = '#8EA3BD';
            ctx.font = 'bold 18px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(c.label, c.x + 72, 122, 130);
            ctx.fillStyle = c.col;
            ctx.font = 'bold 30px sans-serif';
            ctx.fillText(c.val, c.x + 72, 174, 132);
        }

        const segColors = ['#2F6FD6', '#00C896', '#B8FF2C', '#FF9E2C', '#FF3B5C'];
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = segColors[i];
            ctx.fillRect(24 + i * 94, 228, 86, 26);
        }
        ctx.fillStyle = '#DCE8F5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('HR 154 BPM · 312 KCAL · 11.4 KM', 28, 290, w - 56);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_shroud) matByName.mat_bike_shroud.color.set(p.shroud);
        if (matByName.mat_bike_chrome) matByName.mat_bike_chrome.color.set(p.chrome);
        if (matByName.mat_bike_flywheel) matByName.mat_bike_flywheel.color.set(p.chrome);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(aHex);
        if (matByName.mat_bike_rubber) matByName.mat_bike_rubber.color.set(p.rubber);
        if (matByName.mat_bike_saddle) matByName.mat_bike_saddle.color.set(p.saddle);
        if (matByName.mat_bike_glow) {
            matByName.mat_bike_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bike_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_bike_glow, gHex, 1.45);
        }
        if (matByName.mat_bike_console_screen) {
            setDayEmissive(matByName.mat_bike_console_screen, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_bike_console_screen, '#FFFFFF', 1.15);
        }
    });

    // 1. Base Stabilizer Bars, Leveling Feet & Front Transport Casters
    const footGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.036 * S, 0.014 * S],
        [0.024 * S, 0.022 * S], [0.022 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    const endCapGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.4);

    for (const [tag, zPos] of [['front', L.stabFrontZ], ['rear', L.stabRearZ]]) {
        const bar = markNamedPart(makeMesh(
            `bike_stabilizer_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, 0.048 * S, 0.062 * S, 0.014 * S, 2, 2.55)),
            matFrame
        ));
        bar.position.set(0, L.stabBarY, zPos);
        animGroup.add(bar);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const fx = sx * (L.baseW * 0.5 - 0.045 * S);
            const foot = makeMesh(`bike_foot_${tag}_${side}`, footGeo, matRubber);
            foot.position.set(fx, 0, zPos);
            const cap = makeMesh(`bike_stab_cap_${tag}_${side}`, endCapGeo, matRubber);
            cap.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.stabBarY, zPos);
            animGroup.add(foot, cap);
        }
    }
    footGeo.dispose();
    endCapGeo.dispose();

    const casterGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCaster, -0.012 * S], [L.rCaster, 0.012 * S], [0, 0.012 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.baseW * 0.34);
        const caster = makeMesh(`bike_caster_${side}`, casterGeo, matRubber);
        caster.rotation.z = -Math.PI * 0.5;
        caster.position.set(cx, L.rCaster + 0.004 * S, L.stabFrontZ + 0.042 * S);
        const bracket = makeMesh(`bike_caster_bracket_${side}`, makeRoundedBox(0.036 * S, 0.038 * S, 0.044 * S, 0.006 * S, 1, 2.5), matChrome);
        bracket.position.set(cx, L.stabBarY - 0.008 * S, L.stabFrontZ + 0.026 * S);
        animGroup.add(caster, bracket);
    }
    casterGeo.dispose();

    // 2. Main Structural Frame Spine, Gussets, Forks & Tubes
    const spine = markNamedPart(makeMesh(
        'bike_main_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, L.stabFrontZ - L.stabRearZ + 0.02 * S, 0.014 * S, 2, 2.55)),
        matFrame
    ));
    spine.position.set(0, L.spineY, 0);
    animGroup.add(spine);

    const spineTrim = makeMesh('bike_spine_step_pad', makeRoundedBox(0.078 * S, 0.012 * S, (L.stabFrontZ - L.stabRearZ) * 0.44, 0.004 * S, 1, 2.5), matRubber);
    spineTrim.position.set(0, L.spineY + 0.030 * S, -0.04 * S);
    animGroup.add(spineTrim);

    // Down tube, seat tube, top tube & rear support stay
    makeStrutBetween('bike_down_tube', [0, L.bbY, L.bbZ], [0, L.headTopY - 0.05 * S, L.headTopZ], [L.rTube * 1.12, L.rTube * 1.04], matFrame, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('bike_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatCollarY, L.seatCollarZ], [L.rTube * 1.08, L.rTube * 1.02], matFrame, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('bike_top_tube', [0, L.seatCollarY - 0.08 * S, L.seatCollarZ + 0.03 * S], [0, L.headTopY - 0.06 * S, L.headTopZ - 0.02 * S], [L.rTube * 0.92, L.rTube * 0.96], matFrame, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('bike_rear_stay', [0, L.spineY, L.stabRearZ + 0.06 * S], [0, L.seatCollarY - 0.07 * S, L.seatCollarZ + 0.02 * S], L.rTube * 0.88, matFrame, { parent: animGroup, embed: 0.022 * S });
    makeStrutBetween('bike_bb_post', [0, L.spineY, L.bbZ], [0, L.bbY, L.bbZ], L.rTube * 1.18, matFrame, { parent: animGroup, embed: 0.024 * S });

    // Front twin fork blades bridging spine -> flywheel axle -> head tube
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const forkX = sx * (L.flyW * 0.5 + 0.022 * S);
        makeStrutBetween(`bike_fork_low_${side}`, [sx * 0.036 * S, L.spineY, L.stabFrontZ - 0.05 * S], [forkX, L.flyY, L.flyZ], 0.017 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`bike_fork_up_${side}`, [forkX, L.flyY, L.flyZ], [sx * 0.026 * S, L.headTopY - 0.04 * S, L.headTopZ], 0.019 * S, matFrame, { parent: animGroup, embed: 0.020 * S });
        const axleCap = makeMesh(`bike_axle_cap_${side}`, makeRoundedBox(0.018 * S, 0.042 * S, 0.042 * S, 0.007 * S, 1, 2.5), matChrome);
        axleCap.position.set(forkX + sx * 0.008 * S, L.flyY, L.flyZ);
        animGroup.add(axleCap);
    }

    // Head tube collar & seat tube collar
    const collarGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.056 * S], [0.032 * S, 0.062 * S], [0, 0.062 * S]
    ], 14);
    const headCollar = makeMesh('bike_head_collar', collarGeo, matAccent);
    headCollar.position.set(0, L.headTopY - 0.03 * S, L.headTopZ);
    headCollar.rotation.x = 0.22;
    const seatCollar = makeMesh('bike_seat_collar', collarGeo, matAccent);
    seatCollar.position.set(0, L.seatCollarY - 0.028 * S, L.seatCollarZ);
    seatCollar.rotation.x = -0.34;
    animGroup.add(headCollar, seatCollar);
    collarGeo.dispose();

    // Accent side LED status strips on down tube
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const ledStrip = makeMesh(`bike_frame_led_${side}`, makeRoundedBox(0.008 * S, 0.012 * S, 0.22 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sx * (L.rTube * 1.06), (L.bbY + L.headTopY) * 0.50, (L.bbZ + L.headTopZ) * 0.50);
        ledStrip.rotation.x = -0.68;
        animGroup.add(ledStrip);
    }

    // 3. Magnetic Resistance Knob / Emergency Brake Lever (lever_pivot)
    const leverY = (L.seatCollarY + L.headTopY) * 0.50 + 0.01 * S;
    const leverZ = L.flyZ - 0.16 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, leverY, leverZ], {
        role: 'resistance_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const leverStem = makeMesh('bike_resistance_stem', makeLatheProfile([
        [0, -0.025 * S], [0.011 * S, -0.025 * S], [0.011 * S, 0.048 * S], [0, 0.048 * S]
    ], 10), matChrome);
    const leverKnob = makeMesh('bike_resistance_knob', makeLatheProfile([
        [0, 0.042 * S], [0.028 * S, 0.046 * S], [0.032 * S, 0.068 * S],
        [0.026 * S, 0.082 * S], [0, 0.085 * S]
    ], 14), matAccent);
    leverPivot.add(leverStem, leverKnob);

    // 4. Concentric Heavy Perimeter-Weighted Flywheel (flywheel_pivot)
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'flywheel_spin', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 54, spinAxis: 'x' }
    }));
    const flyHalfW = L.flyW * 0.5;
    const flyGeo = makeLatheProfile([
        [0, -flyHalfW * 0.65],
        [L.rFlywheel * 0.26, -flyHalfW * 0.65],
        [L.rFlywheel * 0.30, -flyHalfW * 0.34],
        [L.rFlywheel * 0.78, -flyHalfW * 0.34],
        [L.rFlywheel * 0.84, -flyHalfW],
        [L.rFlywheel, -flyHalfW * 0.92],
        [L.rFlywheel, flyHalfW * 0.92],
        [L.rFlywheel * 0.84, flyHalfW],
        [L.rFlywheel * 0.78, flyHalfW * 0.34],
        [L.rFlywheel * 0.30, flyHalfW * 0.34],
        [L.rFlywheel * 0.26, flyHalfW * 0.65],
        [0, flyHalfW * 0.65]
    ], 28);
    const flyMesh = markNamedPart(makeMesh('bike_flywheel_disc', flyGeo, matFlywheel));
    flyMesh.rotation.z = -Math.PI * 0.5;
    flywheelPivot.add(flyMesh);
    flyGeo.dispose();

    const rimAccentGeo = makeLatheProfile([
        [L.rFlywheel * 0.82, -flyHalfW - 0.003 * S],
        [L.rFlywheel * 0.95, -flyHalfW - 0.003 * S],
        [L.rFlywheel * 0.95, -flyHalfW + 0.005 * S],
        [L.rFlywheel * 0.82, -flyHalfW + 0.005 * S]
    ], 24);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`bike_flywheel_ring_${sx > 0 ? 'l' : 'r'}`, rimAccentGeo, matAccent);
        ring.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        flywheelPivot.add(ring);
    }
    rimAccentGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const spoke = makeMesh(`bike_flywheel_spoke_${i}`, makeRoundedBox(L.flyW * 0.42, 0.022 * S, L.rFlywheel * 0.56, 0.004 * S, 1, 2.4), matShroud);
        const rMid = L.rFlywheel * 0.52;
        spoke.position.set(0, Math.sin(ang) * rMid, Math.cos(ang) * rMid);
        spoke.rotation.x = -ang;
        flywheelPivot.add(spoke);
    }

    // Flywheel upper sweat fender shroud
    const fenderPts = [];
    for (let i = 0; i <= 8; i++) {
        const a = -0.35 + (i / 8) * 1.65;
        const rF = L.rFlywheel + 0.026 * S;
        fenderPts.push([0, L.flyY + Math.sin(a) * rF, L.flyZ - Math.cos(a) * rF]);
    }
    const fender = markNamedPart(makeMesh('bike_flywheel_fender', makeTaperedTube(fenderPts, 0.024 * S, 16, 8, { profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0], widthHint: [1, 0, 0] }), matShroud));
    animGroup.add(fender);

    // 5. Enclosed Belt-Drive Chain Guard (Right Side -X)
    const dZ = L.flyZ - L.bbZ;
    const dY = L.flyY - L.bbY;
    const guardPts = [
        [-0.08 * S, -0.095 * S],
        [dZ + 0.06 * S, dY - 0.068 * S],
        [dZ + 0.09 * S, dY],
        [dZ + 0.05 * S, dY + 0.072 * S],
        [-0.06 * S, 0.098 * S],
        [-0.11 * S, 0.03 * S],
        [-0.11 * S, -0.04 * S]
    ];
    const beltGuardGeo = makeBeveledExtrude(guardPts, 0.036 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2 });
    const beltGuard = markNamedPart(makeMesh('bike_belt_guard', beltGuardGeo, matShroud));
    beltGuard.position.set(-0.048 * S, L.bbY, L.bbZ);
    animGroup.add(beltGuard);
    beltGuardGeo.dispose();

    const beltAccent = makeMesh('bike_belt_accent', makeRoundedBox(0.010 * S, 0.020 * S, dZ * 0.72, 0.004 * S, 1, 2.5), matAccent);
    beltAccent.position.set(-0.068 * S, (L.bbY + L.flyY) * 0.5, (L.bbZ + L.flyZ) * 0.5);
    beltAccent.rotation.x = -Math.atan2(dY, dZ);
    animGroup.add(beltAccent);

    // 6. Concentric Crankset & Caged SPD Pedals (crank_pivot)
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 32, spinAxis: 'x' }
    }));
    const bbHub = makeMesh('bike_bb_spindle', makeLatheProfile([
        [0, -0.095 * S], [0.024 * S, -0.095 * S], [0.024 * S, 0.095 * S], [0, 0.095 * S]
    ], 14), matChrome);
    bbHub.rotation.z = -Math.PI * 0.5;
    crankPivot.add(bbHub);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const armX = sx * 0.096 * S;
        const dirY = sx > 0 ? -1 : 1;
        const tipY = dirY * L.crankLen * 0.88;
        const tipZ = sx * L.crankLen * 0.46;

        makeStrutBetween(`bike_crank_arm_${side}`, [armX, 0, 0], [armX, tipY, tipZ], [0.016 * S, 0.013 * S], matChrome, { parent: crankPivot, embed: 0.010 * S });

        const pedalX = armX + sx * 0.056 * S;
        makeStrutBetween(`bike_pedal_axle_${side}`, [armX, tipY, tipZ], [pedalX, tipY, tipZ], 0.008 * S, matChrome, { parent: crankPivot, embed: 0.008 * S });

        const pedalBody = markNamedPart(makeMesh(`bike_pedal_${side}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.112 * S, 0.006 * S, 2, 2.5), matRubber));
        pedalBody.position.set(pedalX, tipY, tipZ);
        crankPivot.add(pedalBody);

        const cagePts = [
            [pedalX - 0.036 * S, tipY + 0.008 * S, tipZ + 0.015 * S],
            [pedalX - 0.032 * S, tipY + 0.054 * S, tipZ + 0.050 * S],
            [pedalX, tipY + 0.062 * S, tipZ + 0.064 * S],
            [pedalX + 0.032 * S, tipY + 0.054 * S, tipZ + 0.050 * S],
            [pedalX + 0.036 * S, tipY + 0.008 * S, tipZ + 0.015 * S]
        ];
        const toeCage = makeMesh(`bike_pedal_cage_${side}`, makeTaperedTube(cagePts, 0.0065 * S, 12, 6, { profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] }), matAccent);
        crankPivot.add(toeCage);
    }

    // 7. Height-Adjustable Seat Post (prismatic_slide) & Sculpted Racing Saddle
    const seatPostPivot = markNamedPart(mountPivotAtLocal('seat_post_pivot', animGroup, [0, L.seatCollarY, L.seatCollarZ], {
        role: 'seat_adjust', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.seatStroke] }, defaultOpenRatio: 0.35
    }));
    const seatOff = makeOffsetGroup(seatPostPivot, 'seat_post_offset', { pos: [0, L.seatStroke * 0.35, 0] });
    const postRiseY = L.saddleY - L.seatCollarY - L.seatStroke * 0.35;
    const postShiftZ = L.saddleZ - L.seatCollarZ;

    makeStrutBetween('bike_seat_post_chrome', [0, -0.05 * S, 0.015 * S], [0, postRiseY - 0.03 * S, postShiftZ], 0.018 * S, matChrome, { parent: seatOff, embed: 0.016 * S });

    const seatSlider = makeMesh('bike_seat_slider', makeRoundedBox(0.044 * S, 0.032 * S, 0.135 * S, 0.008 * S, 2, 2.5), matChrome);
    seatSlider.position.set(0, postRiseY - 0.032 * S, postShiftZ + 0.01 * S);
    const saddleRear = markNamedPart(makeMesh('bike_saddle_rear', makeRoundedBox(0.175 * S, 0.044 * S, 0.145 * S, 0.018 * S, 3, 2.25), matSaddle));
    saddleRear.position.set(0, postRiseY + 0.008 * S, postShiftZ - 0.035 * S);
    const saddleNose = makeMesh('bike_saddle_nose', makeRoundedBox(0.068 * S, 0.036 * S, 0.145 * S, 0.014 * S, 2, 2.3), matSaddle);
    saddleNose.position.set(0, postRiseY + 0.006 * S, postShiftZ + 0.062 * S);
    const saddleStripe = makeMesh('bike_saddle_stripe', makeRoundedBox(0.022 * S, 0.012 * S, 0.18 * S, 0.004 * S, 1, 2.4), matAccent);
    saddleStripe.position.set(0, postRiseY + 0.026 * S, postShiftZ + 0.01 * S);
    seatOff.add(seatSlider, saddleRear, saddleNose, saddleStripe);

    // Quick-release adjustment knob on seat collar
    const qrKnob = makeMesh('bike_seat_qr_knob', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.020 * S, 0.022 * S], [0.014 * S, 0.034 * S], [0, 0.034 * S]
    ], 10), matAccent);
    qrKnob.position.set(0, L.seatCollarY - 0.01 * S, L.seatCollarZ - 0.036 * S);
    qrKnob.rotation.x = -Math.PI * 0.5;
    animGroup.add(qrKnob);

    // 8. Handlebar Stem (prismatic_slide) & Multi-Grip Bullhorn Handlebars
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_post_pivot', animGroup, [0, L.headTopY, L.headTopZ], {
        role: 'handlebar_adjust', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.barStroke] }, defaultOpenRatio: 0.30
    }));
    const barOff = makeOffsetGroup(handlebarPivot, 'handlebar_post_offset', { pos: [0, L.barStroke * 0.30, 0] });
    const barLocalY = L.barStemY - L.headTopY - L.barStroke * 0.30;
    const barLocalZ = L.barStemZ - L.headTopZ;

    makeStrutBetween('bike_bar_stem_chrome', [0, -0.05 * S, -0.01 * S], [0, barLocalY, barLocalZ], 0.019 * S, matChrome, { parent: barOff, embed: 0.016 * S });

    const barClamp = makeMesh('bike_bar_clamp', makeRoundedBox(0.095 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.5), matShroud);
    barClamp.position.set(0, barLocalY, barLocalZ);
    barOff.add(barClamp);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const hornPts = [
            [sx * 0.03 * S, barLocalY, barLocalZ],
            [sx * 0.21 * S, barLocalY + 0.008 * S, barLocalZ - 0.015 * S],
            [sx * 0.24 * S, barLocalY + 0.032 * S, barLocalZ + 0.085 * S],
            [sx * 0.16 * S, barLocalY + 0.068 * S, barLocalZ + 0.175 * S],
            [sx * 0.065 * S, barLocalY + 0.072 * S, barLocalZ + 0.185 * S]
        ];
        const horn = markNamedPart(makeMesh(`bike_handlebar_${side}`, makeTaperedTube(hornPts, 0.017 * S, 18, 10, { capEnds: true }), matRubber));
        const gripAccent = makeMesh(`bike_grip_ring_${side}`, makeRoundedBox(0.022 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.4), matAccent);
        gripAccent.position.set(sx * 0.14 * S, barLocalY + 0.004 * S, barLocalZ - 0.008 * S);
        barOff.add(horn, gripAccent);
    }

    // Water bottle cage mounted on down tube
    const cageZ = (L.bbZ + L.headTopZ) * 0.42;
    const cageY = (L.bbY + L.headTopY) * 0.42 + 0.032 * S;
    const bottleCage = makeMesh('bike_bottle_cage', makeRecessedPanel(0.086 * S, 0.125 * S, 0.082 * S, 0.010 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }), matShroud);
    bottleCage.position.set(0, cageY, cageZ);
    bottleCage.rotation.x = -0.68;
    animGroup.add(bottleCage);

    // 9. Optional Telemetry Console & Tablet Lip (hasConsole)
    if (hasConsole) {
        const consolePivot = markNamedPart(mountPivotAtLocal('console_tilt_pivot', barOff, [0, barLocalY + 0.068 * S, barLocalZ + 0.145 * S], {
            role: 'console_tilt', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-25, 25] }
        }));
        makeStrutBetween('bike_console_neck', [0, barLocalY + 0.012 * S, barLocalZ + 0.01 * S], [0, barLocalY + 0.068 * S, barLocalZ + 0.145 * S], 0.015 * S, matShroud, { parent: barOff, embed: 0.014 * S });

        const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.42, 0, 0] });
        const consoleW = 0.255 * S, consoleH = 0.170 * S, consoleD = 0.032 * S;
        const consoleHousing = markNamedPart(makeMesh(
            'bike_console_housing',
            makeRecessedPanel(consoleW, consoleH, consoleD, 0.014 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }),
            matShroud
        ));
        consoleHousing.position.set(0, consoleH * 0.42, 0);
        consoleOff.add(consoleHousing);

        mountSurfaceDecal('bike_console_screen_decal', consoleHousing, matConsoleScreen, [consoleW - 0.032 * S, consoleH - 0.032 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.0025 * S, parent: consoleOff
        });

        const frontBadge = makeMesh('bike_console_front_led', makeRoundedBox(consoleW * 0.56, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        frontBadge.position.set(0, consoleH * 0.48, consoleD * 0.5 + 0.004 * S);
        const tabletLip = makeMesh('bike_console_tablet_lip', makeRoundedBox(consoleW * 0.72, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5), matAccent);
        tabletLip.position.set(0, -0.006 * S, -consoleD * 0.5 - 0.010 * S);
        consoleOff.add(frontBadge, tabletLip);
    }

    // 10. Optional Rear Dumbbell Rack + Sculpted Hex Dumbbells & Aero Pads (hasDumbbellRack)
    if (hasDumbbellRack) {
        const rackY = L.seatCollarY - 0.10 * S;
        const rackZ = L.seatCollarZ - 0.075 * S;
        const rackBar = markNamedPart(makeMesh('bike_dumbbell_rack_bar', makeRoundedBox(0.24 * S, 0.028 * S, 0.068 * S, 0.008 * S, 2, 2.5), matShroud));
        rackBar.position.set(0, rackY, rackZ);
        animGroup.add(rackBar);
        makeStrutBetween('bike_rack_mount', [0, L.seatCollarY - 0.09 * S, L.seatCollarZ + 0.01 * S], [0, rackY, rackZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

        const hexPts = [];
        const rHex = 0.034 * S;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            hexPts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
        }
        const hexHeadGeo = makeFaceted(makeBeveledExtrude(hexPts, 0.032 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
        const handleGeo = makeLatheProfile([[0, -0.055 * S], [0.012 * S, -0.055 * S], [0.012 * S, 0.055 * S], [0, 0.055 * S]], 10);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const dx = sx * 0.088 * S;
            const cradle = makeMesh(`bike_db_cradle_${side}`, makeRoundedBox(0.054 * S, 0.044 * S, 0.064 * S, 0.008 * S, 1, 2.5), matAccent);
            cradle.position.set(dx, rackY + 0.018 * S, rackZ);
            const dbHandle = makeMesh(`bike_dumbbell_handle_${side}`, handleGeo, matChrome);
            dbHandle.position.set(dx, rackY + 0.042 * S, rackZ);
            const dbTop = makeMesh(`bike_dumbbell_top_${side}`, hexHeadGeo, matRubber);
            dbTop.position.set(dx, rackY + 0.104 * S, rackZ);
            const dbBot = makeMesh(`bike_dumbbell_bot_${side}`, hexHeadGeo, matRubber);
            dbBot.position.set(dx, rackY - 0.022 * S, rackZ);
            animGroup.add(cradle, dbHandle, dbTop, dbBot);

            const aeroPad = makeMesh(`bike_aero_pad_${side}`, makeRoundedBox(0.072 * S, 0.022 * S, 0.095 * S, 0.009 * S, 2, 2.3), matSaddle);
            aeroPad.position.set(sx * 0.135 * S, barLocalY + 0.026 * S, barLocalZ + 0.015 * S);
            barOff.add(aeroPad);
        }
        hexHeadGeo.dispose();
        handleGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('seat_point', seatOff, [0, postRiseY + 0.032 * S, postShiftZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('cup_slot', animGroup, [0, cageY + 0.02 * S, cageZ], [-0.68, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_spin_bike_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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