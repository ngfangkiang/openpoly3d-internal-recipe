// Asset: gym_rowing_machine | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Ergonomic commercial rowing machine with sliding seat, spinning flywheel, damper & telemetry monitor.
// Aligns +Z forward (flywheel front), bottom-only at y=0, zeroed rest pose on all articulated pivots.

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
    affordances: ['cardio_machine', 'seat_ergonomic', 'sliding_seat', 'telemetry_monitor'],
    sceneTags: ['gym', 'fitness', 'rowing_machine', 'ergometer', 'cardio', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_carbon', options: ['pro_carbon', 'olympic_cobalt', 'studio_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.65, step: 0.10 },
        hasMonitorStand: { type: 'boolean', group: 'structure', default: true },
        strokePosition: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro Carbon Ergometer',
            values: { colorway: 'pro_carbon', accentColor: '', railLength: 1.45, hasMonitorStand: true, strokePosition: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Studio Oak',
            values: { colorway: 'studio_oak', accentColor: '', railLength: 1.25, hasMonitorStand: false, strokePosition: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Olympic Cobalt Mid-Drive',
            values: { colorway: 'olympic_cobalt', accentColor: '', railLength: 1.65, hasMonitorStand: true, strokePosition: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Gym Telemetry',
            values: { colorway: 'pro_carbon', accentColor: '#00E5FF', railLength: 1.55, hasMonitorStand: true, strokePosition: 0.50, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Cobalt Sprint',
            values: { colorway: 'olympic_cobalt', accentColor: '#FF9E2C', railLength: 1.35, hasMonitorStand: false, strokePosition: 0.50, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gym_treadmill_pro', 'gym_adjustable_bench', 'gym_dumbbell_rack', 'gym_kettlebell_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, attachCenteredSpinMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_carbon', 'olympic_cobalt', 'studio_oak'], 'pro_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 1.25, 1.65, 1.45);
    const hasMonitorStand = options.hasMonitorStand !== undefined ? Boolean(options.hasMonitorStand) : true;
    const strokePosition = clamp(options.strokePosition, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, railLength, hasMonitorStand, strokePosition, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_carbon: { frame: '#3A414A', dark: '#262B33', steel: '#C2CDD8', rubber: '#22262D', accent: '#E04F33', strap: '#353C47', glow: '#00E5FF', bottle: '#2F6FD6', isWood: false },
        olympic_cobalt: { frame: '#2B5EA8', dark: '#232A36', steel: '#C8D3DF', rubber: '#1F242B', accent: '#F2A93B', strap: '#2A3342', glow: '#FF9E2C', bottle: '#E04F33', isWood: false },
        studio_oak: { frame: '#8D5F36', dark: '#30363F', steel: '#BDC8D4', rubber: '#262930', accent: '#D4A24C', strap: '#4A3A2E', glow: '#FF9E2C', bottle: '#3B8C5A', isWood: true }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_carbon;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const railLen = railLength * S;
    const zRear = -railLen * 0.68;
    const zRailFront = zRear + railLen;
    const hubZ = zRailFront + 0.44 * S;
    const hubY = 0.50 * S;
    const railY = 0.30 * S;
    const railH = 0.072 * S;
    const railW = 0.115 * S;
    const seatStroke = Math.max(0.55 * S, railLen - 0.58 * S);
    const seatRestZ = zRailFront - 0.24 * S;
    const seatTrackY = railY + railH * 0.5 + 0.012 * S;
    const seatTopLocalY = 0.088 * S;
    const footZ = zRailFront + 0.14 * S;
    const chainOutZ = hubZ - 0.18 * S;
    const chainOutY = hubY + 0.05 * S;
    const handleStroke = Math.min(0.68 * S, seatStroke * 0.92);
    const handleRestZ = chainOutZ - 0.11 * S;
    const handleY = chainOutY + 0.02 * S;

    const L = strictLayout({
        S, railLen, zRear, zRailFront, hubZ, hubY, railY, railH, railW,
        seatStroke, seatRestZ, seatTrackY, seatTopLocalY,
        footZ, chainOutZ, chainOutY, handleStroke, handleRestZ, handleY,
        frontLegZ: hubZ - 0.06 * S,
        rearLegZ: zRear + 0.11 * S,
        frontSpanW: 0.60 * S,
        rearSpanW: 0.50 * S,
        rFlywheel: 0.245 * S,
        flywheelW: 0.155 * S,
        rCaster: 0.044 * S,
        rRoller: 0.022 * S,
        rBottle: 0.038 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_rower_frame', pal.isWood ? 'wood_natural' : 'primary_surface', {
        color: pal.frame, roughness: pal.isWood ? 0.68 : 0.44, metalness: pal.isWood ? 0.02 : 0.32,
        hdrMetalness: pal.isWood ? 0.04 : 0.68, microKind: pal.isWood ? 'wood' : 'panel_lines'
    });
    const matDark = makeMat('mat_rower_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80
    });
    const matSteel = makeMat('mat_rower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlywheelSpin = makeMat('mat_rower_flywheel_spin', 'metal_hardware', {
        color: '#8D99A6', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_rower_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_rower_grip', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_rower_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_rower_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.30, metalness: 0.40, hdrMetalness: 0.72
    });
    const matBottle = makeMat('mat_rower_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_rower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_rower_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A4C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#6EE7FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PACE /500M', 28, 52, w - 56);
        ctx.fillStyle = '#E8FAFF';
        ctx.font = 'bold 92px monospace';
        ctx.fillText('01:52', 28, 150, w - 56);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('28 s/m', 28, 224, 180);
        ctx.fillStyle = '#FBBF24';
        ctx.fillText('2450 m', 230, 224, 240);
        const bars = [0.42, 0.58, 0.74, 0.88, 0.82, 0.92, 0.78, 0.85, 0.94, 0.80];
        bars.forEach((b, i) => {
            ctx.fillStyle = i >= 7 ? '#38BDF8' : '#1E6A85';
            const bh = Math.round(b * 82);
            ctx.fillRect(28 + i * 44, h - 26 - bh, 32, bh);
        });
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
    });

    const matDial = makeCanvasDecal('mat_rower_damper_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1C222B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, -Math.PI * 0.75, Math.PI * 0.75);
        ctx.stroke();
        ctx.fillStyle = '#F1F5F9';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ERG-PRO', cx, cy - 10, w * 0.7);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('DRAG 1-10', cx, cy + 32, w * 0.7);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_carbon;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rower_frame) matByName.mat_rower_frame.color.set(p.frame);
        if (matByName.mat_rower_dark) matByName.mat_rower_dark.color.set(p.dark);
        if (matByName.mat_rower_accent) matByName.mat_rower_accent.color.set(aHex);
        if (matByName.mat_rower_strap) matByName.mat_rower_strap.color.set(p.strap);
        if (matByName.mat_rower_bottle) matByName.mat_rower_bottle.color.set(p.bottle);
        if (matByName.mat_rower_glow) {
            matByName.mat_rower_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rower_glow, gHex, 0.24);
            setNightEmissive(matByName.mat_rower_glow, gHex, 1.50);
        }
        if (matByName.mat_rower_screen) {
            setDayEmissive(matByName.mat_rower_screen, '#38BDF8', 0.18);
            setNightEmissive(matByName.mat_rower_screen, '#38BDF8', 1.15);
        }
    });

    // ---- 1. Primary Structure: Monorail Beam, Steel Track & Rear Stabilizer ----
    const railMidZ = (L.zRear + L.zRailFront) * 0.5;
    const monorail = markNamedPart(makeMesh('rower_monorail_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railLen, 0.016 * S, 2, L.smooth)), matFrame));
    monorail.position.set(0, L.railY, railMidZ);
    animGroup.add(monorail);

    const trackCap = markNamedPart(makeMesh('rower_steel_track', bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.018 * S, 0.014 * S, L.railLen - 0.04 * S, 0.005 * S, 1, 2.6)), matSteel));
    trackCap.position.set(0, L.railY + L.railH * 0.5 + 0.005 * S, railMidZ);
    animGroup.add(trackCap);

    const rearEndCap = makeMesh('rower_rear_bumper_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.014 * S, L.railH + 0.016 * S, 0.048 * S, 0.014 * S, 2, 2.4)), matDark);
    rearEndCap.position.set(0, L.railY, L.zRear - 0.012 * S);
    const rearStopPad = makeMesh('rower_rear_stop_pad', makeRoundedBox(0.068 * S, 0.036 * S, 0.032 * S, 0.010 * S, 2, 2.4), matRubber);
    rearStopPad.position.set(0, L.railY + L.railH * 0.5 + 0.018 * S, L.zRear + 0.035 * S);
    animGroup.add(rearEndCap, rearStopPad);

    const rearCrossbar = markNamedPart(makeMesh('rower_rear_stabilizer', makeRoundedBox(L.rearSpanW, 0.052 * S, 0.068 * S, 0.016 * S, 2, 2.5), matDark));
    rearCrossbar.position.set(0, 0.046 * S, L.rearLegZ);
    animGroup.add(rearCrossbar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const footPad = makeMesh(`rower_rear_foot_${tag}`, makeRoundedBox(0.088 * S, 0.032 * S, 0.115 * S, 0.012 * S, 2, 2.4), matRubber);
        footPad.position.set(sgn * (L.rearSpanW * 0.5 - 0.025 * S), 0.016 * S, L.rearLegZ);
        animGroup.add(footPad);

        makeStrutBetween(
            `rower_rear_leg_${tag}`,
            [sgn * (L.railW * 0.34), L.railY - 0.01 * S, L.rearLegZ + 0.03 * S],
            [sgn * (L.rearSpanW * 0.36), 0.052 * S, L.rearLegZ],
            [0.024 * S, 0.026 * S], matFrame, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // ---- 2. Front Spine, Quick-Lock Collar, Front Stabilizer & Casters ----
    const jointCollar = markNamedPart(makeMesh('rower_frame_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.036 * S, L.railH + 0.044 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matDark));
    jointCollar.position.set(0, L.railY + 0.008 * S, L.zRailFront + 0.01 * S);
    const lockKnob = makeMesh('rower_quick_lock_knob', makeRoundedBox(0.028 * S, 0.054 * S, 0.054 * S, 0.010 * S, 2, 2.4), matAccent);
    lockKnob.position.set(L.railW * 0.5 + 0.028 * S, L.railY + 0.008 * S, L.zRailFront + 0.01 * S);
    animGroup.add(jointCollar, lockKnob);

    makeStrutBetween('rower_front_spine', [0, L.railY + 0.01 * S, L.zRailFront], [0, L.hubY - 0.02 * S, L.hubZ - 0.04 * S], [0.042 * S, 0.036 * S], matFrame, { parent: animGroup, embed: 0.025 * S });

    const frontCrossbar = markNamedPart(makeMesh('rower_front_stabilizer', makeRoundedBox(L.frontSpanW, 0.056 * S, 0.074 * S, 0.018 * S, 2, 2.5), matDark));
    frontCrossbar.position.set(0, 0.048 * S, L.frontLegZ);
    animGroup.add(frontCrossbar);

    const casterGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCaster * 0.85, -0.018 * S], [L.rCaster, -0.011 * S],
        [L.rCaster, 0.011 * S], [L.rCaster * 0.85, 0.018 * S], [0, 0.018 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fPad = makeMesh(`rower_front_foot_${tag}`, makeRoundedBox(0.095 * S, 0.032 * S, 0.128 * S, 0.012 * S, 2, 2.4), matRubber);
        fPad.position.set(sgn * (L.frontSpanW * 0.5 - 0.025 * S), 0.016 * S, L.frontLegZ);
        animGroup.add(fPad);

        makeStrutBetween(
            `rower_front_leg_${tag}`,
            [sgn * 0.085 * S, L.hubY - 0.06 * S, L.hubZ - 0.05 * S],
            [sgn * (L.frontSpanW * 0.40), 0.052 * S, L.frontLegZ],
            [0.026 * S, 0.028 * S], matFrame, { parent: animGroup, embed: 0.022 * S }
        );
        makeStrutBetween(
            `rower_front_brace_${tag}`,
            [sgn * 0.06 * S, L.railY + 0.02 * S, L.zRailFront + 0.06 * S],
            [sgn * (L.frontSpanW * 0.34), 0.065 * S, L.frontLegZ],
            0.018 * S, matDark, { parent: animGroup, embed: 0.018 * S }
        );

        const caster = makeMesh(`rower_caster_wheel_${tag}`, casterGeo, matRubber);
        caster.rotation.z = -Math.PI * 0.5;
        caster.position.set(sgn * (L.frontSpanW * 0.42), L.rCaster + 0.004 * S, L.frontLegZ + 0.062 * S);
        const casterHub = makeMesh(`rower_caster_hub_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5), matSteel);
        casterHub.position.set(sgn * (L.frontSpanW * 0.42), L.rCaster + 0.004 * S, L.frontLegZ + 0.062 * S);
        const casterBracket = makeMesh(`rower_caster_bracket_${tag}`, makeRoundedBox(0.032 * S, 0.046 * S, 0.065 * S, 0.008 * S, 1, 2.5), matDark);
        casterBracket.position.set(sgn * (L.frontSpanW * 0.42), 0.052 * S, L.frontLegZ + 0.036 * S);
        animGroup.add(caster, casterHub, casterBracket);
    }
    casterGeo.dispose();

    // ---- 3. Flywheel Housing, Spinning Fan Rotor & Damper Lever ----
    const shroudGeo = makeLatheProfile([
        [0, -L.flywheelW * 0.5],
        [L.rFlywheel * 0.88, -L.flywheelW * 0.5],
        [L.rFlywheel, -L.flywheelW * 0.36],
        [L.rFlywheel, L.flywheelW * 0.36],
        [L.rFlywheel * 0.88, L.flywheelW * 0.5],
        [0, L.flywheelW * 0.5]
    ], 24);
    const shroud = markNamedPart(makeMesh('rower_flywheel_shroud', shroudGeo, matDark));
    shroud.rotation.z = -Math.PI * 0.5;
    shroud.position.set(0, L.hubY, L.hubZ);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rFlywheel * 0.90, 0.015 * S, 10, 24);
    const ledRingGeo = new THREE.TorusGeometry(L.rFlywheel * 0.72, 0.007 * S, 8, 24);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rim = makeMesh(`rower_flywheel_bezel_${tag}`, bezelRingGeo, matSteel);
        rim.rotation.y = Math.PI * 0.5;
        rim.position.set(sgn * (L.flywheelW * 0.5 + 0.004 * S), L.hubY, L.hubZ);
        const led = makeMesh(`rower_flywheel_led_${tag}`, ledRingGeo, matGlow, false);
        led.rotation.y = Math.PI * 0.5;
        led.position.set(sgn * (L.flywheelW * 0.5 + 0.008 * S), L.hubY, L.hubZ);
        animGroup.add(rim, led);
    }
    bezelRingGeo.dispose();
    ledRingGeo.dispose();

    const hubCapGeo = makeLatheProfile([[0, 0], [L.rFlywheel * 0.44, 0], [L.rFlywheel * 0.42, 0.018 * S], [0, 0.020 * S]], 18);
    const hubCapL = makeMesh('rower_flywheel_cap_l', hubCapGeo, matDark);
    hubCapL.rotation.z = -Math.PI * 0.5;
    hubCapL.position.set(L.flywheelW * 0.5 + 0.002 * S, L.hubY, L.hubZ);
    const hubCapR = makeMesh('rower_flywheel_cap_r', hubCapGeo, matDark);
    hubCapR.rotation.z = Math.PI * 0.5;
    hubCapR.position.set(-L.flywheelW * 0.5 - 0.002 * S, L.hubY, L.hubZ);
    animGroup.add(hubCapL, hubCapR);
    hubCapGeo.dispose();

    const dialSize = L.rFlywheel * 0.74;
    mountSurfaceDecal('rower_damper_dial_l', hubCapL, matDial, [dialSize, dialSize], { face: '+x', shape: 'circle', surfaceOffset: 0.004 * S });
    mountSurfaceDecal('rower_damper_dial_r', hubCapR, matDial, [dialSize, dialSize], { face: '-x', shape: 'circle', surfaceOffset: 0.004 * S });

    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_rotor_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'flywheel_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 32, spinAxis: 'x' }
    }));
    const bladeGeo = makeRoundedBox(L.flywheelW + 0.022 * S, 0.022 * S, L.rFlywheel * 1.56, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const blade = makeMesh(`rower_fan_blade_${i}`, bladeGeo, matFlywheelSpin);
        blade.rotation.x = (i * Math.PI) / 4;
        attachCenteredSpinMesh(flywheelPivot, blade, 'x');
    }
    bladeGeo.dispose();

    const damperLeverPivot = markNamedPart(mountPivotAtLocal('damper_lever_pivot', animGroup, [L.flywheelW * 0.5 + 0.018 * S, L.hubY, L.hubZ], {
        role: 'damper_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
    }));
    const damperOff = makeOffsetGroup(damperLeverPivot, 'damper_lever_offset', { rot: [0.35, 0, 0] });
    const damperArm = makeMesh('rower_damper_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, L.rFlywheel * 0.92, 0.006 * S, 1, 2.5)), matAccent);
    damperArm.position.set(0.008 * S, 0, L.rFlywheel * 0.42);
    const damperTab = makeMesh('rower_damper_tab', makeRoundedBox(0.032 * S, 0.044 * S, 0.038 * S, 0.010 * S, 2, 2.4), matRubber);
    damperTab.position.set(0.014 * S, 0, L.rFlywheel * 0.88);
    damperOff.add(damperArm, damperTab);

    const chainPort = makeMesh('rower_chain_port', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.5)), matDark);
    chainPort.position.set(0, L.chainOutY, L.chainOutZ + 0.04 * S);
    const handleHook = makeMesh('rower_handle_hook', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.045 * S, 0.048 * S, 0.010 * S, 2, 2.5)), matAccent);
    handleHook.position.set(0, L.chainOutY - 0.032 * S, L.chainOutZ - 0.025 * S);
    animGroup.add(chainPort, handleHook);

    // ---- 4. Footrest Assembly (Flexfoot Stretchers + Straps) ----
    const footBeam = makeMesh('rower_foot_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.056 * S, 0.068 * S, 0.014 * S, 2, 2.5)), matDark);
    footBeam.position.set(0, L.railY + 0.075 * S, L.footZ);
    animGroup.add(footBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * 0.145 * S;
        const fGroup = makeOffsetGroup(animGroup, `rower_footrest_${tag}`, { rot: [-0.72, 0, 0], pos: [fx, L.railY + 0.145 * S, L.footZ] });
        const fPlate = markNamedPart(makeMesh(`rower_footplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.28 * S, 0.024 * S, 0.012 * S, 2, 2.4)), matDark));
        const fTread = makeMesh(`rower_foot_tread_${tag}`, makeRoundedBox(0.105 * S, 0.23 * S, 0.010 * S, 0.004 * S, 1, 2.5), matRubber);
        fTread.position.set(0, 0.01 * S, -0.014 * S);
        const fHeel = makeMesh(`rower_heel_cup_${tag}`, makeRoundedBox(0.118 * S, 0.045 * S, 0.058 * S, 0.012 * S, 2, 2.4), matAccent);
        fHeel.position.set(0, -0.125 * S, -0.028 * S);
        const strapPts = [
            [-0.062 * S, 0.03 * S, -0.008 * S],
            [-0.052 * S, 0.03 * S, -0.052 * S],
            [0, 0.03 * S, -0.062 * S],
            [0.052 * S, 0.03 * S, -0.052 * S],
            [0.062 * S, 0.03 * S, -0.008 * S]
        ];
        const fStrap = makeMesh(`rower_foot_strap_${tag}`, makeTaperedTube(strapPts, 0.014 * S, 12, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matStrap);
        const fBuckle = makeMesh(`rower_foot_buckle_${tag}`, makeRoundedBox(0.034 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.5), matSteel);
        fBuckle.position.set(sgn * 0.022 * S, 0.03 * S, -0.060 * S);
        fGroup.add(fPlate, fTread, fHeel, fStrap, fBuckle);
    }

    // ---- 5. Articulated Sliding Seat (prismatic_slide) ----
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.seatTrackY, L.seatRestZ], {
        role: 'seat_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.seatStroke, 0] }, defaultOpenRatio: strokePosition
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_slide_offset', { pos: [0, 0, -strokePosition * L.seatStroke] });

    const carriage = makeMesh('rower_seat_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.052 * S, 0.048 * S, 0.20 * S, 0.012 * S, 2, 2.5)), matDark);
    carriage.position.set(0, 0.022 * S, 0);
    const seatPad = markNamedPart(makeMesh('rower_seat_cushion', makeRoundedBox(0.32 * S, 0.052 * S, 0.25 * S, 0.024 * S, 3, 2.2), matRubber));
    seatPad.position.set(0, 0.064 * S, 0);
    const seatBolster = makeMesh('rower_seat_bolster', makeRoundedBox(0.28 * S, 0.028 * S, 0.062 * S, 0.012 * S, 2, 2.2), matAccent);
    seatBolster.position.set(0, 0.082 * S, -0.095 * S);
    seatOff.add(carriage, seatPad, seatBolster);

    const rollerGeo = makeLatheProfile([[0, -0.012 * S], [L.rRoller, -0.012 * S], [L.rRoller, 0.012 * S], [0, 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`rower_seat_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matSteel);
            roller.rotation.z = -Math.PI * 0.5;
            roller.position.set(sx * (L.railW * 0.5 + 0.016 * S), 0.008 * S, sz * 0.068 * S);
            seatOff.add(roller);
        }
    }
    rollerGeo.dispose();

    // ---- 6. Articulated Handlebar & Dynamic Chain ----
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pull_pivot', animGroup, [0, L.handleY, L.handleRestZ], {
        role: 'handle_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.handleStroke, 0] }, defaultOpenRatio: strokePosition
    }));
    const handleOffsetZ = -strokePosition * L.handleStroke;
    const handleOff = makeOffsetGroup(handlePivot, 'handle_pull_offset', { pos: [0, 0, handleOffsetZ] });

    const handlePts = [
        [-0.24 * S, 0, -0.024 * S],
        [-0.12 * S, 0, 0.008 * S],
        [0, 0, 0.016 * S],
        [0.12 * S, 0, 0.008 * S],
        [0.24 * S, 0, -0.024 * S]
    ];
    const handleBar = markNamedPart(makeMesh('rower_handlebar', makeTaperedTube(handlePts, 0.016 * S, 16, 10), matGrip));
    const handleClevis = makeMesh('rower_handle_clevis', makeRoundedBox(0.036 * S, 0.030 * S, 0.044 * S, 0.008 * S, 1, 2.5), matSteel);
    handleClevis.position.set(0, 0, 0.026 * S);
    handleOff.add(handleBar, handleClevis);

    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`rower_handle_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.4), matAccent);
        cap.position.set(sgn * 0.245 * S, 0, -0.025 * S);
        handleOff.add(cap);
    }

    makeStrutBetween(
        'rower_drive_chain',
        [0, L.chainOutY, L.chainOutZ + 0.02 * S],
        [0, L.handleY, L.handleRestZ + handleOffsetZ + 0.028 * S],
        0.007 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
    );

    // ---- 7. Optional Performance Monitor Arm + Telemetry LCD & Bottle Cage (hasMonitorStand) ----
    if (hasMonitorStand) {
        const monPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [0, L.hubY + L.rFlywheel * 0.72, L.hubZ - 0.14 * S], {
            role: 'monitor_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 35] }
        }));
        const monOff = makeOffsetGroup(monPivot, 'monitor_arm_offset', { rot: [0.18, 0, 0] });

        makeStrutBetween('rower_monitor_stalk', [0, -0.03 * S, 0], [0, 0.25 * S, -0.10 * S], 0.020 * S, matDark, { parent: monOff, embed: 0.015 * S });

        const headTilt = makeOffsetGroup(monOff, 'rower_monitor_head', { rot: [-0.28, 0, 0], pos: [0, 0.29 * S, -0.12 * S] });
        const monW = 0.21 * S, monH = 0.165 * S, monD = 0.038 * S;
        const monCase = markNamedPart(makeMesh('rower_monitor_case', makeRecessedPanel(monW, monH, monD, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matDark));
        const monBackFin = makeMesh('rower_monitor_back_rib', makeRoundedBox(monW * 0.76, monH * 0.62, 0.014 * S, 0.006 * S, 1, 2.5), matFrame);
        monBackFin.position.set(0, 0, monD * 0.5 + 0.004 * S);
        const monLedBar = makeMesh('rower_monitor_led', makeRoundedBox(monW * 0.42, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
        monLedBar.position.set(0, monH * 0.5 + 0.003 * S, 0);
        headTilt.add(monCase, monBackFin, monLedBar);

        mountSurfaceDecal('rower_monitor_screen_decal', monCase, matScreen, [monW - 0.040 * S, monH - 0.040 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.003 * S
        });

        addSocket('monitor_slot', headTilt, [0, monH * 0.5 + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

        // Macro asymmetric accent: side-mounted water bottle cage on +X front leg
        const cageX = 0.175 * S, cageY = 0.31 * S, cageZ = L.hubZ - 0.055 * S;
        const cageBase = makeMesh('rower_bottle_cage_base', makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.5), matDark);
        cageBase.position.set(cageX, cageY - 0.075 * S, cageZ);
        const cageRing = makeMesh('rower_bottle_cage_ring', new THREE.TorusGeometry(L.rBottle + 0.008 * S, 0.007 * S, 8, 16), matSteel);
        cageRing.rotation.x = Math.PI * 0.5;
        cageRing.position.set(cageX, cageY + 0.02 * S, cageZ);
        makeStrutBetween('rower_bottle_cage_mount', [0.115 * S, cageY - 0.02 * S, cageZ], [cageX - 0.03 * S, cageY - 0.02 * S, cageZ], 0.010 * S, matDark, { parent: animGroup, embed: 0.015 * S });

        const bottleGeo = makeLatheProfile([
            [0, 0], [L.rBottle, 0], [L.rBottle, 0.135 * S], [L.rBottle * 0.72, 0.165 * S],
            [L.rBottle * 0.72, 0.190 * S], [0, 0.190 * S]
        ], 14);
        const bottle = makeMesh('rower_sports_bottle', bottleGeo, matBottle);
        bottle.position.set(cageX, cageY - 0.064 * S, cageZ);
        const bottleCap = makeMesh('rower_bottle_cap', makeRoundedBox(0.058 * S, 0.034 * S, 0.058 * S, 0.012 * S, 2, 2.4), matAccent);
        bottleCap.position.set(cageX, cageY + 0.138 * S, cageZ);
        animGroup.add(cageBase, cageRing, bottle, bottleCap);
        bottleGeo.dispose();

        addSocket('cup_slot', animGroup, [cageX, cageY - 0.064 * S, cageZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatOff, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('handle_grip', handleOff, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_rower_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(flywheelPivot, { name: 'col_rower_flywheel', type: 'box', parentNode: flywheelPivot, layer: 'mechanism' });
    addAutoCollider(seatOff, { name: 'col_rower_seat', type: 'box', parentNode: seatOff, layer: 'prop' });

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