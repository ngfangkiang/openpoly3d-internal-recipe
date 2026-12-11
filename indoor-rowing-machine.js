// Asset: indoor_rowing_machine | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'indoor_rowing_machine',
    name: 'Indoor Rowing Machine',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_cardio_equipment', 'sliding_seat', 'articulated_monitor', 'rotary_flywheel'],
    sceneTags: ['rowing_machine', 'ergometer', 'gym', 'fitness', 'cardio', 'equipment', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_graphite', options: ['pro_graphite', 'gym_crimson', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.40, step: 0.05 },
        hasPerformanceMonitor: { type: 'boolean', group: 'structure', default: true },
        strokeProgress: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Graphite Ergometer', values: { colorway: 'pro_graphite', accentColor: '', railLength: 2.15, hasPerformanceMonitor: true, strokeProgress: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Rower', values: { colorway: 'nordic_ash', accentColor: '', railLength: 1.85, hasPerformanceMonitor: false, strokeProgress: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Club Extended Pull', values: { colorway: 'gym_crimson', accentColor: '', railLength: 2.40, hasPerformanceMonitor: true, strokeProgress: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Telemetry Session', values: { colorway: 'pro_graphite', accentColor: '#00E5FF', railLength: 2.25, hasPerformanceMonitor: true, strokeProgress: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Training Rig', values: { colorway: 'nordic_ash', accentColor: '#FF9E2C', railLength: 2.05, hasPerformanceMonitor: false, strokeProgress: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'commercial_treadmill', 'kettlebell_storage_rack', 'stationary_spin_bike'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_graphite', 'gym_crimson', 'nordic_ash'], 'pro_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 1.85, 2.40, 2.15);
    const hasPerformanceMonitor = options.hasPerformanceMonitor !== undefined ? Boolean(options.hasPerformanceMonitor) : true;
    const strokeProgress = clamp(options.strokeProgress, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, railLength, hasPerformanceMonitor, strokeProgress, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_graphite: { primary: '#323842', steel: '#BCC6D1', rubber: '#22262C', strap: '#3B4452', accent: '#E05A2B', bottle: '#2F6FD6', glow: '#00E5FF' },
        gym_crimson: { primary: '#2B2F36', steel: '#C8D0D8', rubber: '#1E2126', strap: '#42383B', accent: '#C93B4B', bottle: '#D4A24C', glow: '#FF9E2C' },
        nordic_ash: { primary: '#9C6B3F', steel: '#C2CCD6', rubber: '#2A2E35', strap: '#5A3A22', accent: '#3B8C5A', bottle: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_graphite;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = railLength * S;
    const halfLen = totalLen * 0.5;
    const rearFootZ = -halfLen + 0.10 * S;
    const flyZ = halfLen - 0.28 * S;
    const hubZ = flyZ - 0.56 * S;
    const frontFootZ = flyZ - 0.34 * S;
    const railSpan = hubZ - rearFootZ;
    const seatFrontZ = hubZ - 0.24 * S;
    const seatStroke = Math.max(0.32 * S, railSpan - 0.44 * S);
    const handleStroke = Math.min(0.62 * S, seatStroke * 0.85);

    const L = strictLayout({
        S, totalLen, halfLen, rearFootZ, frontFootZ, hubZ, flyZ, railSpan,
        railY: 0.33 * S, railW: 0.094 * S, railH: 0.088 * S,
        seatBaseY: 0.39 * S, seatTopLocalY: 0.056 * S, seatFrontZ, seatStroke,
        flyY: 0.47 * S, rDrum: 0.235 * S, drumHalfW: 0.082 * S,
        frontFootW: 0.58 * S, rearFootW: 0.52 * S, footBarY: 0.044 * S,
        rWheel: 0.044 * S,
        chainExitZ: hubZ + 0.18 * S, handleRestZ: hubZ + 0.06 * S, handleRestY: 0.54 * S, handleStroke,
        smooth: roleProfile.smoothness || 2.55,
        weather: roleProfile.weatheringPreset || 'subtle'
    });

    const isWoodFrame = colorway === 'nordic_ash';
    const matFrame = makeMat('mat_rower_frame', isWoodFrame ? 'wood_natural' : 'primary_surface', {
        color: pal.primary,
        roughness: isWoodFrame ? 0.68 : 0.42,
        metalness: isWoodFrame ? 0.04 : 0.28,
        hdrMetalness: isWoodFrame ? 0.04 : 0.55,
        microKind: isWoodFrame ? 'wood' : 'panel_lines',
        weathering: L.weather
    });
    const matSteel = makeMat('mat_rower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: L.weather
    });
    const matRotor = makeMat('mat_rower_rotor', 'metal_hardware', {
        color: '#49525E', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_rower_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_rower_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_rower_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.32, metalness: 0.16, hdrMetalness: 0.35
    });
    const matBottle = makeMat('mat_rower_bottle', 'primary_surface', {
        color: pal.bottle, roughness: 0.38, metalness: 0.08
    });
    const matGlow = makeMat('mat_rower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDamperDecal = makeCanvasDecal('mat_rower_damper_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#262B33';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6B7686';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.75 + (i / 9) * Math.PI * 1.15;
            const x1 = cx + Math.cos(a) * r * 0.62, y1 = cy + Math.sin(a) * r * 0.62;
            const x2 = cx + Math.cos(a) * r * 0.80, y2 = cy + Math.sin(a) * r * 0.80;
            ctx.strokeStyle = i >= 7 ? accentHex : '#D4DDE8';
            ctx.lineWidth = w * 0.024;
            ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        ctx.fillStyle = '#DCE4EE';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERG-10', cx, cy - h * 0.04, w * 0.54);
        ctx.fillStyle = accentHex;
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('DAMPER', cx, cy + h * 0.15, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

    const matScreenDecal = makeCanvasDecal('mat_rower_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F1822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#8FA4B8';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PACE /500M', 28, 48, 220);
        ctx.fillText('S/M', 360, 48, 120);
        ctx.fillStyle = '#EAF6FF';
        ctx.font = 'bold 84px monospace';
        ctx.fillText('1:52.4', 28, 134, 310);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 74px monospace';
        ctx.fillText('28', 360, 132, 120);
        ctx.strokeStyle = '#28394B';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(26, 162); ctx.lineTo(w - 26, 162); ctx.stroke();
        ctx.fillStyle = '#8FA4B8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('WATTS 248   DIST 2000M', 28, 198, w - 56);
        const bars = [0.35, 0.55, 0.78, 0.94, 0.88, 0.72, 0.56, 0.42, 0.30, 0.22];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 110;
            ctx.fillStyle = i >= 2 && i <= 5 ? glowHex : '#3B5C78';
            ctx.fillRect(30 + i * 45, h - 32 - bh, 32, bh);
        }
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_graphite;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rower_frame) matByName.mat_rower_frame.color.set(p.primary);
        if (matByName.mat_rower_steel) matByName.mat_rower_steel.color.set(p.steel);
        if (matByName.mat_rower_rubber) matByName.mat_rower_rubber.color.set(p.rubber);
        if (matByName.mat_rower_strap) matByName.mat_rower_strap.color.set(p.strap);
        if (matByName.mat_rower_accent) matByName.mat_rower_accent.color.set(aHex);
        if (matByName.mat_rower_bottle) matByName.mat_rower_bottle.color.set(p.bottle);
        if (matByName.mat_rower_glow) {
            matByName.mat_rower_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rower_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_rower_glow, gHex, 1.55);
        }
        if (matByName.mat_rower_screen_decal) {
            setDayEmissive(matByName.mat_rower_screen_decal, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_rower_screen_decal, '#FFFFFF', 0.95);
        }
    });

    const frameGroup = makeGroup('rower_frame_group');
    animGroup.add(frameGroup);

    // 1. Rear & Front Floor Stabilizers + Transport Wheels
    const rearFootBar = markNamedPart(makeMesh('rear_stabilizer_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rearFootW, 0.044 * S, 0.068 * S, 0.012 * S, 2, L.smooth)), matFrame));
    rearFootBar.position.set(0, L.footBarY, L.rearFootZ);
    const frontFootBar = markNamedPart(makeMesh('front_stabilizer_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.frontFootW, 0.046 * S, 0.072 * S, 0.012 * S, 2, L.smooth)), matFrame));
    frontFootBar.position.set(0, L.footBarY, L.frontFootZ);
    frameGroup.add(rearFootBar, frontFootBar);

    const padGeo = makeRoundedBox(0.088 * S, 0.034 * S, 0.096 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rPad = makeMesh(`rear_foot_pad_${tag}`, padGeo, matRubber);
        rPad.position.set(sx * (L.rearFootW * 0.5 - 0.036 * S), 0.017 * S, L.rearFootZ);
        const fPad = makeMesh(`front_foot_pad_${tag}`, padGeo, matRubber);
        fPad.position.set(sx * (L.frontFootW * 0.5 - 0.036 * S), 0.017 * S, L.frontFootZ);
        frameGroup.add(rPad, fPad);

        makeStrutBetween(`rear_leg_strut_${tag}`, [sx * (L.rearFootW * 0.34), L.footBarY + 0.01 * S, L.rearFootZ], [sx * 0.042 * S, L.railY - 0.012 * S, L.rearFootZ + 0.055 * S], [0.022 * S, 0.020 * S], matFrame, { parent: frameGroup, embed: 0.016 * S });
        makeStrutBetween(`front_leg_strut_${tag}`, [sx * (L.frontFootW * 0.38), L.footBarY + 0.01 * S, L.frontFootZ], [sx * 0.095 * S, L.railY + 0.02 * S, L.hubZ + 0.04 * S], [0.026 * S, 0.022 * S], matFrame, { parent: frameGroup, embed: 0.018 * S });

        // Front transport caster wheels
        const wx = sx * (L.frontFootW * 0.36);
        const wz = L.frontFootZ + 0.068 * S;
        makeStrutBetween(`caster_bracket_${tag}`, [wx, L.footBarY, L.frontFootZ + 0.02 * S], [wx, L.rWheel + 0.008 * S, wz], 0.014 * S, matSteel, { parent: frameGroup, embed: 0.012 * S });
        const wheelGeo = makeLatheProfile([[0, -0.016 * S], [L.rWheel, -0.016 * S], [L.rWheel, 0.016 * S], [0, 0.016 * S]], 12);
        const wheelMesh = makeMesh(`transport_wheel_${tag}`, wheelGeo, matRubber);
        wheelMesh.rotation.z = Math.PI * 0.5;
        wheelMesh.position.set(wx, L.rWheel + 0.008 * S, wz);
        const wheelHubGeo = makeLatheProfile([[0, -0.019 * S], [L.rWheel * 0.48, -0.019 * S], [L.rWheel * 0.48, 0.019 * S], [0, 0.019 * S]], 10);
        const wheelHub = makeMesh(`transport_wheel_hub_${tag}`, wheelHubGeo, matAccent);
        wheelHub.rotation.z = Math.PI * 0.5;
        wheelHub.position.set(wx, L.rWheel + 0.008 * S, wz);
        frameGroup.add(wheelMesh, wheelHub);
        wheelGeo.dispose(); wheelHubGeo.dispose();
    }
    padGeo.dispose();

    // 2. Monorail Spine, Stainless Slide Track & Quick-Release Coupler Hub
    const railMidZ = (L.rearFootZ + L.hubZ) * 0.5;
    const monoRail = markNamedPart(makeMesh('monorail_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railSpan + 0.08 * S, 0.014 * S, 2, L.smooth)), matFrame));
    monoRail.position.set(0, L.railY, railMidZ);
    const slideTrack = markNamedPart(makeMesh('monorail_steel_track', bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.016 * S, 0.014 * S, L.railSpan + 0.04 * S, 0.004 * S, 1, 2.6)), matSteel));
    slideTrack.position.set(0, L.railY + L.railH * 0.5 + 0.006 * S, railMidZ);
    const rearCap = makeMesh('monorail_rear_cap', makeRoundedBox(L.railW + 0.016 * S, L.railH + 0.016 * S, 0.042 * S, 0.012 * S, 2, 2.4), matRubber);
    rearCap.position.set(0, L.railY, L.rearFootZ - 0.042 * S);
    const rearStopBump = makeMesh('seat_stop_rear', makeRoundedBox(0.056 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.4), matRubber);
    rearStopBump.position.set(0, L.railY + L.railH * 0.5 + 0.022 * S, L.rearFootZ + 0.035 * S);
    const frontStopBump = makeMesh('seat_stop_front', makeRoundedBox(0.056 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.4), matRubber);
    frontStopBump.position.set(0, L.railY + L.railH * 0.5 + 0.022 * S, L.hubZ - 0.055 * S);
    frameGroup.add(monoRail, slideTrack, rearCap, rearStopBump, frontStopBump);

    // Central Quick-Release Frame Coupler & Utility Tray
    const hubBlock = markNamedPart(makeMesh('central_frame_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.18 * S, 0.016 * S, 2, L.smooth)), matFrame));
    hubBlock.position.set(0, L.railY + 0.018 * S, L.hubZ + 0.04 * S);
    const lockCollar = makeMesh('frame_lock_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.125 * S, 0.068 * S, 0.010 * S, 2, 2.6)), matSteel);
    lockCollar.position.set(0, L.railY + 0.01 * S, L.hubZ - 0.02 * S);
    const lockKnob = makeMesh('frame_lock_knob', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.028 * S], [0.014 * S, 0.036 * S], [0, 0.036 * S]], 10), matAccent);
    lockKnob.rotation.z = -Math.PI * 0.5;
    lockKnob.position.set(0.072 * S, L.railY + 0.01 * S, L.hubZ - 0.02 * S);
    frameGroup.add(hubBlock, lockCollar, lockKnob);

    // Forward Flywheel Neck Boom & Lower Triangulation Brace
    makeStrutBetween('flywheel_main_boom', [0, L.railY + 0.03 * S, L.hubZ + 0.06 * S], [0, L.flyY, L.flyZ], [0.054 * S, 0.046 * S], matFrame, { parent: frameGroup, embed: 0.035 * S });
    makeStrutBetween('flywheel_lower_brace', [0, L.footBarY + 0.015 * S, L.frontFootZ], [0, L.flyY - 0.12 * S, L.flyZ - 0.06 * S], [0.026 * S, 0.024 * S], matSteel, { parent: frameGroup, embed: 0.020 * S });

    // Chain Housing Shroud & Handle Cradle
    const chainNeck = markNamedPart(makeMesh('chain_guard_neck', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.125 * S, 0.42 * S, 0.018 * S, 2, L.smooth)), matFrame));
    chainNeck.position.set(0, L.handleRestY - 0.045 * S, (L.hubZ + L.flyZ) * 0.5 - 0.04 * S);
    chainNeck.rotation.x = 0.24;
    const accentStripe = makeMesh('neck_accent_stripe', makeRoundedBox(0.122 * S, 0.022 * S, 0.28 * S, 0.005 * S, 1, 2.6), matAccent);
    accentStripe.position.set(0, L.handleRestY - 0.028 * S, (L.hubZ + L.flyZ) * 0.5 - 0.02 * S);
    accentStripe.rotation.x = 0.24;
    const exitRollerGeo = makeLatheProfile([[0, -0.028 * S], [0.024 * S, -0.028 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]], 10);
    const exitRoller = makeMesh('chain_exit_roller', exitRollerGeo, matSteel);
    exitRoller.rotation.z = Math.PI * 0.5;
    exitRoller.position.set(0, L.handleRestY, L.chainExitZ);
    frameGroup.add(chainNeck, accentStripe, exitRoller);
    exitRollerGeo.dispose();

    for (const sx of [-1, 1]) {
        const hook = makeMesh(`handle_cradle_hook_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.046 * S, 0.044 * S, 0.006 * S, 1, 2.5), matRubber);
        hook.position.set(sx * 0.068 * S, L.handleRestY + 0.018 * S, L.handleRestZ + 0.022 * S);
        frameGroup.add(hook);
    }

    // 3. Flywheel Fan Shroud, Concentric Spinning Rotor & Damper Lever
    const drumProfile = [
        [0, -L.drumHalfW],
        [L.rDrum * 0.72, -L.drumHalfW],
        [L.rDrum * 0.96, -L.drumHalfW * 0.76],
        [L.rDrum, -L.drumHalfW * 0.45],
        [L.rDrum, L.drumHalfW * 0.45],
        [L.rDrum * 0.96, L.drumHalfW * 0.76],
        [L.rDrum * 0.72, L.drumHalfW],
        [0, L.drumHalfW]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 24);
    const flywheelShroud = markNamedPart(makeMesh('flywheel_drum_shroud', drumGeo, matFrame));
    flywheelShroud.rotation.z = Math.PI * 0.5;
    flywheelShroud.position.set(0, L.flyY, L.flyZ);
    frameGroup.add(flywheelShroud);
    drumGeo.dispose();

    const ventRingGeo = makeLatheProfile([
        [0, -L.drumHalfW - 0.008 * S],
        [L.rDrum * 0.66, -L.drumHalfW - 0.008 * S],
        [L.rDrum * 0.68, -L.drumHalfW + 0.002 * S],
        [L.rDrum * 0.68, L.drumHalfW - 0.002 * S],
        [L.rDrum * 0.66, L.drumHalfW + 0.008 * S],
        [0, L.drumHalfW + 0.008 * S]
    ], 20);
    const ventCaps = makeMesh('flywheel_hub_caps', ventRingGeo, matSteel);
    ventCaps.rotation.z = Math.PI * 0.5;
    ventCaps.position.set(0, L.flyY, L.flyZ);
    frameGroup.add(ventCaps);
    ventRingGeo.dispose();

    const gaugeD = L.rDrum * 1.12;
    mountSurfaceDecal('flywheel_damper_decal_l', ventCaps, matDamperDecal, [gaugeD, gaugeD], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S });
    mountSurfaceDecal('flywheel_damper_decal_r', ventCaps, matDamperDecal, [gaugeD, gaugeD], { face: '-x', shape: 'circle', surfaceOffset: 0.005 * S });

    // Concentric Rotary Flywheel Pivot (Local [0, 0, 0] centered)
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'flywheel_spin', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'x' }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -L.drumHalfW - 0.016 * S], [0.044 * S, -L.drumHalfW - 0.016 * S], [0.044 * S, L.drumHalfW + 0.016 * S], [0, L.drumHalfW + 0.016 * S]], 12);
    const rotorHub = makeMesh('flywheel_rotor_axle', rotorHubGeo, matRotor);
    rotorHub.rotation.z = Math.PI * 0.5;
    flywheelPivot.add(rotorHub);
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.drumHalfW * 2.08, 0.024 * S, 0.068 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const blade = makeMesh(`flywheel_fin_${i + 1}`, bladeGeo, matRotor);
        const rBlade = L.rDrum * 0.84;
        blade.position.set(0, Math.sin(ang) * rBlade, Math.cos(ang) * rBlade);
        blade.rotation.x = -ang + 0.25;
        flywheelPivot.add(blade);
    }
    bladeGeo.dispose();

    // Articulated Resistance Damper Lever on +X side of Flywheel
    const damperPivot = markNamedPart(mountPivotAtLocal('damper_lever_pivot', animGroup, [L.drumHalfW + 0.012 * S, L.flyY, L.flyZ], {
        role: 'damper_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-40, 40] }
    }));
    const damperOff = makeOffsetGroup(damperPivot, 'damper_lever_offset', { rot: [-0.28 + strokeProgress * 0.45, 0, 0] });
    const damperArm = makeMesh('damper_lever_arm', makeRoundedBox(0.016 * S, 0.032 * S, L.rDrum * 0.96, 0.005 * S, 1, 2.5), matSteel);
    damperArm.position.set(0.008 * S, 0, L.rDrum * 0.44);
    const damperKnob = makeMesh('damper_lever_knob', makeRoundedBox(0.038 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.4), matAccent);
    damperKnob.position.set(0.016 * S, 0, L.rDrum * 0.92);
    damperOff.add(damperArm, damperKnob);

    // Subtle Status LED Ring on Front Flywheel Spine (Night Mode Accent)
    const ledStrip = makeMesh('flywheel_status_led', makeRoundedBox(0.032 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.6), matGlow, false);
    ledStrip.position.set(0, L.flyY + L.rDrum + 0.004 * S, L.flyZ);
    frameGroup.add(ledStrip);

    // 4. Ergonomic Footplates, Heel Cups & Woven Foot Straps
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fpGroup = makeGroup(`footplate_assembly_${tag}`);
        fpGroup.position.set(sx * 0.145 * S, L.railY + 0.035 * S, L.hubZ + 0.07 * S);
        fpGroup.rotation.x = -0.68;
        frameGroup.add(fpGroup);

        const plate = markNamedPart(makeMesh(`footplate_deck_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.022 * S, 0.30 * S, 0.010 * S, 2, 2.4)), matFrame));
        const tread = makeMesh(`footplate_tread_${tag}`, makeRoundedBox(0.098 * S, 0.012 * S, 0.25 * S, 0.004 * S, 1, 2.5), matRubber);
        tread.position.set(0, 0.014 * S, 0.005 * S);
        const heelCup = makeMesh(`footplate_heel_cup_${tag}`, makeRoundedBox(0.116 * S, 0.052 * S, 0.034 * S, 0.010 * S, 2, 2.3), matAccent);
        heelCup.position.set(0, 0.026 * S, -0.138 * S);

        const strapPts = [
            [-0.062 * S, 0.006 * S, 0.045 * S],
            [-0.056 * S, 0.052 * S, 0.045 * S],
            [0, 0.064 * S, 0.045 * S],
            [0.056 * S, 0.052 * S, 0.045 * S],
            [0.062 * S, 0.006 * S, 0.045 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 0.32 });
        const strapMesh = makeMesh(`foot_strap_${tag}`, strapGeo, matStrap);
        const buckle = makeMesh(`foot_buckle_${tag}`, makeRoundedBox(0.034 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.6), matSteel);
        buckle.position.set(sx * 0.026 * S, 0.065 * S, 0.045 * S);
        fpGroup.add(plate, tread, heelCup, strapMesh, buckle);
        strapGeo.dispose();

        makeStrutBetween(`footplate_bridge_${tag}`, [sx * 0.08 * S, L.railY + 0.015 * S, L.hubZ + 0.06 * S], [sx * 0.145 * S, L.railY + 0.032 * S, L.hubZ + 0.07 * S], 0.022 * S, matSteel, { parent: frameGroup, embed: 0.016 * S });
    }

    // 5. Contoured Sliding Seat (Prismatic Slide along -Z)
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.seatBaseY, L.seatFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.seatStroke, 0] }, defaultOpenRatio: strokeProgress
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_slide_offset', { pos: [0, 0, -strokeProgress * L.seatStroke] });

    const carriage = makeMesh('seat_roller_carriage', bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.052 * S, 0.195 * S, 0.010 * S, 2, 2.5)), matSteel);
    carriage.position.set(0, -0.022 * S, 0);
    seatOff.add(carriage);

    const rRoller = 0.022 * S;
    const rollerGeo = makeLatheProfile([[0, -0.012 * S], [rRoller, -0.012 * S], [rRoller, 0.012 * S], [0, 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`seat_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matAccent);
            roller.rotation.z = Math.PI * 0.5;
            roller.position.set(sx * (L.railW * 0.5 + 0.016 * S), -0.044 * S, sz * 0.064 * S);
            seatOff.add(roller);
        }
    }
    rollerGeo.dispose();

    const seatPan = markNamedPart(makeMesh('seat_ergo_cushion', makeRoundedBox(0.32 * S, 0.056 * S, 0.26 * S, 0.024 * S, 3, 2.2), matRubber));
    seatPan.position.set(0, 0.026 * S, 0);
    const seatBolster = makeMesh('seat_rear_bolster', makeRoundedBox(0.28 * S, 0.036 * S, 0.068 * S, 0.016 * S, 2, 2.2), matRubber);
    seatBolster.position.set(0, 0.044 * S, -0.095 * S);
    seatBolster.rotation.x = 0.22;
    const seatTrim = makeMesh('seat_side_trim', makeRoundedBox(0.326 * S, 0.014 * S, 0.21 * S, 0.005 * S, 1, 2.5), matAccent);
    seatTrim.position.set(0, 0.012 * S, 0);
    seatOff.add(seatPan, seatBolster, seatTrim);

    // 6. Ergonomic Pull Handle & Dynamic Drive Chain (Prismatic Slide)
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_slide_pivot', animGroup, [0, L.handleRestY, L.handleRestZ], {
        role: 'handle_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.handleStroke, 0] }, defaultOpenRatio: strokeProgress
    }));
    const handleOff = makeOffsetGroup(handlePivot, 'handle_slide_offset', { pos: [0, 0, -strokeProgress * L.handleStroke] });

    const handlePts = [
        [-0.23 * S, 0, -0.028 * S],
        [-0.11 * S, 0, -0.006 * S],
        [0, 0, 0],
        [0.11 * S, 0, -0.006 * S],
        [0.23 * S, 0, -0.028 * S]
    ];
    const handleBarGeo = makeTaperedTube(handlePts, 0.018 * S, 16, 10);
    const handleBar = markNamedPart(makeMesh('rowing_pull_handle', handleBarGeo, matRubber));
    const handleYoke = makeMesh('handle_chain_yoke', makeRoundedBox(0.052 * S, 0.038 * S, 0.048 * S, 0.008 * S, 2, 2.5), matSteel);
    handleYoke.position.set(0, 0, 0.018 * S);
    handleOff.add(handleBar, handleYoke);
    handleBarGeo.dispose();

    const curHandleZ = L.handleRestZ - strokeProgress * L.handleStroke;
    makeStrutBetween('drive_chain_span', [0, L.handleRestY, L.chainExitZ], [0, L.handleRestY, curHandleZ + 0.022 * S], 0.008 * S, matSteel, { parent: frameGroup, embed: 0.012 * S });

    // 7. Articulated Performance Monitor (Structure Toggle)
    if (hasPerformanceMonitor) {
        const monPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [0, L.flyY + 0.14 * S, L.flyZ - 0.14 * S], {
            role: 'hinge_arm', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-30, 25] }
        }));
        const monOff = makeOffsetGroup(monPivot, 'monitor_arm_offset', { rot: [strokeProgress * 0.14, 0, 0] });

        const armPts = [
            [0, 0, 0],
            [0, 0.16 * S, -0.08 * S],
            [0, 0.30 * S, -0.14 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.022 * S, 0.020 * S], 12, 8);
        const armMesh = makeMesh('monitor_support_arm', armGeo, matSteel);
        monOff.add(armMesh);
        armGeo.dispose();

        const monBody = markNamedPart(makeMesh('performance_monitor_body', makeRecessedPanel(0.24 * S, 0.175 * S, 0.046 * S, 0.020 * S, 0.014 * S, 0.008 * S, { face: '-z' }), matFrame));
        monBody.position.set(0, 0.34 * S, -0.155 * S);
        monBody.rotation.x = 0.24;
        const monRearFin = makeMesh('monitor_rear_heatsink', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matSteel);
        monRearFin.position.set(0, 0.34 * S, -0.128 * S);
        monRearFin.rotation.x = 0.24;
        const monLed = makeMesh('monitor_status_led', makeRoundedBox(0.044 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
        monLed.position.set(0, 0.415 * S, -0.156 * S);
        monLed.rotation.x = 0.24;
        monOff.add(monBody, monRearFin, monLed);

        mountSurfaceDecal('monitor_telemetry_screen', monBody, matScreenDecal, [0.185 * S, 0.128 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.003 * S
        });

        for (let b = 0; b < 4; b++) {
            const btn = makeMesh(`monitor_btn_${b + 1}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4), b === 0 ? matAccent : matRubber);
            btn.position.set(-0.098 * S, 0.382 * S - b * 0.026 * S, -0.178 * S + (b - 1.5) * 0.006 * S);
            btn.rotation.x = 0.24;
            monOff.add(btn);
        }
    }

    // 8. Hero Asymmetry: Side Hydration Bottle Caddy & Insulated Gym Bottle (+X Front Leg)
    const caddyX = L.frontFootW * 0.35;
    const caddyY = 0.20 * S;
    const caddyZ = L.frontFootZ - 0.04 * S;
    makeStrutBetween('bottle_caddy_mount', [caddyX - 0.04 * S, caddyY, L.frontFootZ], [caddyX + 0.03 * S, caddyY, caddyZ], 0.012 * S, matSteel, { parent: frameGroup, embed: 0.014 * S });
    const cageBase = makeMesh('bottle_cage_base', makeRoundedBox(0.088 * S, 0.016 * S, 0.088 * S, 0.006 * S, 1, 2.5), matSteel);
    cageBase.position.set(caddyX + 0.045 * S, caddyY - 0.055 * S, caddyZ);
    const rBottle = 0.036 * S;
    const bottleProfile = [
        [0, 0], [rBottle * 0.92, 0], [rBottle, 0.018 * S], [rBottle, 0.148 * S],
        [rBottle * 0.72, 0.172 * S], [rBottle * 0.72, 0.195 * S], [0, 0.195 * S]
    ];
    const bottleGeo = makeLatheProfile(bottleProfile, 14);
    const bottleMesh = markNamedPart(makeMesh('gym_hydration_bottle', bottleGeo, matBottle));
    bottleMesh.position.set(caddyX + 0.045 * S, caddyY - 0.048 * S, caddyZ);
    const capGeo = makeLatheProfile([[0, 0], [rBottle * 0.78, 0], [rBottle * 0.78, 0.032 * S], [rBottle * 0.36, 0.046 * S], [0, 0.046 * S]], 12);
    const capMesh = makeMesh('gym_bottle_cap', capGeo, matAccent);
    capMesh.position.set(caddyX + 0.045 * S, caddyY + 0.145 * S, caddyZ);
    frameGroup.add(cageBase, bottleMesh, capMesh);
    bottleGeo.dispose(); capGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('seat_point', seatOff, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', frameGroup, [0, L.railY + 0.09 * S, L.hubZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', frameGroup, [caddyX + 0.045 * S, caddyY - 0.048 * S, caddyZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(frameGroup, { name: 'col_rower_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(flywheelPivot, { name: 'col_rower_flywheel', type: 'box', parentNode: flywheelPivot, layer: 'mechanism' });
    addAutoCollider(seatOff, { name: 'col_rower_seat', type: 'box', parentNode: seatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}