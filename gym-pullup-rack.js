// Asset: gym_pullup_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gym_pullup_rack',
    name: 'Gym Pull-Up Rack',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pullup_station', 'dip_station', 'weight_storage', 'adjustable_height'],
    sceneTags: ['gym', 'fitness', 'pullup', 'rack', 'power_tower', 'calisthenics', 'industrial_heavy_hazard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_volt', 'cobalt_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 2.18, min: 1.95, max: 2.35, step: 0.10 },
        hasDipStation: { type: 'boolean', group: 'structure', default: true },
        hasWeightPegs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Pro Power Tower', values: { colorway: 'obsidian_crimson', accentColor: '', rackHeight: 2.18, hasDipStation: true, hasWeightPegs: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Pull-Up Frame', values: { colorway: 'cobalt_steel', accentColor: '', rackHeight: 1.95, hasDipStation: false, hasWeightPegs: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Folded Tower', values: { colorway: 'titanium_volt', accentColor: '', rackHeight: 2.35, hasDipStation: true, hasWeightPegs: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Gym Session', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', rackHeight: 2.18, hasDipStation: true, hasWeightPegs: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Weighted Calisthenics Rig', values: { colorway: 'titanium_volt', accentColor: '#FF9E2C', rackHeight: 2.05, hasDipStation: false, hasWeightPegs: true, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['gym_weight_bench', 'gym_dumbbell_rack', 'gym_squat_cage', 'gym_kettlebell_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_volt', 'cobalt_steel'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 1.95, 2.35, 2.18);
    const hasDipStation = options.hasDipStation !== undefined ? Boolean(options.hasDipStation) : true;
    const hasWeightPegs = options.hasWeightPegs !== undefined ? Boolean(options.hasWeightPegs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rackHeight, hasDipStation, hasWeightPegs, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2E333B', steel: '#B8C4D0', accent: '#C93B4B', rubber: '#22262C', pad: '#363B44', glow: '#FF4757' },
        titanium_volt: { frame: '#4A5260', steel: '#CFD8E3', accent: '#D4A24C', rubber: '#242930', pad: '#2E343D', glow: '#B8FF2C' },
        cobalt_steel: { frame: '#2A384C', steel: '#C2CDD8', accent: '#2F6FD6', rubber: '#20242A', pad: '#2A313C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        halfW: 0.48,
        baseLen: 1.12,
        runnerW: 0.072,
        runnerH: 0.070,
        footH: 0.030,
        postW: 0.068,
        postD: 0.068,
        postZ: -0.14,
        rackH: rackHeight,
        barSlideMax: 0.14,
        midBarY: 1.02,
        dipPivotY: 1.22,
        dipArmLen: 0.50,
        dipFoldMaxDeg: 78,
        rBar: 0.017,
        rGrip: 0.023,
        rPeg: 0.024,
        rPlateLg: 0.19,
        rPlateSm: 0.145,
        rBolt: 0.009
    });

    const sm = roleProfile.smoothness || 2.55;
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.70, weathering: 'subtle' });
    const matSteel = makeMat('mat_rack_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matAccent = makeMat('mat_rack_accent', 'secondary_trim', { color: pal.accent, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78 });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matPad = makeMat('mat_rack_pad', 'cloth_accent', { color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_rack_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_rack_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('REP COUNTER', 28, 52, w * 0.48);
        ctx.textAlign = 'right';
        ctx.fillText('TIMER', w - 28, 52, w * 0.36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('24', 32, 152, w * 0.35);
        ctx.fillStyle = glowHex;
        ctx.textAlign = 'right';
        ctx.fillText('01:45', w - 28, 152, w * 0.52);
        ctx.fillStyle = '#253040';
        ctx.fillRect(28, 184, w - 56, 26);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 184, (w - 56) * 0.72, 26);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
    });

    const matBrandDecal = makeCanvasDecal('mat_rack_brand_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1C2128';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('APEX TOWER', w * 0.5, 80, w - 40);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PRO CALISTHENICS · MAX 250KG', w * 0.5, 118, w - 40);
    }, { width: 512, height: 140, transparent: false, roughness: 0.32, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
        if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accent);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_rack_pad) matByName.mat_rack_pad.color.set(p.pad);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.24);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
        if (matByName.mat_rack_console_ui) {
            setDayEmissive(matByName.mat_rack_console_ui, '#FFFFFF', 0.32);
            setNightEmissive(matByName.mat_rack_console_ui, '#FFFFFF', 1.30);
        }
    });

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.010], [L.rBolt * 0.72, 0.014], [0, 0.014]], 6);
    const gripGeo = makeLatheProfile([
        [0, -0.075], [L.rGrip * 0.92, -0.075], [L.rGrip, -0.062],
        [L.rGrip, 0.062], [L.rGrip * 0.92, 0.075], [0, 0.075]
    ], 12);

    // 1. Base H-Frame, Anti-Slip Feet, Push-Up Handles & Rear Cross-Stretcher
    const runnerY = L.footH + L.runnerH * 0.5 - 0.008;
    const baseGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.16, 0], [0.16, 0.032], [0.036, 0.17], [0, 0.17]
    ], 0.014, 0.003, { axis: 'x', cornerRadius: 0.008 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfW;

        const runner = markNamedPart(makeMesh(`rack_base_runner_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, L.baseLen, 0.014, 2, sm)), matFrame));
        runner.position.set(rx, runnerY, 0);
        animGroup.add(runner);

        for (const sz of [-1, 1]) {
            const ftag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`rack_foot_pad_${ftag}`, makeRoundedBox(L.runnerW + 0.026, L.footH, 0.145, 0.010, 2, 2.4), matRubber);
            foot.position.set(rx, L.footH * 0.5, sz * (L.baseLen * 0.5 - 0.055));
            animGroup.add(foot);

            const cap = makeMesh(`rack_runner_cap_${ftag}`, makeRoundedBox(L.runnerW + 0.008, L.runnerH + 0.008, 0.022, 0.006, 1, 2.6), matAccent);
            cap.position.set(rx, runnerY, sz * (L.baseLen * 0.5 + 0.002));
            animGroup.add(cap);
        }

        // Front floor push-up handles
        const puZ = L.baseLen * 0.5 - 0.16;
        const puRiser = makeMesh(`rack_pushup_riser_${tag}`, makeRoundedBox(0.036, 0.105, 0.044, 0.008, 1, 2.5), matFrame);
        puRiser.position.set(rx, runnerY + L.runnerH * 0.5 + 0.040, puZ);
        const puBar = makeMesh(`rack_pushup_grip_${tag}`, gripGeo, matRubber);
        puBar.rotation.z = Math.PI * 0.5;
        puBar.position.set(rx - sgn * 0.035, runnerY + L.runnerH * 0.5 + 0.095, puZ);
        const puCap = makeMesh(`rack_pushup_cap_${tag}`, makeRoundedBox(0.024, 0.048, 0.048, 0.008, 1, 2.5), matAccent);
        puCap.position.set(rx - sgn * 0.112, runnerY + L.runnerH * 0.5 + 0.095, puZ);
        animGroup.add(puRiser, puBar, puCap);

        // Main vertical upright
        const postH = L.rackH - 0.22;
        const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012, 2, sm)), matFrame));
        upright.position.set(rx, runnerY + postH * 0.5, L.postZ);
        animGroup.add(upright);

        // Accent vertical trim collar & LED status strip on front-outer edge
        const collar = makeMesh(`rack_upright_collar_${tag}`, makeRoundedBox(L.postW + 0.014, 0.065, L.postD + 0.014, 0.008, 1, 2.6), matAccent);
        collar.position.set(rx, runnerY + postH - 0.03, L.postZ);
        const ledStrip = makeMesh(`rack_led_strip_${tag}`, makeRoundedBox(0.010, 0.28, 0.012, 0.004, 1, 2.5), matGlow, false);
        ledStrip.position.set(rx + sgn * (L.postW * 0.5 + 0.003), L.rackH * 0.72, L.postZ + 0.012);
        animGroup.add(collar, ledStrip);

        // Front & rear diagonal stabilizer struts
        makeStrutBetween(`rack_rear_brace_${tag}`, [rx, runnerY + 0.015, -L.baseLen * 0.5 + 0.12], [rx, 0.68, L.postZ], 0.022, matFrame, { parent: animGroup, embed: 0.020 });
        makeStrutBetween(`rack_front_brace_${tag}`, [rx, runnerY + 0.015, 0.24], [rx, 0.44, L.postZ], 0.020, matFrame, { parent: animGroup, embed: 0.020 });

        // Bolted side gusset plates
        const gusset = makeMesh(`rack_base_gusset_${tag}`, baseGussetGeo, matAccent);
        gusset.position.set(rx + sgn * (L.postW * 0.5 + 0.004), runnerY + L.runnerH * 0.5 - 0.010, L.postZ + L.postD * 0.5 - 0.010);
        animGroup.add(gusset);

        for (const bz of [-0.02, 0.08]) {
            const bolt = makeMesh(`rack_base_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.rotation.z = -sgn * Math.PI * 0.5;
            bolt.position.set(rx + sgn * (L.postW * 0.5 + 0.011), runnerY + 0.045, L.postZ + bz);
            animGroup.add(bolt);
        }
    }
    baseGussetGeo.dispose();

    // Rear cross-stretcher & step-up assist bar
    const rearCross = markNamedPart(makeMesh('rack_base_cross_rear', makeRoundedBox(L.halfW * 2 - L.runnerW + 0.03, L.runnerH - 0.012, 0.062, 0.010, 2, sm), matFrame));
    rearCross.position.set(0, runnerY, -L.baseLen * 0.5 + 0.14);
    const stepBar = makeMesh('rack_rear_step_bar', makeRoundedBox(L.halfW * 2 - L.postW + 0.02, 0.038, 0.042, 0.010, 2, 2.5), matSteel);
    stepBar.position.set(0, 0.34, -0.34);
    const stepGrip = makeMesh('rack_rear_step_pad', makeRoundedBox(0.36, 0.044, 0.048, 0.008, 1, 2.5), matRubber);
    stepGrip.position.set(0, 0.34, -0.34);
    animGroup.add(rearCross, stepBar, stepGrip);

    // Mid-height crossbeam with recessed rear industrial backplate (Back 3/4 detail)
    const midCross = markNamedPart(makeMesh('rack_mid_crossbeam', makeRoundedBox(L.halfW * 2 - L.postW + 0.03, 0.11, 0.056, 0.010, 2, sm), matFrame));
    midCross.position.set(0, L.midBarY, L.postZ);
    const rearPanel = makeMesh('rack_rear_service_panel', makeRecessedPanel(L.halfW * 1.42, 0.16, 0.034, 0.020, 0.014, 0.005, { upAxis: '-z' }), matAccent);
    rearPanel.position.set(0, L.midBarY, L.postZ - 0.032);
    const rearSpine = makeMesh('rack_rear_spine', makeRoundedBox(0.088, 0.52, 0.044, 0.010, 2, sm), matFrame);
    rearSpine.position.set(0, L.midBarY + 0.30, L.postZ - 0.012);
    animGroup.add(midCross, rearPanel, rearSpine);

    // 2. Telescopic Pull-Up Bar Assembly (Prismatic Slide Joint)
    const barBaseY = L.rackH - 0.16;
    const pullupPivot = markNamedPart(mountPivotAtLocal('pullup_bar_pivot', animGroup, [0, barBaseY, L.postZ], {
        role: 'height_adjust_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.barSlideMax] }, defaultOpenRatio: openAmount
    }));
    const pullupOff = makeOffsetGroup(pullupPivot, 'pullup_bar_offset', { pos: [0, openAmount * L.barSlideMax, 0] });

    const topGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.15, 0], [0.15, 0.032], [0.032, 0.15], [0, 0.15]
    ], 0.014, 0.003, { axis: 'z', cornerRadius: 0.008 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.halfW;
        // Inner telescopic sleeve extending well inside outer upright
        const sleeve = makeMesh(`rack_tele_sleeve_${tag}`, makeRoundedBox(L.postW - 0.014, 0.34, L.postD - 0.014, 0.008, 2, 2.5), matSteel);
        sleeve.position.set(sx, -0.08, 0);
        // Lock pin knob on outer face
        const lockPin = makeMesh(`rack_height_pin_${tag}`, boltGeo, matAccent);
        lockPin.rotation.z = -sgn * Math.PI * 0.5;
        lockPin.scale.set(1.6, 1.8, 1.6);
        lockPin.position.set(sx + sgn * (L.postW * 0.5 - 0.002), -0.02, 0);
        // Top corner gusset
        const tg = makeMesh(`rack_top_gusset_${tag}`, topGussetGeo, matAccent);
        tg.position.set(sx - sgn * 0.032, 0.06, 0);
        if (sgn > 0) tg.rotation.y = Math.PI;
        tg.rotation.x = Math.PI;
        pullupOff.add(sleeve, lockPin, tg);
    }
    topGussetGeo.dispose();

    // Top structural header beam + front brand badge
    const headerBeam = markNamedPart(makeMesh('rack_top_header', bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2 + L.postW, 0.092, 0.074, 0.014, 2, sm)), matFrame));
    headerBeam.position.set(0, 0.085, 0);
    pullupOff.add(headerBeam);

    const badgePlate = makeMesh('rack_header_badge', makeRoundedBox(0.38, 0.072, 0.014, 0.004, 1, 2.5), matFrame);
    mountOnBounds(badgePlate, headerBeam, '+z', 0.003, [0, 0, 0], pullupOff);
    mountSurfaceDecal('rack_brand_decal', badgePlate, matBrandDecal, [0.35, 0.064], { face: '+z', surfaceOffset: 0.0045 });

    // Sculpted multi-grip wide pull-up bar (swept forward & angled at ends)
    const barPts = [
        [-0.68, 0.115, 0.24],
        [-0.56, 0.145, 0.19],
        [-0.44, 0.145, 0.17],
        [0.44, 0.145, 0.17],
        [0.56, 0.145, 0.19],
        [0.68, 0.115, 0.24]
    ];
    const mainBar = markNamedPart(makeMesh('rack_pullup_bar', makeTaperedTube(barPts, L.rBar, 24, 10), matSteel));
    pullupOff.add(mainBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Twin mounting arms bridging header beam to pull-up bar
        makeStrutBetween(`rack_bar_arm_${tag}`, [sgn * 0.42, 0.09, 0.01], [sgn * 0.42, 0.145, 0.17], 0.020, matFrame, { parent: pullupOff, embed: 0.018 });
        // Wide-grip rubber sleeves
        const wideGrip = makeMesh(`rack_wide_grip_${tag}`, gripGeo, matRubber);
        wideGrip.position.set(sgn * 0.62, 0.130, 0.215);
        wideGrip.rotation.set(0.32, sgn * 0.36, Math.PI * 0.5 - sgn * 0.22);
        // Parallel neutral close-grip handles
        makeStrutBetween(`rack_neutral_bar_${tag}`, [sgn * 0.18, 0.145, 0.17], [sgn * 0.18, 0.145, 0.33], 0.015, matSteel, { parent: pullupOff, embed: 0.014 });
        const neutralGrip = makeMesh(`rack_neutral_grip_${tag}`, gripGeo, matRubber);
        neutralGrip.rotation.x = Math.PI * 0.5;
        neutralGrip.position.set(sgn * 0.18, 0.145, 0.27);
        pullupOff.add(wideGrip, neutralGrip);
    }

    // Center digital rep-counter / timer console mounted on top header
    const consoleBox = markNamedPart(makeMesh('rack_timer_console', makeRecessedPanel(0.24, 0.125, 0.056, 0.016, 0.014, 0.008, { upAxis: '+z' }), matFrame));
    consoleBox.position.set(0, 0.185, 0.02);
    pullupOff.add(consoleBox);
    mountSurfaceDecal('rack_console_screen', consoleBox, matConsoleDecal, [0.20, 0.092], { face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.003 });
    const consoleGlass = makeMesh('rack_console_glass', makeRoundedBox(0.206, 0.096, 0.006, 0.002, 1, 2.6), matGlass, false);
    consoleGlass.position.set(0, 0.185, 0.046);
    pullupOff.add(consoleGlass);

    // 3. Articulated Fold-Up Dip & Leg-Raise Station (hasDipStation)
    if (hasDipStation) {
        const foldRad = THREE.MathUtils.degToRad(openAmount * L.dipFoldMaxDeg);

        // Ergonomic padded backrest & rear backing plate
        const backPlate = makeMesh('rack_backrest_plate', makeRoundedBox(0.34, 0.44, 0.018, 0.008, 1, 2.5), matFrame);
        backPlate.position.set(0, L.dipPivotY + 0.18, L.postZ + 0.042);
        const backPad = markNamedPart(makeMesh('rack_backrest_pad', makeRoundedBox(0.32, 0.42, 0.062, 0.024, 2, 2.2), matPad));
        backPad.position.set(0, L.dipPivotY + 0.18, L.postZ + 0.072);
        const backTrim = makeMesh('rack_backrest_stripe', makeRoundedBox(0.052, 0.36, 0.014, 0.006, 1, 2.4), matAccent);
        backTrim.position.set(0, L.dipPivotY + 0.18, L.postZ + 0.100);
        animGroup.add(backPlate, backPad, backTrim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.halfW - 0.055);

            // Hinge clevis bracket mounted on upright
            const clevis = makeMesh(`rack_dip_clevis_${tag}`, makeRoundedBox(0.068, 0.095, 0.066, 0.008, 1, 2.5), matAccent);
            clevis.position.set(sgn * L.halfW, L.dipPivotY, L.postZ + 0.032);
            const hPin = makeMesh(`rack_dip_pin_${tag}`, boltGeo, matSteel);
            hPin.rotation.z = -sgn * Math.PI * 0.5;
            hPin.scale.set(1.5, 4.2, 1.5);
            hPin.position.set(sgn * (L.halfW + 0.032), L.dipPivotY, L.postZ + 0.045);
            animGroup.add(clevis, hPin);

            const dipPivot = markNamedPart(mountPivotAtLocal(`dip_arm_${tag}_pivot`, animGroup, [ax, L.dipPivotY, L.postZ + 0.045], {
                role: 'dip_arm_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
                limitsDeg: { x: [-L.dipFoldMaxDeg, 0] }, defaultOpenRatio: openAmount
            }));
            const dipOff = makeOffsetGroup(dipPivot, `dip_arm_${tag}_offset`, { rot: [-foldRad, 0, 0] });

            const armTube = makeMesh(`rack_dip_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.052, L.dipArmLen, 0.010, 2, sm)), matFrame);
            armTube.position.set(0, 0, L.dipArmLen * 0.5);

            const armPad = markNamedPart(makeMesh(`rack_dip_pad_${tag}`, makeRoundedBox(0.115, 0.054, 0.29, 0.020, 2, 2.2), matPad));
            armPad.position.set(0, 0.046, 0.20);

            // Front vertical dip / knee-raise grip handle
            const handlePost = makeMesh(`rack_dip_handle_post_${tag}`, makeRoundedBox(0.030, 0.135, 0.030, 0.006, 1, 2.5), matSteel);
            handlePost.position.set(0, 0.075, L.dipArmLen - 0.045);
            const handleGrip = makeMesh(`rack_dip_grip_${tag}`, gripGeo, matRubber);
            handleGrip.position.set(0, 0.105, L.dipArmLen - 0.045);

            dipOff.add(armTube, armPad, handlePost, handleGrip);
        }
    }

    // 4. Rear Weight Storage Pegs, Bumper Plates & Asymmetric Resistance Band (hasWeightPegs)
    if (hasWeightPegs) {
        const plateLgGeo = makeLatheProfile([
            [0, -0.026], [L.rPlateLg - 0.012, -0.026], [L.rPlateLg, -0.016],
            [L.rPlateLg, 0.016], [L.rPlateLg - 0.012, 0.026], [0, 0.026]
        ], 18);
        const plateSmGeo = makeLatheProfile([
            [0, -0.020], [L.rPlateSm - 0.010, -0.020], [L.rPlateSm, -0.012],
            [L.rPlateSm, 0.012], [L.rPlateSm - 0.010, 0.020], [0, 0.020]
        ], 18);
        const hubGeo = makeLatheProfile([[0, -0.029], [0.042, -0.029], [0.042, 0.029], [0, 0.029]], 12);

        const pegY = 0.42;
        const pegZ = L.postZ - 0.01;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const collarX = sgn * (L.halfW + L.postW * 0.5);

            const pegCollar = makeMesh(`rack_peg_collar_${tag}`, makeRoundedBox(0.034, 0.076, 0.076, 0.008, 1, 2.5), matAccent);
            pegCollar.position.set(collarX, pegY, pegZ);
            animGroup.add(pegCollar);

            makeStrutBetween(`rack_weight_peg_${tag}`, [collarX - sgn * 0.02, pegY, pegZ], [collarX + sgn * 0.22, pegY, pegZ], L.rPeg, matSteel, { parent: animGroup, embed: 0.012 });

            // Inner 20kg bumper plate + outer 10kg plate
            const p1 = markNamedPart(makeMesh(`rack_plate_lg_${tag}`, plateLgGeo, matRubber));
            p1.rotation.z = Math.PI * 0.5;
            p1.position.set(collarX + sgn * 0.068, pegY, pegZ);

            const p1Ring = makeMesh(`rack_plate_hub_${tag}`, hubGeo, matAccent);
            p1Ring.rotation.z = Math.PI * 0.5;
            p1Ring.position.set(collarX + sgn * 0.068, pegY, pegZ);

            const p2 = makeMesh(`rack_plate_sm_${tag}`, plateSmGeo, matRubber);
            p2.rotation.z = Math.PI * 0.5;
            p2.position.set(collarX + sgn * 0.132, pegY, pegZ);

            animGroup.add(p1, p1Ring, p2);
        }
        plateLgGeo.dispose();
        plateSmGeo.dispose();
        hubGeo.dispose();

        // Asymmetric coiled resistance band hung on left upright hook
        const hookX = L.halfW + L.postW * 0.5 + 0.026;
        const hookY = 1.48;
        const bandHook = makeMesh('rack_band_hook_l', makeRoundedBox(0.048, 0.022, 0.022, 0.006, 1, 2.5), matSteel);
        bandHook.position.set(hookX, hookY, L.postZ);
        const bandPts = [
            [hookX + 0.012, hookY + 0.006, L.postZ],
            [hookX + 0.028, hookY - 0.14, L.postZ + 0.028],
            [hookX + 0.022, hookY - 0.34, L.postZ + 0.016],
            [hookX + 0.014, hookY - 0.36, L.postZ - 0.016],
            [hookX + 0.024, hookY - 0.14, L.postZ - 0.028]
        ];
        const bandLoop = makeMesh('rack_resistance_band_l', makeTaperedTube(bandPts, 0.012, 18, 8, { closed: true, profile: 'strap', aspect: 0.45 }), matAccent);
        animGroup.add(bandHook, bandLoop);
    }

    boltGeo.dispose();
    gripGeo.dispose();

    // 5. Standard Sockets & Analytical Colliders
    addSocket('slot_1', pullupOff, [0, 0.145, 0.17], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', pullupOff, [0, 0.25, 0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, 0.36, -0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_rack_base', type: 'box', parentNode: animGroup,
        center: [0, 0.10, 0], halfExtents: [L.halfW + 0.06, 0.10, L.baseLen * 0.5 + 0.03], layer: 'prop'
    });
    addCollider({
        name: 'col_rack_uprights', type: 'box', parentNode: animGroup,
        center: [0, L.rackH * 0.5 + 0.05, L.postZ + 0.05], halfExtents: [L.halfW + (hasWeightPegs ? 0.24 : 0.08), L.rackH * 0.5 + 0.05, 0.22], layer: 'prop'
    });
    if (hasDipStation) {
        addCollider({
            name: 'col_rack_dip_station', type: 'box', parentNode: animGroup,
            center: [0, L.dipPivotY + 0.10, 0.16], halfExtents: [L.halfW + 0.04, 0.24, 0.28], layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}