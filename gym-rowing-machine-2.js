// Asset: gym_rowing_machine | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (+Z front)
// Features: Spinning air-resistance flywheel, prismatic sliding seat & handle, damper lever, articulated telemetry monitor

export const meta = {
    id: 'gym_rowing_machine',
    name: 'Gym Rowing Machine',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'seating', 'interactive_exercise', 'prismatic_slide'],
    sceneTags: ['gym', 'fitness', 'rowing_machine', 'ergometer', 'cardio', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_obsidian', options: ['pro_obsidian', 'studio_titanium', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasPerformanceMonitor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Obsidian Ergometer', values: { colorway: 'pro_obsidian', accentColor: '', railLength: 1.50, hasPerformanceMonitor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Rower', values: { colorway: 'studio_titanium', accentColor: '', railLength: 1.25, hasPerformanceMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Mid-Stroke Pull', values: { colorway: 'hazard_yellow', accentColor: '', railLength: 1.75, hasPerformanceMonitor: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Cardio Telemetry', values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', railLength: 1.60, hasPerformanceMonitor: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Titanium Rower', values: { colorway: 'studio_titanium', accentColor: '#FF9E2C', railLength: 1.50, hasPerformanceMonitor: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gym_adjustable_bench', 'gym_power_rack', 'gym_spin_bike', 'gym_dumbbell_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_obsidian', 'studio_titanium', 'hazard_yellow'], 'pro_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 1.25, 1.75, 1.50);
    const hasPerformanceMonitor = options.hasPerformanceMonitor !== undefined ? Boolean(options.hasPerformanceMonitor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, railLength, hasPerformanceMonitor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_obsidian: { frame: '#2E343E', dark: '#1F232B', rail: '#C4CED8', rubber: '#262A30', accent: '#E04B3E', glow: '#00E5FF' },
        studio_titanium: { frame: '#636D7A', dark: '#2A303A', rail: '#D2DBE4', rubber: '#2C3138', accent: '#2F6FD6', glow: '#FF9E2C' },
        hazard_yellow: { frame: '#D9A026', dark: '#262B33', rail: '#BCC6D1', rubber: '#23272D', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rLen = railLength * S;
    const zRear = -rLen * 0.56;
    const zNeck = zRear + rLen;
    const railY = 0.30 * S;
    const railH = 0.082 * S;
    const railW = 0.088 * S;
    const railTopY = railY + railH * 0.5;
    const seatTopLocalY = 0.095 * S;
    const flyZ = zNeck + 0.28 * S;
    const flyY = 0.50 * S;

    const L = strictLayout({
        S,
        railLen: rLen,
        zRear,
        zNeck,
        railY,
        railH,
        railW,
        railTopY,
        footBarW: 0.62 * S,
        frontBarW: 0.64 * S,
        seatCatchZ: zNeck - 0.24 * S,
        seatStroke: Math.max(0.45 * S, rLen - 0.56 * S),
        seatTopLocalY,
        seatW: 0.32 * S,
        seatD: 0.27 * S,
        flyZ,
        flyY,
        rFly: 0.235 * S,
        flyThick: 0.145 * S,
        chainY: 0.49 * S,
        handleDockZ: zNeck - 0.06 * S,
        handleStroke: 0.58 * S,
        handleW: 0.48 * S,
        neckTopY: 0.80 * S,
        neckTopZ: zNeck + 0.13 * S,
        footZ: zNeck - 0.05 * S,
        footY: 0.34 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_rower_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matDark = makeMat('mat_rower_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.72,
        microKind: 'panel_lines', aoMode: 'cool'
    });
    const matRail = makeMat('mat_rower_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'cool'
    });
    const matRubber = makeMat('mat_rower_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber', aoMode: 'warm'
    });
    const matAccent = makeMat('mat_rower_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.35
    });
    const matGlass = makeMat('mat_rower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false
    });
    const matGlow = makeMat('mat_rower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rower_frame) matByName.mat_rower_frame.color.set(p.frame);
        if (matByName.mat_rower_dark) matByName.mat_rower_dark.color.set(p.dark);
        if (matByName.mat_rower_rail) matByName.mat_rower_rail.color.set(p.rail);
        if (matByName.mat_rower_accent) matByName.mat_rower_accent.color.set(p.accent);
        if (matByName.mat_rower_glow) {
            matByName.mat_rower_glow.color.set(g);
            setDayEmissive(matByName.mat_rower_glow, g, 0.28);
            setNightEmissive(matByName.mat_rower_glow, g, 1.45);
        }
    });

    // ---- 1. Monorail Slide Beam & Rear Stabilizer Frame ----
    const railBeam = markNamedPart(makeMesh(
        'rower_monorail_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railLen, 0.012 * S, 2, L.smooth)),
        matFrame
    ));
    railBeam.position.set(0, L.railY, (L.zRear + L.zNeck) * 0.5);
    animGroup.add(railBeam);

    const railTrack = makeMesh(
        'rower_stainless_track',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.78, 0.012 * S, L.railLen - 0.06 * S, 0.004 * S, 1, 2.6)),
        matRail
    );
    railTrack.position.set(0, L.railTopY + 0.005 * S, (L.zRear + L.zNeck) * 0.5);
    animGroup.add(railTrack);

    for (const sgn of [-1, 1]) {
        const sideTrim = makeMesh(
            `rower_rail_stripe_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.008 * S, 0.018 * S, L.railLen - 0.14 * S, 0.003 * S, 1, 2.5),
            matAccent
        );
        sideTrim.position.set(sgn * (L.railW * 0.5 + 0.002 * S), L.railY, (L.zRear + L.zNeck) * 0.5);
        animGroup.add(sideTrim);
    }

    const rearBumper = markNamedPart(makeMesh(
        'rower_rear_end_cap',
        makeRoundedBox(L.railW + 0.022 * S, L.railH + 0.024 * S, 0.055 * S, 0.012 * S, 2, 2.4),
        matDark
    ));
    rearBumper.position.set(0, L.railY + 0.004 * S, L.zRear - 0.016 * S);
    animGroup.add(rearBumper);

    const rearLiftHandle = makeMesh(
        'rower_rear_lift_handle',
        makeTaperedTube([
            [-0.08 * S, L.railY, L.zRear - 0.03 * S],
            [-0.07 * S, L.railY + 0.02 * S, L.zRear - 0.09 * S],
            [0.07 * S, L.railY + 0.02 * S, L.zRear - 0.09 * S],
            [0.08 * S, L.railY, L.zRear - 0.03 * S]
        ], 0.011 * S, 14, 8),
        matRubber
    );
    animGroup.add(rearLiftHandle);

    // Rear A-frame stabilizer + floor pads
    const rearLegTopY = L.railY - L.railH * 0.35;
    const rearFootZ = L.zRear + 0.06 * S;
    const rearCrossBar = markNamedPart(makeMesh(
        'rower_rear_stabilizer',
        makeRoundedBox(L.footBarW, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.4),
        matDark
    ));
    rearCrossBar.position.set(0, 0.042 * S, rearFootZ);
    animGroup.add(rearCrossBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rower_rear_leg_${tag}`,
            [sgn * 0.03 * S, rearLegTopY, rearFootZ + 0.02 * S],
            [sgn * (L.footBarW * 0.40), 0.045 * S, rearFootZ],
            [0.024 * S, 0.022 * S], matFrame, { parent: animGroup, embed: 0.016 * S }
        );
        const pad = makeMesh(
            `rower_rear_pad_${tag}`,
            makeRoundedBox(0.082 * S, 0.032 * S, 0.088 * S, 0.010 * S, 2, 2.3),
            matRubber
        );
        pad.position.set(sgn * (L.footBarW * 0.45), 0.016 * S, rearFootZ);
        animGroup.add(pad);
    }

    // ---- 2. Front Frame Neck, Stabilizer & Transport Casters ----
    const neckCollar = markNamedPart(makeMesh(
        'rower_neck_gusset',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.4)),
        matFrame
    ));
    neckCollar.position.set(0, L.railY + 0.03 * S, L.zNeck + 0.03 * S);
    animGroup.add(neckCollar);

    makeStrutBetween(
        'rower_flywheel_spine',
        [0, L.railY + 0.04 * S, L.zNeck + 0.04 * S],
        [0, L.flyY, L.flyZ],
        [0.046 * S, 0.042 * S], matFrame, { parent: animGroup, embed: 0.025 * S }
    );

    const frontFootZ = L.flyZ - 0.04 * S;
    const frontCrossBar = markNamedPart(makeMesh(
        'rower_front_stabilizer',
        makeRoundedBox(L.frontBarW, 0.048 * S, 0.062 * S, 0.012 * S, 2, 2.4),
        matDark
    ));
    frontCrossBar.position.set(0, 0.044 * S, frontFootZ);
    animGroup.add(frontCrossBar);

    const rCaster = 0.044 * S;
    const casterGeo = makeLatheProfile([
        [0, -0.016 * S], [rCaster * 0.86, -0.016 * S], [rCaster, -0.010 * S],
        [rCaster, 0.010 * S], [rCaster * 0.86, 0.016 * S], [0, 0.016 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rower_front_leg_${tag}`,
            [sgn * 0.045 * S, L.railY + 0.04 * S, L.zNeck + 0.06 * S],
            [sgn * (L.frontBarW * 0.40), 0.048 * S, frontFootZ],
            [0.028 * S, 0.025 * S], matFrame, { parent: animGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            `rower_front_brace_${tag}`,
            [sgn * 0.038 * S, L.flyY - 0.06 * S, L.flyZ - 0.03 * S],
            [sgn * (L.frontBarW * 0.34), 0.055 * S, frontFootZ + 0.01 * S],
            [0.018 * S, 0.018 * S], matDark, { parent: animGroup, embed: 0.015 * S }
        );
        const fPad = makeMesh(
            `rower_front_pad_${tag}`,
            makeRoundedBox(0.088 * S, 0.034 * S, 0.094 * S, 0.010 * S, 2, 2.3),
            matRubber
        );
        fPad.position.set(sgn * (L.frontBarW * 0.45), 0.017 * S, frontFootZ);
        animGroup.add(fPad);

        const caster = makeMesh(`rower_caster_wheel_${tag}`, casterGeo, matRubber);
        caster.rotation.z = Math.PI * 0.5;
        caster.position.set(sgn * (L.frontBarW * 0.34), rCaster + 0.008 * S, frontFootZ + 0.052 * S);
        const casterHub = makeMesh(
            `rower_caster_hub_${tag}`,
            makeRoundedBox(0.042 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matRail
        );
        casterHub.position.set(sgn * (L.frontBarW * 0.34), rCaster + 0.008 * S, frontFootZ + 0.052 * S);
        makeStrutBetween(
            `rower_caster_bracket_${tag}`,
            [sgn * (L.frontBarW * 0.34), 0.048 * S, frontFootZ + 0.01 * S],
            [sgn * (L.frontBarW * 0.34), rCaster + 0.008 * S, frontFootZ + 0.052 * S],
            0.013 * S, matDark, { parent: animGroup, embed: 0.012 * S }
        );
        animGroup.add(caster, casterHub);
    }
    casterGeo.dispose();

    // ---- 3. Air-Resistance Flywheel Drum, Spinning Fan & Damper Lever ----
    const flyRingPts = [
        [L.rFly * 0.80, -L.flyThick * 0.5],
        [L.rFly, -L.flyThick * 0.44],
        [L.rFly * 1.03, -L.flyThick * 0.22],
        [L.rFly * 1.03, L.flyThick * 0.22],
        [L.rFly, L.flyThick * 0.44],
        [L.rFly * 0.80, L.flyThick * 0.5],
        [L.rFly * 0.74, L.flyThick * 0.38],
        [L.rFly * 0.88, L.flyThick * 0.28],
        [L.rFly * 0.88, -L.flyThick * 0.28],
        [L.rFly * 0.74, -L.flyThick * 0.38],
        [L.rFly * 0.80, -L.flyThick * 0.5]
    ];
    const flyShroudGeo = makeLatheProfile(flyRingPts, 24);
    const flyShroud = markNamedPart(makeMesh('rower_flywheel_shroud', flyShroudGeo, matDark));
    flyShroud.rotation.z = Math.PI * 0.5;
    flyShroud.position.set(0, L.flyY, L.flyZ);
    animGroup.add(flyShroud);
    flyShroudGeo.dispose();

    const flyAccentGeo = makeLatheProfile([
        [L.rFly * 0.86, -0.012 * S], [L.rFly * 1.045, -0.012 * S],
        [L.rFly * 1.045, 0.012 * S], [L.rFly * 0.86, 0.012 * S], [L.rFly * 0.86, -0.012 * S]
    ], 24);
    const flyAccentRing = makeMesh('rower_flywheel_accent_band', flyAccentGeo, matAccent);
    flyAccentRing.rotation.z = Math.PI * 0.5;
    flyAccentRing.position.set(0, L.flyY, L.flyZ);
    animGroup.add(flyAccentRing);
    flyAccentGeo.dispose();

    const rCap = L.rFly * 0.42;
    const capGeo = makeLatheProfile([
        [0, -0.016 * S], [rCap, -0.016 * S], [rCap * 0.94, 0.016 * S], [0, 0.016 * S]
    ], 18);
    let hubCapR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`rower_flywheel_cap_${tag}`, capGeo, matFrame);
        cap.rotation.z = Math.PI * 0.5;
        cap.position.set(sgn * (L.flyThick * 0.5 - 0.002 * S), L.flyY, L.flyZ);
        animGroup.add(cap);
        if (sgn < 0) hubCapR = cap;

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const cy = L.flyY + Math.sin(ang) * L.rFly * 0.62;
            const cz = L.flyZ + Math.cos(ang) * L.rFly * 0.62;
            const spoke = makeMesh(
                `rower_shroud_grille_${tag}_${i}`,
                makeRoundedBox(0.012 * S, 0.016 * S, L.rFly * 0.52, 0.003 * S, 1, 2.5),
                matRail
            );
            spoke.position.set(sgn * (L.flyThick * 0.44), cy, cz);
            spoke.rotation.x = -ang;
            animGroup.add(spoke);
        }
    }
    capGeo.dispose();

    // Damper scale decal (circular dial 1..10 on right flywheel cap)
    const matDamperDecal = makeCanvasDecal('mat_rower_damper_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad - 12, -Math.PI * 0.65, Math.PI * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DAMPER', cx, cy - 16, w * 0.65);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('1 - 10', cx, cy + 20, w * 0.65);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.08 });
    if (hubCapR) {
        mountSurfaceDecal('decal_damper_dial', hubCapR, matDamperDecal, [rCap * 1.72, rCap * 1.72], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
        });
    }

    // Spinning Flywheel Fan Blades (centered at [0, 0, 0] inside flywheel_pivot)
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'x' }
    }));
    const rHub = 0.048 * S;
    const hubGeo = makeLatheProfile([
        [0, -L.flyThick * 0.38], [rHub, -L.flyThick * 0.38], [rHub, L.flyThick * 0.38], [0, L.flyThick * 0.38]
    ], 12);
    const fanHub = makeMesh('rower_fan_hub', hubGeo, matRail);
    fanHub.rotation.z = Math.PI * 0.5;
    flywheelPivot.add(fanHub);
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.flyThick * 0.54, 0.012 * S, L.rFly * 0.62, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const blade = makeMesh(`rower_fan_blade_${i}`, bladeGeo, matRail);
        blade.position.set(0, Math.sin(ang) * L.rFly * 0.44, Math.cos(ang) * L.rFly * 0.44);
        blade.rotation.set(-ang, 0.22, 0);
        flywheelPivot.add(blade);
    }
    bladeGeo.dispose();

    // Damper resistance lever on right side (-X) of flywheel
    const damperPivot = markNamedPart(mountPivotAtLocal(
        'damper_lever_pivot', animGroup, [-(L.flyThick * 0.5 + 0.018 * S), L.flyY, L.flyZ],
        { role: 'lever_hinge', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-45, 45] } }
    ));
    const damperOff = makeOffsetGroup(damperPivot, 'damper_lever_offset', { rot: [0.35, 0, 0] });
    const damperArm = makeMesh(
        'rower_damper_arm',
        makeRoundedBox(0.018 * S, 0.024 * S, L.rFly * 0.92, 0.006 * S, 1, 2.5),
        matFrame
    );
    damperArm.position.set(0, 0, L.rFly * 0.42);
    const damperKnob = makeMesh(
        'rower_damper_knob',
        makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.3),
        matAccent
    );
    damperKnob.position.set(-0.006 * S, 0, L.rFly * 0.88);
    damperOff.add(damperArm, damperKnob);

    // Localized flywheel status LED strip on top-front shroud arch
    const flyLed = makeMesh(
        'rower_flywheel_status_led',
        makeRoundedBox(0.048 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    flyLed.position.set(0, L.flyY + L.rFly * 1.03, L.flyZ + 0.03 * S);
    animGroup.add(flyLed);

    // ---- 4. Angled Ergonomic Footrests & Heel Straps ----
    const footCrossMount = makeMesh(
        'rower_foot_cross_beam',
        makeRoundedBox(0.36 * S, 0.046 * S, 0.056 * S, 0.010 * S, 2, 2.5),
        matDark
    );
    footCrossMount.position.set(0, L.footY - 0.03 * S, L.footZ + 0.03 * S);
    animGroup.add(footCrossMount);

    const footPlateShape = [
        [-0.052 * S, -0.145 * S], [0.052 * S, -0.145 * S],
        [0.062 * S, 0.08 * S], [0.048 * S, 0.145 * S],
        [-0.048 * S, 0.145 * S], [-0.062 * S, 0.08 * S]
    ];
    const footPlateGeo = makeBeveledExtrude(footPlateShape, 0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const footGrp = makeGroup(`rower_footrest_grp_${tag}`);
        footGrp.position.set(sgn * 0.125 * S, L.footY + 0.04 * S, L.footZ);
        footGrp.rotation.set(-0.68, 0, 0);

        const plate = markNamedPart(makeMesh(`rower_footplate_${tag}`, footPlateGeo, matDark));
        const heelCup = makeMesh(
            `rower_heel_cup_${tag}`,
            makeRoundedBox(0.114 * S, 0.042 * S, 0.058 * S, 0.010 * S, 2, 2.4),
            matFrame
        );
        heelCup.position.set(0, -0.135 * S, -0.022 * S);

        const strap = makeMesh(
            `rower_foot_strap_${tag}`,
            makeTaperedTube([
                [-0.058 * S, 0.02 * S, 0.002 * S],
                [-0.045 * S, 0.02 * S, -0.044 * S],
                [0.045 * S, 0.02 * S, -0.044 * S],
                [0.058 * S, 0.02 * S, 0.002 * S]
            ], 0.011 * S, 12, 8, { profile: 'strap', aspect: 2.2 }),
            matRubber
        );
        const buckle = makeMesh(
            `rower_foot_buckle_${tag}`,
            makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matAccent
        );
        buckle.position.set(sgn * 0.032 * S, 0.02 * S, -0.048 * S);

        footGrp.add(plate, heelCup, strap, buckle);
        animGroup.add(footGrp);
    }
    footPlateGeo.dispose();

    // ---- 5. Prismatic Sliding Ergonomic Seat ----
    const seatSlidePivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.railTopY, L.seatCatchZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.seatStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const seatOff = makeOffsetGroup(seatSlidePivot, 'seat_slide_offset', { pos: [0, 0, -openAmount * L.seatStroke] });

    const carriage = markNamedPart(makeMesh(
        'rower_seat_carriage',
        makeRoundedBox(L.railW + 0.048 * S, 0.052 * S, 0.19 * S, 0.010 * S, 2, 2.5),
        matDark
    ));
    carriage.position.set(0, 0.012 * S, 0);
    seatOff.add(carriage);

    const rRoller = 0.022 * S;
    const rollerGeo = makeLatheProfile([
        [0, -0.012 * S], [rRoller, -0.012 * S], [rRoller, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`rower_seat_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matRail);
            roller.rotation.z = Math.PI * 0.5;
            roller.position.set(sx * (L.railW * 0.5 + 0.014 * S), -0.010 * S, sz * 0.068 * S);
            seatOff.add(roller);
        }
    }
    rollerGeo.dispose();

    const seatPost = makeMesh(
        'rower_seat_pedestal',
        makeRoundedBox(0.14 * S, 0.044 * S, 0.15 * S, 0.010 * S, 2, 2.4),
        matFrame
    );
    seatPost.position.set(0, 0.048 * S, 0);
    const seatCushion = markNamedPart(makeMesh(
        'rower_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, 0.054 * S, L.seatD, 0.022 * S, 3, 2.2)),
        matRubber
    ));
    seatCushion.position.set(0, L.seatTopLocalY - 0.027 * S, 0);

    const seatRearTrim = makeMesh(
        'rower_seat_rear_bolster',
        makeRoundedBox(L.seatW * 0.78, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.4),
        matAccent
    );
    seatRearTrim.position.set(0, L.seatTopLocalY - 0.016 * S, -L.seatD * 0.44);
    seatOff.add(seatPost, seatCushion, seatRearTrim);

    // ---- 6. Prismatic Pull Handle, Chain Port & Chain Strap ----
    const chainPort = makeMesh(
        'rower_chain_port',
        makeRoundedBox(0.068 * S, 0.058 * S, 0.054 * S, 0.010 * S, 2, 2.5),
        matRail
    );
    chainPort.position.set(0, L.chainY, L.handleDockZ + 0.08 * S);
    animGroup.add(chainPort);

    const handleSlidePivot = markNamedPart(mountPivotAtLocal('handle_slide_pivot', animGroup, [0, L.chainY, L.handleDockZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.handleStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const handleOff = makeOffsetGroup(handleSlidePivot, 'handle_slide_offset', { pos: [0, 0, -openAmount * L.handleStroke] });

    const rHandle = 0.017 * S;
    const handleBar = markNamedPart(makeMesh(
        'rower_pull_handle',
        makeTaperedTube([
            [-L.handleW * 0.5, 0, -0.032 * S],
            [-L.handleW * 0.24, 0, 0],
            [0, 0, 0.006 * S],
            [L.handleW * 0.24, 0, 0],
            [L.handleW * 0.5, 0, -0.032 * S]
        ], rHandle, 20, 10),
        matRubber
    ));
    const handleYoke = makeMesh(
        'rower_handle_yoke',
        makeRoundedBox(0.054 * S, 0.040 * S, 0.048 * S, 0.008 * S, 2, 2.5),
        matRail
    );
    handleYoke.position.set(0, 0, 0.022 * S);

    const chainSpan = 0.09 * S + openAmount * L.handleStroke;
    const chainStrap = makeMesh(
        'rower_drive_chain',
        makeRoundedBox(0.012 * S, 0.014 * S, chainSpan, 0.003 * S, 1, 2.5),
        matRail
    );
    chainStrap.position.set(0, 0, 0.022 * S + chainSpan * 0.5);
    handleOff.add(handleBar, handleYoke, chainStrap);

    // ---- 7. Front Neck Post, Bottle Holder & Optional Articulated Telemetry Monitor ----
    makeStrutBetween(
        'rower_monitor_neck_post',
        [0, L.flyY + 0.06 * S, L.flyZ - 0.05 * S],
        [0, L.neckTopY, L.neckTopZ],
        [0.026 * S, 0.022 * S], matFrame, { parent: animGroup, embed: 0.022 * S }
    );
    const neckCap = makeMesh(
        'rower_neck_joint_cap',
        makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.5),
        matDark
    );
    neckCap.position.set(0, L.neckTopY, L.neckTopZ);
    animGroup.add(neckCap);

    // Asymmetric left-side water bottle cage on neck post
    const cageX = 0.072 * S;
    const cageY = L.flyY + 0.16 * S;
    const cageZ = L.neckTopZ - 0.01 * S;
    makeStrutBetween(
        'rower_bottle_cage_mount',
        [0.012 * S, cageY, cageZ],
        [cageX, cageY, cageZ],
        0.010 * S, matDark, { parent: animGroup, embed: 0.010 * S }
    );
    const cageRingGeo = makeLatheProfile([
        [0.036 * S, -0.055 * S], [0.044 * S, -0.055 * S], [0.044 * S, 0.055 * S],
        [0.036 * S, 0.055 * S], [0.036 * S, -0.042 * S], [0, -0.042 * S], [0, -0.055 * S], [0.036 * S, -0.055 * S]
    ], 14);
    const bottleCage = markNamedPart(makeMesh('rower_bottle_cage', cageRingGeo, matDark));
    bottleCage.position.set(cageX, cageY, cageZ);
    animGroup.add(bottleCage);
    cageRingGeo.dispose();

    let monitorOff = null;
    if (hasPerformanceMonitor) {
        const monitorArmPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [0, L.neckTopY, L.neckTopZ], {
            role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-35, 25] }
        }));
        monitorOff = makeOffsetGroup(monitorArmPivot, 'monitor_arm_offset', { rot: [-openAmount * 0.16, 0, 0] });

        const monLocalY = 0.19 * S;
        const monLocalZ = -0.06 * S;
        makeStrutBetween(
            'rower_monitor_arm_strut',
            [0, 0, 0],
            [0, monLocalY - 0.05 * S, monLocalZ + 0.02 * S],
            0.016 * S, matRail, { parent: monitorOff, embed: 0.014 * S }
        );

        const monW = 0.22 * S;
        const monH = 0.165 * S;
        const monD = 0.042 * S;
        const monGrp = makeGroup('rower_monitor_head');
        monGrp.position.set(0, monLocalY, monLocalZ);
        monGrp.rotation.set(0.24, 0, 0);

        const monBezel = markNamedPart(makeMesh(
            'rower_monitor_bezel',
            makeRecessedPanel(monW, monH, monD, 0.018 * S, 0.014 * S, 0.006 * S, { face: '-z' }),
            matDark
        ));
        const screenPlate = makeMesh(
            'rower_monitor_screen_plate',
            makeRoundedBox(monW - 0.038 * S, monH - 0.038 * S, 0.008 * S, 0.002 * S, 1, 2.5),
            matDark
        );
        screenPlate.position.set(0, 0, -monD * 0.5 + 0.016 * S);

        const matScreenDecal = makeCanvasDecal('mat_rower_telemetry_lcd', (ctx, w, h) => {
            ctx.fillStyle = '#0B1622';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#13263A';
            ctx.fillRect(16, 16, w - 32, 54);
            ctx.fillStyle = '#00E5FF';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('PACE / 500m', 28, 52, w * 0.55);
            ctx.fillStyle = '#FFB347';
            ctx.textAlign = 'right';
            ctx.fillText('28 s/m', w - 28, 52, w * 0.35);

            ctx.fillStyle = '#F2F7FB';
            ctx.font = 'bold 92px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('1:48.2', w * 0.5, 178, w - 48);

            ctx.fillStyle = '#183047';
            ctx.fillRect(24, 224, w - 48, 6);
            ctx.fillStyle = '#9BB8D3';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('DIST 2450m', 28, 276, w * 0.45);
            ctx.textAlign = 'right';
            ctx.fillText('265 W', w - 28, 276, w * 0.40);

            const bars = [0.42, 0.65, 0.85, 0.96, 0.78, 0.58, 0.72, 0.90, 0.82, 0.60];
            for (let i = 0; i < bars.length; i++) {
                const bh = Math.round(bars[i] * 58);
                ctx.fillStyle = i >= 7 ? '#FF9E2C' : '#00E5FF';
                ctx.fillRect(28 + i * 46, 362 - bh, 34, bh);
            }
        }, {
            width: 512, height: 384, transparent: false, roughness: 0.22, metalness: 0.04,
            emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.25,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
            nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('decal_monitor_lcd', screenPlate, matScreenDecal, [monW - 0.044 * S, monH - 0.044 * S], {
            face: '-z', surfaceOffset: 0.003 * S, conformToSurface: false
        });

        const screenLens = makeMesh(
            'rower_monitor_glass',
            makeRoundedBox(monW - 0.036 * S, monH - 0.036 * S, 0.004 * S, 0.002 * S, 1, 2.5),
            matGlass, false
        );
        screenLens.position.set(0, 0, -monD * 0.5 + 0.006 * S);

        const monBackFin = makeMesh(
            'rower_monitor_rear_rib',
            makeRoundedBox(monW * 0.68, monH * 0.54, 0.016 * S, 0.006 * S, 2, 2.4),
            matFrame
        );
        monBackFin.position.set(0, 0, monD * 0.5 + 0.006 * S);

        const monLedBar = makeMesh(
            'rower_monitor_status_led',
            makeRoundedBox(monW * 0.36, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matGlow, false
        );
        monLedBar.position.set(0, monH * 0.5 + 0.002 * S, 0);

        monGrp.add(monBezel, screenPlate, screenLens, monBackFin, monLedBar);
        monitorOff.add(monGrp);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', seatOff, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('slot_1', handleOff, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [cageX, cageY + 0.015 * S, cageZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.neckTopY + 0.025 * S, L.neckTopZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([railBeam, rearCrossBar, rearBumper], { name: 'col_rower_rail', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([flyShroud, frontCrossBar, neckCollar], { name: 'col_rower_flywheel', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatOff, { name: 'col_rower_seat', type: 'box', parentNode: seatOff, layer: 'prop' });
    if (monitorOff) {
        addAutoCollider(monitorOff, { name: 'col_rower_monitor', type: 'box', parentNode: monitorOff, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}