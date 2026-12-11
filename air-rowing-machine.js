// Asset: air_rowing_machine | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Ergonomic indoor air ergometer with rotary flywheel, sliding seat carriage, pull handle & PM telemetry console.

export const meta = {
    id: 'air_rowing_machine',
    name: 'Air Rowing Machine',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_rower', 'sliding_seat', 'rotary_flywheel', 'ergonomic_seating'],
    sceneTags: ['gym', 'fitness', 'rowing_machine', 'cardio', 'ergometer', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_orange', options: ['obsidian_orange', 'titanium_cyan', 'racing_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.15, max: 1.60, step: 0.05 },
        hasPerformanceMonitor: { type: 'boolean', group: 'structure', default: true },
        strokeProgress: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.125 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Studio Rower', values: { colorway: 'obsidian_orange', accentColor: '', railLength: 1.38, hasPerformanceMonitor: true, strokeProgress: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Erg', values: { colorway: 'titanium_cyan', accentColor: '', railLength: 1.15, hasPerformanceMonitor: false, strokeProgress: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Drive Extension', values: { colorway: 'racing_crimson', accentColor: '', railLength: 1.60, hasPerformanceMonitor: true, strokeProgress: 0.875, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Telemetry Session', values: { colorway: 'obsidian_orange', accentColor: '#00E5FF', railLength: 1.45, hasPerformanceMonitor: true, strokeProgress: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Sprint Erg', values: { colorway: 'titanium_cyan', accentColor: '#FF9E2C', railLength: 1.30, hasPerformanceMonitor: false, strokeProgress: 0.625, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'commercial_treadmill', 'kettlebell_storage_rack', 'spin_exercise_bike'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_orange', 'titanium_cyan', 'racing_crimson'], 'obsidian_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 1.15, 1.60, 1.38);
    const hasPerformanceMonitor = options.hasPerformanceMonitor !== undefined ? Boolean(options.hasPerformanceMonitor) : true;
    const strokeProgress = clamp(options.strokeProgress, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, railLength, hasPerformanceMonitor, strokeProgress, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_orange: { frame: '#2A3038', shroud: '#373F4A', metal: '#C4CFD9', accent: '#FF6B2B', seat: '#242830', rubber: '#1D2126', glow: '#FF9E2C' },
        titanium_cyan: { frame: '#4E5866', shroud: '#3A4350', metal: '#D4DEE8', accent: '#00B8D4', seat: '#29303A', rubber: '#1F242B', glow: '#00E5FF' },
        racing_crimson: { frame: '#262930', shroud: '#343942', metal: '#C8D0D8', accent: '#D93644', seat: '#22242A', rubber: '#1B1E23', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const railLen = railLength * S;
    const zRailRear = -railLen * 0.56;
    const zRailFront = railLen * 0.44;
    const L = strictLayout({
        S,
        railLen,
        zRailRear,
        zRailFront,
        railY: 0.30 * S,
        railW: 0.088 * S,
        railH: 0.068 * S,
        capH: 0.016 * S,
        rFlywheel: 0.245 * S,
        flywheelW: 0.148 * S,
        flywheelY: 0.47 * S,
        zFlywheel: zRailFront + 0.34 * S,
        footSpreadX: 0.255 * S,
        rearBarW: 0.48 * S,
        rCaster: 0.042 * S,
        seatBaseY: 0.35 * S,
        seatTopLocalY: 0.072 * S,
        zSeatCatch: zRailFront - 0.16 * S,
        seatStroke: Math.max(0.45 * S, railLen - 0.44 * S),
        handleY: 0.43 * S,
        zHandleRest: zRailFront + 0.02 * S,
        zChainPort: zRailFront + 0.09 * S,
        handleStroke: Math.max(0.45 * S, railLen - 0.44 * S) * 0.85,
        monPivotY: 0.86 * S,
        monPivotZ: zRailFront + 0.04 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_rower_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matShroud = makeMat('mat_rower_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.50, metalness: 0.32, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_rower_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rower_rotor', 'metal_hardware', {
        color: '#9BA8B6', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_rower_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.56
    });
    const matSeat = makeMat('mat_rower_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_rower_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_rower_grip', 'secondary_trim', {
        color: '#22262C', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_rower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const damperDecalMat = makeCanvasDecal('mat_damper_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6B7785';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, -Math.PI * 0.72, Math.PI * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let n = 1; n <= 10; n++) {
            const ang = -Math.PI * 0.72 + ((n - 1) / 9) * (Math.PI * 0.90);
            ctx.fillText(String(n), cx + Math.cos(ang) * r * 0.56, cy + Math.sin(ang) * r * 0.56, 26);
        }
        ctx.fillStyle = '#9BA8B6';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('AIR DAMPER', cx, cy + r * 0.38, w * 0.6);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

    const screenDecalMat = makeCanvasDecal('mat_pm_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D171F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A4C';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ERG-PM5  LIVE', 26, 46, w - 160);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#9BD8E8';
        ctx.fillText('28 s/m', w - 26, 46, 130);
        ctx.fillStyle = '#F2FAFF';
        ctx.font = 'bold 94px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('1:58', w * 0.5, 160, w - 48);
        ctx.fillStyle = '#7AA3B5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('/500m PACE', w * 0.5, 198, w - 60);
        ctx.strokeStyle = '#1E3A4C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(24, 224); ctx.lineTo(w - 24, 224);
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.fillStyle = '#D9F1FA';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('2450m', 28, 276, 190);
        ctx.fillText('09:42', 28, 326, 190);
        ctx.textAlign = 'right';
        ctx.fillStyle = glowHex;
        ctx.fillText('218 W', w - 28, 276, 180);
        ctx.fillStyle = '#9BD8E8';
        ctx.fillText('148 BPM', w - 28, 326, 180);
        for (let i = 0; i < 12; i++) {
            const bh = 22 + Math.sin((i / 11) * Math.PI) * 90;
            ctx.fillStyle = i >= 5 && i <= 8 ? glowHex : '#285B73';
            ctx.fillRect(32 + i * 38, h - 34 - bh, 26, bh);
        }
    }, {
        size: 512, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rower_frame) matByName.mat_rower_frame.color.set(p.frame);
        if (matByName.mat_rower_shroud) matByName.mat_rower_shroud.color.set(p.shroud);
        if (matByName.mat_rower_metal) matByName.mat_rower_metal.color.set(p.metal);
        if (matByName.mat_rower_accent) matByName.mat_rower_accent.color.set(p.accent);
        if (matByName.mat_rower_seat) matByName.mat_rower_seat.color.set(p.seat);
        if (matByName.mat_rower_glow) {
            matByName.mat_rower_glow.color.set(g);
            setDayEmissive(matByName.mat_rower_glow, g, 0.22);
            setNightEmissive(matByName.mat_rower_glow, g, 1.45);
        }
        if (matByName.mat_pm_screen) {
            setDayEmissive(matByName.mat_pm_screen, g, 0.28);
            setNightEmissive(matByName.mat_pm_screen, g, 1.25);
        }
    });

    // ---- 1. Monorail & Rear Stabilizer Assembly ----
    const railGroup = makeGroup('rower_rail_assembly');
    animGroup.add(railGroup);

    const railMidZ = (L.zRailRear + L.zRailFront) * 0.5;
    const mainRail = markNamedPart(makeMesh('monorail_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railLen, 0.012 * S, 2, L.smooth)), matFrame));
    mainRail.position.set(0, L.railY, railMidZ);
    railGroup.add(mainRail);

    const trackCap = markNamedPart(makeMesh('monorail_steel_track', bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.014 * S, L.capH, L.railLen - 0.04 * S, 0.005 * S, 2, 2.6)), matMetal));
    trackCap.position.set(0, L.railY + L.railH * 0.5 + L.capH * 0.5, railMidZ);
    railGroup.add(trackCap);

    for (const zStop of [L.zRailRear + 0.03 * S, L.zRailFront - 0.03 * S]) {
        const bumper = makeMesh(zStop < 0 ? 'rail_bumper_rear' : 'rail_bumper_front', makeRoundedBox(L.railW + 0.022 * S, 0.032 * S, 0.036 * S, 0.009 * S, 2, 2.4), matRubber);
        bumper.position.set(0, L.railY + L.railH * 0.5 + L.capH + 0.014 * S, zStop);
        railGroup.add(bumper);
    }

    const framelock = markNamedPart(makeMesh('quick_release_latch', bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.032 * S, L.railH + 0.026 * S, 0.085 * S, 0.012 * S, 2, 2.5)), matAccent));
    framelock.position.set(0, L.railY - 0.004 * S, L.zRailFront - 0.01 * S);
    railGroup.add(framelock);

    const zRearFoot = L.zRailRear - 0.07 * S;
    makeStrutBetween('rear_stanchion_main', [0, 0.036 * S, zRearFoot], [0, L.railY, L.zRailRear + 0.05 * S], [0.034 * S, 0.030 * S], matFrame, { parent: railGroup, embed: 0.02 * S });
    makeStrutBetween('rear_stanchion_gusset', [0, 0.14 * S, zRearFoot + 0.04 * S], [0, L.railY - 0.01 * S, L.zRailRear + 0.19 * S], 0.018 * S, matFrame, { parent: railGroup, embed: 0.018 * S });

    const rearCrossbar = markNamedPart(makeMesh('rear_stabilizer_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rearBarW, 0.052 * S, 0.068 * S, 0.014 * S, 2, L.smooth)), matFrame));
    rearCrossbar.position.set(0, 0.038 * S, zRearFoot);
    railGroup.add(rearCrossbar);

    const rearPlate = makeMesh('rear_spec_plate', makeRoundedBox(0.14 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    rearPlate.position.set(0, 0.038 * S, zRearFoot - 0.036 * S);
    railGroup.add(rearPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rFoot = makeMesh(`rear_foot_cap_${tag}`, makeRoundedBox(0.082 * S, 0.068 * S, 0.088 * S, 0.018 * S, 2, 2.4), matRubber);
        rFoot.position.set(sgn * (L.rearBarW * 0.5 + 0.012 * S), 0.034 * S, zRearFoot);
        railGroup.add(rFoot);
    }

    // ---- 2. Front A-Frame, Casters, Footrests & Flywheel Cage ----
    const frontGroup = makeGroup('rower_front_assembly');
    animGroup.add(frontGroup);

    const neckPoints = [
        [0, L.railY, L.zRailFront - 0.02 * S],
        [0, L.railY + 0.05 * S, L.zRailFront + 0.12 * S],
        [0, L.flywheelY - 0.04 * S, L.zFlywheel - 0.10 * S],
        [0, L.flywheelY, L.zFlywheel]
    ];
    const neckYoke = markNamedPart(makeMesh('front_yoke_spine', makeTaperedTube(neckPoints, [0.046 * S, 0.044 * S, 0.038 * S, 0.036 * S], 14, 10, { profile: 'rect', aspect: 1.15 }), matFrame));
    frontGroup.add(neckYoke);

    const zFrontFoot = L.zRailFront + 0.25 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_leg_strut_${tag}`, [sgn * L.footSpreadX, 0.036 * S, zFrontFoot], [sgn * 0.045 * S, L.railY + 0.045 * S, L.zRailFront + 0.10 * S], [0.028 * S, 0.024 * S], matFrame, { parent: frontGroup, embed: 0.02 * S });
        makeStrutBetween(`front_leg_brace_${tag}`, [sgn * (L.footSpreadX * 0.72), 0.16 * S, zFrontFoot - 0.05 * S], [sgn * 0.05 * S, L.flywheelY - 0.05 * S, L.zFlywheel - 0.08 * S], 0.016 * S, matFrame, { parent: frontGroup, embed: 0.018 * S });
        const fPad = makeMesh(`front_foot_pad_${tag}`, makeRoundedBox(0.086 * S, 0.068 * S, 0.096 * S, 0.018 * S, 2, 2.4), matRubber);
        fPad.position.set(sgn * L.footSpreadX, 0.034 * S, zFrontFoot);
        frontGroup.add(fPad);

        const casterX = sgn * (L.footSpreadX - 0.055 * S);
        const casterZ = zFrontFoot + 0.072 * S;
        makeStrutBetween(`caster_fork_${tag}`, [sgn * (L.footSpreadX - 0.03 * S), 0.046 * S, zFrontFoot + 0.01 * S], [casterX, L.rCaster, casterZ], 0.012 * S, matMetal, { parent: frontGroup, embed: 0.012 * S });
        const casterGeo = makeLatheProfile([[0, -0.016 * S], [L.rCaster, -0.016 * S], [L.rCaster, 0.016 * S], [0, 0.016 * S]], 12);
        const casterWheel = makeMesh(`transport_caster_${tag}`, casterGeo, matRubber);
        casterWheel.rotation.z = Math.PI * 0.5;
        casterWheel.position.set(casterX, L.rCaster, casterZ);
        const casterHub = makeMesh(`transport_caster_hub_${tag}`, makeLatheProfile([[0, -0.019 * S], [L.rCaster * 0.48, -0.019 * S], [L.rCaster * 0.48, 0.019 * S], [0, 0.019 * S]], 10), matAccent);
        casterHub.rotation.z = Math.PI * 0.5;
        casterHub.position.set(casterX, L.rCaster, casterZ);
        frontGroup.add(casterWheel, casterHub);
    }

    const frontTieBar = makeMesh('front_stabilizer_tie', bakeConvexEdgeHighlight(makeRoundedBox(L.footSpreadX * 2.0, 0.044 * S, 0.056 * S, 0.012 * S, 2, L.smooth)), matFrame);
    frontTieBar.position.set(0, 0.044 * S, zFrontFoot);
    frontGroup.add(frontTieBar);

    // Footrests (Foot Stretchers)
    const zFootBar = L.zRailFront + 0.08 * S;
    const footBarY = L.railY + 0.02 * S;
    const footCross = makeMesh('footrest_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.042 * S, 0.048 * S, 0.010 * S, 2, 2.5)), matFrame);
    footCross.position.set(0, footBarY, zFootBar);
    frontGroup.add(footCross);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fpGroup = makeGroup(`footrest_unit_${tag}`);
        fpGroup.position.set(sgn * 0.145 * S, footBarY + 0.04 * S, zFootBar - 0.02 * S);
        fpGroup.rotation.x = -0.68;
        frontGroup.add(fpGroup);

        const plate = markNamedPart(makeMesh(`footrest_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.27 * S, 0.024 * S, 0.012 * S, 2, 2.4)), matShroud));
        const heelCup = makeMesh(`footrest_heel_${tag}`, makeRoundedBox(0.105 * S, 0.046 * S, 0.052 * S, 0.010 * S, 2, 2.4), matRubber);
        heelCup.position.set(0, -0.115 * S, -0.022 * S);
        const strapPts = [
            [-0.058 * S, 0.025 * S, 0.0],
            [-0.046 * S, 0.025 * S, -0.058 * S],
            [0.0, 0.025 * S, -0.072 * S],
            [0.046 * S, 0.025 * S, -0.058 * S],
            [0.058 * S, 0.025 * S, 0.0]
        ];
        const strap = makeMesh(`footrest_strap_${tag}`, makeTaperedTube(strapPts, 0.013 * S, 12, 6, { profile: 'strap', aspect: 0.45 }), matAccent);
        const buckle = makeMesh(`footrest_buckle_${tag}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
        buckle.position.set(sgn * 0.02 * S, 0.025 * S, -0.068 * S);
        fpGroup.add(plate, heelCup, strap, buckle);
    }

    // Flywheel Air Shroud Housing (centered at [0, L.flywheelY, L.zFlywheel])
    const rF = L.rFlywheel;
    const hw = L.flywheelW * 0.5;
    const shroudGeo = makeLatheProfile([
        [rF * 0.72, -hw],
        [rF * 0.96, -hw],
        [rF, -hw * 0.76],
        [rF, hw * 0.76],
        [rF * 0.96, hw],
        [rF * 0.72, hw],
        [rF * 0.72, hw * 0.80],
        [rF * 0.90, hw * 0.80],
        [rF * 0.90, -hw * 0.80],
        [rF * 0.72, -hw * 0.80],
        [rF * 0.72, -hw]
    ], 24);
    const flywheelShroud = markNamedPart(makeMesh('flywheel_shroud', shroudGeo, matShroud));
    flywheelShroud.rotation.z = Math.PI * 0.5;
    flywheelShroud.position.set(0, L.flywheelY, L.zFlywheel);
    frontGroup.add(flywheelShroud);

    const accentRingGeo = makeLatheProfile([
        [rF * 0.985, -0.014 * S],
        [rF * 1.022, -0.012 * S],
        [rF * 1.022, 0.012 * S],
        [rF * 0.985, 0.014 * S],
        [rF * 0.985, -0.014 * S]
    ], 24);
    const accentRing = makeMesh('flywheel_accent_band', accentRingGeo, matAccent);
    accentRing.rotation.z = Math.PI * 0.5;
    accentRing.position.set(0, L.flywheelY, L.zFlywheel);
    frontGroup.add(accentRing);

    const ledRingGeo = makeLatheProfile([
        [rF * 0.74, hw + 0.002 * S],
        [rF * 0.78, hw + 0.002 * S],
        [rF * 0.78, hw + 0.008 * S],
        [rF * 0.74, hw + 0.008 * S],
        [rF * 0.74, hw + 0.002 * S]
    ], 24);
    const ledRing = makeMesh('flywheel_led_ring', ledRingGeo, matGlow, false);
    ledRing.rotation.z = Math.PI * 0.5;
    ledRing.position.set(0, L.flywheelY, L.zFlywheel);
    frontGroup.add(ledRing);

    // Side grille spokes on +X intake face & solid damper backing cap on -X face
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI;
        const spoke = makeMesh(`intake_grille_bar_${i}`, makeRoundedBox(0.012 * S, rF * 1.56, 0.014 * S, 0.004 * S, 1, 2.5), matFrame);
        spoke.position.set(hw - 0.006 * S, L.flywheelY, L.zFlywheel);
        spoke.rotation.x = ang;
        frontGroup.add(spoke);
    }

    const damperCapGeo = makeLatheProfile([
        [0, 0],
        [rF * 0.75, 0],
        [rF * 0.75, 0.018 * S],
        [rF * 0.70, 0.022 * S],
        [0, 0.022 * S]
    ], 20);
    const damperCap = markNamedPart(makeMesh('damper_housing_cap', damperCapGeo, matFrame));
    damperCap.rotation.z = Math.PI * 0.5;
    damperCap.position.set(-hw + 0.004 * S, L.flywheelY, L.zFlywheel);
    frontGroup.add(damperCap);

    mountSurfaceDecal('damper_dial_decal', damperCap, damperDecalMat, [rF * 1.32, rF * 1.32], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: frontGroup
    });

    // ---- 3. Rotary Flywheel Rotor & Damper Lever Pivots ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('flywheel_rotor_pivot', animGroup, [0, L.flywheelY, L.zFlywheel], {
        role: 'flywheel_spin', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'x' }
    }));

    const hubGeo = makeLatheProfile([
        [0, -hw * 0.70],
        [0.056 * S, -hw * 0.70],
        [0.064 * S, -hw * 0.45],
        [0.064 * S, hw * 0.45],
        [0.056 * S, hw * 0.70],
        [0, hw * 0.70]
    ], 16);
    const rotorHub = makeMesh('flywheel_rotor_hub', hubGeo, matRotor);
    rotorHub.rotation.z = Math.PI * 0.5;
    rotorPivot.add(rotorHub);

    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const blade = makeMesh(`flywheel_blade_${i}`, makeRoundedBox(L.flywheelW * 0.62, rF * 0.68, 0.014 * S, 0.004 * S, 1, 2.5), matRotor);
        const rMid = rF * 0.48;
        blade.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
        blade.rotation.set(ang, 0.28, 0);
        rotorPivot.add(blade);
    }

    const damperPivot = markNamedPart(mountPivotAtLocal('damper_lever_pivot', animGroup, [-hw - 0.016 * S, L.flywheelY, L.zFlywheel], {
        role: 'damper_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const damperOff = makeOffsetGroup(damperPivot, 'damper_lever_offset', { rot: [-0.28, 0, 0] });
    const damperArm = makeMesh('damper_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, rF * 0.82, 0.026 * S, 0.005 * S, 1, 2.5)), matMetal);
    damperArm.position.set(0, rF * 0.40, 0);
    const damperTab = makeMesh('damper_lever_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.038 * S, 0.008 * S, 2, 2.4)), matAccent);
    damperTab.position.set(-0.008 * S, rF * 0.80, 0);
    damperOff.add(damperArm, damperTab);

    // Chain Housing Fairing & Handle Dock Cradle
    const chainGuard = makeMesh('chain_guard_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.28 * S, 0.016 * S, 2, L.smooth)), matFrame);
    chainGuard.position.set(0, L.handleY + 0.01 * S, (L.zChainPort + L.zFlywheel) * 0.5 - 0.02 * S);
    const dockCradle = makeMesh('handle_dock_cradle', makeRoundedBox(0.11 * S, 0.055 * S, 0.056 * S, 0.012 * S, 2, 2.4), matRubber);
    dockCradle.position.set(0, L.handleY - 0.006 * S, L.zHandleRest + 0.022 * S);
    frontGroup.add(chainGuard, dockCradle);

    // ---- 4. Sliding Seat Carriage (Prismatic Slide) ----
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.seatBaseY, L.zSeatCatch], {
        role: 'seat_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.seatStroke, 0] }, defaultOpenRatio: strokeProgress
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_slide_offset', { pos: [0, 0, -strokeProgress * L.seatStroke] });

    const carriageChassis = markNamedPart(makeMesh('seat_carriage_bracket', bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.068 * S, 0.048 * S, 0.21 * S, 0.010 * S, 2, 2.5)), matFrame));
    carriageChassis.position.set(0, 0.014 * S, 0);
    seatOff.add(carriageChassis);

    const rRoller = 0.022 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const rollerGeo = makeLatheProfile([[0, -0.012 * S], [rRoller, -0.012 * S], [rRoller, 0.012 * S], [0, 0.012 * S]], 10);
            const roller = makeMesh(`seat_roller_${rTag}`, rollerGeo, matMetal);
            roller.rotation.z = Math.PI * 0.5;
            roller.position.set(sx * (L.railW * 0.5 + 0.022 * S), -0.008 * S, sz * 0.072 * S);
            seatOff.add(roller);
        }
    }

    const seatPad = markNamedPart(makeMesh('ergonomic_seat_pad', makeRoundedBox(0.32 * S, 0.052 * S, 0.24 * S, 0.022 * S, 3, 2.2), matSeat));
    seatPad.position.set(0, 0.050 * S, 0);
    const seatTrim = makeMesh('seat_accent_stripe', makeRoundedBox(0.28 * S, 0.014 * S, 0.21 * S, 0.006 * S, 2, 2.4), matAccent);
    seatTrim.position.set(0, 0.028 * S, 0);
    seatOff.add(seatPad, seatTrim);

    // ---- 5. Pull Handle & Taut Steel Chain (Prismatic Slide) ----
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pull_pivot', animGroup, [0, L.handleY, L.zHandleRest], {
        role: 'handle_pull', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.handleStroke, 0] }, defaultOpenRatio: strokeProgress
    }));
    const handleOff = makeOffsetGroup(handlePivot, 'handle_pull_offset', { pos: [0, 0, -strokeProgress * L.handleStroke] });

    const handlePts = [
        [-0.22 * S, 0, -0.024 * S],
        [-0.10 * S, 0, 0],
        [0, 0, 0.006 * S],
        [0.10 * S, 0, 0],
        [0.22 * S, 0, -0.024 * S]
    ];
    const handleBar = markNamedPart(makeMesh('rowing_handle_bar', makeTaperedTube(handlePts, 0.016 * S, 16, 10), matGrip));
    const handleClevis = makeMesh('handle_chain_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5)), matMetal);
    handleClevis.position.set(0, 0, 0.022 * S);
    handleOff.add(handleBar, handleClevis);

    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`handle_endcap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.038 * S, 0.038 * S, 0.010 * S, 2, 2.4), matAccent);
        cap.position.set(sgn * 0.225 * S, 0, -0.025 * S);
        handleOff.add(cap);
    }

    const zHandleCurr = L.zHandleRest - strokeProgress * L.handleStroke;
    makeStrutBetween('drive_pull_chain', [0, L.handleY, zHandleCurr + 0.028 * S], [0, L.handleY, L.zChainPort + 0.04 * S], 0.007 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

    // ---- 6. Optional Articulated Performance Monitor (Structure Knob) ----
    let monitorSocketParent = frontGroup;
    let monitorSocketPos = [0, L.flywheelY + L.rFlywheel + 0.02 * S, L.zFlywheel - 0.06 * S];

    if (hasPerformanceMonitor) {
        const armPts = [
            [0, L.flywheelY + 0.04 * S, L.zFlywheel - 0.14 * S],
            [0, L.flywheelY + 0.20 * S, L.zRailFront + 0.14 * S],
            [0, L.monPivotY - 0.02 * S, L.monPivotZ]
        ];
        const monArm = markNamedPart(makeMesh('monitor_support_arm', makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.018 * S], 14, 10), matFrame));
        frontGroup.add(monArm);

        const monPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.monPivotY, L.monPivotZ], {
            role: 'monitor_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-35, 35] }
        }));
        const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.20, 0, 0] });

        const monBody = markNamedPart(makeMesh('performance_monitor_body', makeRecessedPanel(0.205 * S, 0.235 * S, 0.042 * S, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' }), matFrame));
        monBody.position.set(0, 0.075 * S, 0);
        monOff.add(monBody);

        mountSurfaceDecal('pm_telemetry_screen', monBody, screenDecalMat, [0.156 * S, 0.168 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.012 * S, offsetUV: [0, 0.012 * S], parent: monOff
        });

        for (let b = 0; b < 4; b++) {
            const btn = makeMesh(`monitor_btn_${b}`, makeRoundedBox(0.028 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5), b === 0 ? matAccent : matRubber);
            btn.position.set((-0.054 + b * 0.036) * S, -0.022 * S, -0.022 * S);
            monOff.add(btn);
        }

        const monBackRib = makeMesh('monitor_back_trim', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.155 * S, 0.016 * S, 0.006 * S, 2, 2.5)), matShroud);
        monBackRib.position.set(0, 0.075 * S, 0.024 * S);
        const monStatusLed = makeMesh('monitor_status_led', makeRoundedBox(0.056 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        monStatusLed.position.set(0, 0.168 * S, 0.022 * S);
        const phoneCradle = makeMesh('device_holder_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.026 * S, 0.038 * S, 0.007 * S, 2, 2.4)), matRubber);
        phoneCradle.position.set(0, 0.204 * S, -0.004 * S);
        monOff.add(monBackRib, monStatusLed, phoneCradle);

        monitorSocketParent = monOff;
        monitorSocketPos = [0, 0.218 * S, -0.004 * S];
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('seat_point', seatOff, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('grip_handle', handleOff, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('monitor_slot', monitorSocketParent, monitorSocketPos, [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(frontGroup, { name: 'col_rower_front', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(railGroup, { name: 'col_rower_rail', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatOff, { name: 'col_rower_seat', type: 'box', parentNode: seatOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}