// Asset: gym_elliptical_trainer | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial front-drive gym elliptical trainer with dual counter-phased moving levers,
// recessed telemetry HUD console, machined inertia flywheel, and twin rear glide tracks.

export const meta = {
    id: 'gym_elliptical_trainer',
    name: 'Pro Gym Elliptical Trainer',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_trainer', 'moving_levers', 'telemetry_console', 'bottle_holder'],
    sceneTags: ['gym', 'fitness', 'elliptical', 'cardio', 'equipment', 'workout', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_obsidian', options: ['pro_obsidian', 'studio_silver', 'volt_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strideLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.60, max: 2.10, step: 0.05 },
        hasConsoleDeck: { type: 'boolean', group: 'structure', default: true },
        stridePhase: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Obsidian Trainer', values: { colorway: 'pro_obsidian', accentColor: '', strideLength: 1.85, hasConsoleDeck: true, stridePhase: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Cross-Trainer', values: { colorway: 'studio_silver', accentColor: '', strideLength: 1.60, hasConsoleDeck: false, stridePhase: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Commercial Extended Stride', values: { colorway: 'volt_titanium', accentColor: '', strideLength: 2.10, hasConsoleDeck: true, stridePhase: 0.6, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Cardio', values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', strideLength: 1.90, hasConsoleDeck: true, stridePhase: -0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Sprint Edition', values: { colorway: 'studio_silver', accentColor: '#FF9E2C', strideLength: 1.75, hasConsoleDeck: false, stridePhase: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gym_treadmill_pro', 'gym_dumbbell_rack', 'gym_adjustable_bench', 'gym_stationary_spin_bike'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_obsidian', 'studio_silver', 'volt_titanium'], 'pro_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strideLength = clamp(options.strideLength, 1.60, 2.10, 1.85);
    const hasConsoleDeck = options.hasConsoleDeck !== undefined ? Boolean(options.hasConsoleDeck) : true;
    const stridePhase = clamp(options.stridePhase, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, strideLength, hasConsoleDeck, stridePhase, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_obsidian: { frame: '#2B3038', shroud: '#3B424D', accent: '#E0483E', rubber: '#1F2329', steel: '#BCC7D4', glow: '#00E5FF' },
        studio_silver: { frame: '#CFD6DF', shroud: '#EEF2F7', accent: '#2F6FD6', rubber: '#2B3038', steel: '#DCE4EE', glow: '#38BDF8' },
        volt_titanium: { frame: '#3C434E', shroud: '#565F6D', accent: '#C8E628', rubber: '#1D2126', steel: '#C6D1DD', glow: '#A3E635' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseLen = strideLength * S;
    const halfL = baseLen * 0.5;
    const L = strictLayout({
        S, baseLen, halfL,
        frameW: 0.68 * S,
        stabFrontZ: halfL - 0.14 * S,
        stabRearZ: -halfL + 0.14 * S,
        footH: 0.042 * S,
        railY: 0.095 * S,
        railHalfX: 0.175 * S,
        flywheelZ: halfL - 0.34 * S,
        flywheelY: 0.33 * S,
        rFlywheel: 0.225 * S,
        shroudW: 0.24 * S,
        mastBaseZ: halfL - 0.36 * S,
        mastTopZ: halfL - 0.19 * S,
        mastTopY: 1.34 * S,
        armPivotY: 1.06 * S,
        armPivotX: 0.255 * S,
        armPivotZ: halfL - 0.245 * S,
        pedalHalfX: 0.185 * S,
        pedalW: 0.18 * S,
        pedalL: 0.42 * S,
        pedalBaseY: 0.255 * S,
        pedalCenterZ: -0.22 * S,
        consoleY: 1.42 * S,
        consoleZ: halfL - 0.16 * S,
        rRoller: 0.046 * S,
        rTransport: 0.038 * S,
        rPivotDrum: 0.046 * S,
        rGrip: 0.022 * S
    });

    const matFrame = makeMat('mat_frame_primary', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.68,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matShroud = makeMat('mat_shroud_shell', 'secondary_trim', {
        color: pal.shroud, roughness: 0.34, metalness: 0.10, clearcoat: 0.28, clearcoatRoughness: 0.24
    });
    const matSteel = makeMat('mat_steel_chrome', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlywheel = makeMat('mat_flywheel_disc', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubberGrip = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matRubberPad = makeMat('mat_rubber_pad', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_accent_trim', 'cloth_accent', {
        color: accentHex, roughness: 0.30, metalness: 0.46, hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_glass_screen', 'glass_clear', {
        color: '#A9DCFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false
    });
    const matLed = makeMat('mat_emissive_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D141F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A5F';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#132238';
        ctx.fillRect(22, 24, w - 44, 52);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ELLIPTICAL PRO · LVL 12', 36, 59, w - 160);
        ctx.fillStyle = '#22C55E';
        ctx.textAlign = 'right';
        ctx.fillText('HR 142', w - 36, 59, 130);
        const bars = [0.35, 0.50, 0.68, 0.82, 0.94, 0.76, 0.62, 0.85, 0.92, 0.72, 0.55, 0.44];
        const barW = (w - 84) / bars.length;
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 112;
            ctx.fillStyle = i >= 4 && i <= 8 ? '#38BDF8' : '#1D4ED8';
            ctx.fillRect(36 + i * barW, 204 - bh, barW - 8, bh);
        }
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('384 KCAL', 36, 266, 150);
        ctx.textAlign = 'center';
        ctx.fillText('24:18 MIN', w * 0.5, 266, 150);
        ctx.textAlign = 'right';
        ctx.fillText('68 RPM', w - 36, 266, 140);
        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('INCLINE 6%  |  STRIDE 20 IN  |  WATTS 215', w * 0.5, 298, w - 60);
    }, {
        width: 512, height: 320, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('mat_hub_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E27';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.7, Math.PI * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E-PRO', w * 0.5, h * 0.5, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });

    const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C212A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(8, 8, w - 16, 36);
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION · MOVING TRACK', w * 0.5, 34, w - 32);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MAX USER 160 KG · 20 IN STRIDE', w * 0.5, 82, w - 32);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '15px sans-serif';
        ctx.fillText('MAGNETIC EDDY DRIVE · MODEL EP-900', w * 0.5, 112, w - 32);
    }, { width: 320, height: 140, roughness: 0.42, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frame_primary) matByName.mat_frame_primary.color.set(p.frame);
        if (matByName.mat_shroud_shell) matByName.mat_shroud_shell.color.set(p.shroud);
        if (matByName.mat_steel_chrome) matByName.mat_steel_chrome.color.set(p.steel);
        if (matByName.mat_flywheel_disc) matByName.mat_flywheel_disc.color.set(p.steel);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
        if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(aHex);
        if (matByName.mat_emissive_led) {
            matByName.mat_emissive_led.color.set(gHex);
            setDayEmissive(matByName.mat_emissive_led, gHex, 0.28);
            setNightEmissive(matByName.mat_emissive_led, gHex, 1.55);
        }
        if (matByName.mat_hud_decal) {
            setDayEmissive(matByName.mat_hud_decal, gHex, 0.35);
            setNightEmissive(matByName.mat_hud_decal, gHex, 1.35);
        }
    });

    // ---- 1. Base Stabilizers, Leveling Feet & Twin Glide Track Chassis ----
    const baseGroup = makeGroup('elliptical_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.016 * S], [0.040 * S, L.footH], [0, L.footH]
    ], 12);
    const stabFront = markNamedPart(makeMesh('stab_bar_front', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, 0.068 * S, 0.085 * S, 0.022 * S, 2, 2.5)), matFrame));
    stabFront.position.set(0, L.footH + 0.030 * S, L.stabFrontZ);
    const stabRear = markNamedPart(makeMesh('stab_bar_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.96, 0.068 * S, 0.095 * S, 0.022 * S, 2, 2.5)), matFrame));
    stabRear.position.set(0, L.footH + 0.030 * S, L.stabRearZ);
    baseGroup.add(stabFront, stabRear);

    const wheelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rTransport, -0.016 * S], [L.rTransport, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fFoot = makeMesh(`level_foot_front_${tag}`, footGeo, matRubberPad);
        fFoot.position.set(sx * (L.frameW * 0.44), 0, L.stabFrontZ);
        const rFoot = makeMesh(`level_foot_rear_${tag}`, footGeo, matRubberPad);
        rFoot.position.set(sx * (L.frameW * 0.42), 0, L.stabRearZ);
        const tWheel = makeMesh(`transport_wheel_${tag}`, wheelGeo, matRubberGrip);
        tWheel.rotation.z = Math.PI * 0.5;
        tWheel.position.set(sx * (L.frameW * 0.34), L.rTransport + 0.018 * S, L.stabFrontZ + 0.052 * S);
        baseGroup.add(fFoot, rFoot, tWheel);
    }
    footGeo.dispose();
    wheelGeo.dispose();

    const spineLen = L.stabFrontZ - L.stabRearZ + 0.04 * S;
    const centerSpine = markNamedPart(makeMesh('chassis_center_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, spineLen, 0.018 * S, 2, 2.5)), matFrame));
    centerSpine.position.set(0, L.footH + 0.044 * S, (L.stabFrontZ + L.stabRearZ) * 0.5);
    baseGroup.add(centerSpine);

    const trackLen = L.baseLen * 0.58;
    const trackZ = L.stabRearZ + trackLen * 0.5 + 0.02 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railBed = markNamedPart(makeMesh(`glide_track_bed_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, trackLen, 0.014 * S, 2, 2.5)), matFrame));
        railBed.position.set(sx * L.railHalfX, L.railY, trackZ);
        const steelTrack = makeMesh(`glide_track_steel_${tag}`, makeRoundedBox(0.056 * S, 0.018 * S, trackLen - 0.04 * S, 0.005 * S, 1, 2.5), matSteel);
        steelTrack.position.set(sx * L.railHalfX, L.railY + 0.030 * S, trackZ);
        baseGroup.add(railBed, steelTrack);
    }

    const rearBumper = markNamedPart(makeMesh('rear_track_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.72, 0.145 * S, 0.11 * S, 0.022 * S, 2, 2.4)), matShroud));
    rearBumper.position.set(0, L.railY + 0.048 * S, L.stabRearZ - 0.01 * S);
    const rearServiceBay = makeMesh('rear_service_panel', makeRecessedPanel(L.frameW * 0.44, 0.088 * S, 0.036 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matFrame);
    rearServiceBay.position.set(0, L.railY + 0.052 * S, L.stabRearZ - 0.055 * S);
    const rearKickPlate = makeMesh('rear_kick_plate', makeRoundedBox(L.frameW * 0.56, 0.022 * S, 0.075 * S, 0.006 * S, 1, 2.5), matSteel);
    rearKickPlate.position.set(0, L.railY + 0.124 * S, L.stabRearZ - 0.005 * S);
    baseGroup.add(rearBumper, rearServiceBay, rearKickPlate);
    mountSurfaceDecal('rear_spec_decal', rearServiceBay, matRearSpecDecal, [L.frameW * 0.36, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.016 * S, parent: baseGroup
    });

    // ---- 2. Front Flywheel Shroud & Spinning Inertia Rotor ----
    const shroudPts = [
        [-0.24 * S, -0.22 * S], [0.22 * S, -0.22 * S], [0.28 * S, -0.05 * S],
        [0.24 * S, 0.22 * S], [0.06 * S, 0.29 * S], [-0.20 * S, 0.24 * S], [-0.28 * S, 0.02 * S]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.shroudW, 0.026 * S, { axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const shroudMain = markNamedPart(makeMesh('flywheel_shroud_main', shroudGeo, matShroud));
    shroudMain.position.set(0, L.flywheelY, L.flywheelZ);
    baseGroup.add(shroudMain);

    const sideAccentRingGeo = makeLatheProfile([
        [0.145 * S, -0.012 * S], [0.185 * S, -0.012 * S], [0.185 * S, 0.012 * S], [0.145 * S, 0.012 * S], [0.145 * S, -0.012 * S]
    ], 20);
    const ledRingGeo = makeLatheProfile([
        [0.122 * S, -0.009 * S], [0.138 * S, -0.009 * S], [0.138 * S, 0.009 * S], [0.122 * S, 0.009 * S], [0.122 * S, -0.009 * S]
    ], 20);
    const hubCapGeo = makeLatheProfile([
        [0, -0.014 * S], [0.114 * S, -0.014 * S], [0.118 * S, 0.004 * S], [0.108 * S, 0.016 * S], [0, 0.016 * S]
    ], 18);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideX = sx * (L.shroudW * 0.5 + 0.012 * S);
        const accentRing = makeMesh(`shroud_accent_ring_${tag}`, sideAccentRingGeo, matAccent);
        accentRing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        accentRing.position.set(sideX, L.flywheelY, L.flywheelZ);
        const ledRing = makeMesh(`shroud_led_ring_${tag}`, ledRingGeo, matLed, false);
        ledRing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        ledRing.position.set(sideX + sx * 0.006 * S, L.flywheelY, L.flywheelZ);
        const hubCap = makeMesh(`shroud_hub_cap_${tag}`, hubCapGeo, matFrame);
        hubCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hubCap.position.set(sideX + sx * 0.012 * S, L.flywheelY, L.flywheelZ);
        baseGroup.add(accentRing, ledRing, hubCap);
        mountSurfaceDecal(`hub_logo_${tag}`, hubCap, matHubDecal, [0.165 * S, 0.165 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
        });
    }
    sideAccentRingGeo.dispose();
    ledRingGeo.dispose();
    hubCapGeo.dispose();

    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flywheelY, L.flywheelZ], {
        role: 'flywheel_rotor', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 38, spinAxis: 'x' }
    }));
    const flywheelOff = makeOffsetGroup(flywheelPivot, 'flywheel_phase_offset', { rot: [stridePhase * 0.85, 0, 0] });
    const discGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rFlywheel, -0.022 * S], [L.rFlywheel, 0.022 * S], [0, 0.022 * S]
    ], 20);
    const flywheelDisc = markNamedPart(makeMesh('flywheel_inertia_disc', discGeo, matFlywheel));
    flywheelDisc.rotation.z = Math.PI * 0.5;
    flywheelOff.add(flywheelDisc);
    discGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const crankAng = sx > 0 ? 0 : Math.PI;
        const crankArm = makeMesh(`flywheel_crank_${tag}`, makeRoundedBox(0.028 * S, 0.044 * S, 0.17 * S, 0.009 * S, 1, 2.5), matSteel);
        crankArm.position.set(sx * (L.shroudW * 0.5 + 0.036 * S), Math.sin(crankAng) * 0.065 * S, Math.cos(crankAng) * 0.065 * S);
        flywheelOff.add(crankArm);
    }

    // ---- 3. Upright Console Mast, Resistance Lever & Telemetry Deck ----
    const mastPath = [
        [0, L.flywheelY + 0.16 * S, L.mastBaseZ],
        [0, L.flywheelY + 0.56 * S, (L.mastBaseZ + L.mastTopZ) * 0.52],
        [0, L.mastTopY, L.mastTopZ]
    ];
    const mastColumn = markNamedPart(makeMesh('upright_mast_column', makeTaperedTube(mastPath, [0.068 * S, 0.056 * S, 0.048 * S], 14, 12, { profile: 'rect', squareness: 0.65, aspect: 1.35 }), matFrame));
    const mastCollar = makeMesh('mast_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.08 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matShroud);
    mastCollar.position.set(0, L.flywheelY + 0.24 * S, L.mastBaseZ + 0.02 * S);
    const mastPivotBar = markNamedPart(makeMesh('handlebar_pivot_axle', makeRoundedBox(L.armPivotX * 2 + 0.06 * S, 0.072 * S, 0.076 * S, 0.024 * S, 2, 2.5), matFrame));
    mastPivotBar.position.set(0, L.armPivotY, L.armPivotZ);
    animGroup.add(mastColumn, mastCollar, mastPivotBar);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.armPivotY - 0.14 * S, L.armPivotZ - 0.052 * S], {
        role: 'resistance_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_resistance_offset', { rot: [stridePhase * 0.28, 0, 0] });
    const leverStem = makeMesh('resistance_lever_stem', makeRoundedBox(0.020 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.5), matSteel);
    leverStem.position.set(0, 0, -0.036 * S);
    const leverKnob = makeMesh('resistance_lever_knob', makeRoundedBox(0.052 * S, 0.034 * S, 0.034 * S, 0.012 * S, 2, 2.4), matAccent);
    leverKnob.position.set(0, 0, -0.076 * S);
    leverOff.add(leverStem, leverKnob);

    const pulsePtsL = [
        [0.04 * S, L.mastTopY - 0.12 * S, L.mastTopZ - 0.03 * S],
        [0.14 * S, L.mastTopY - 0.13 * S, L.mastTopZ - 0.14 * S],
        [0.16 * S, L.mastTopY - 0.04 * S, L.mastTopZ - 0.18 * S],
        [0.11 * S, L.mastTopY + 0.02 * S, L.mastTopZ - 0.15 * S]
    ];
    const pulsePtsR = pulsePtsL.map(([x, y, z]) => [-x, y, z]);
    const pulseBarL = makeMesh('fixed_pulse_bar_l', makeTaperedTube(pulsePtsL, 0.016 * S, 12, 8), matRubberGrip);
    const pulseBarR = makeMesh('fixed_pulse_bar_r', makeTaperedTube(pulsePtsR, 0.016 * S, 12, 8), matRubberGrip);
    const hrPadL = makeMesh('hr_sensor_plate_l', makeRoundedBox(0.036 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.5), matSteel);
    hrPadL.position.set(0.158 * S, L.mastTopY - 0.085 * S, L.mastTopZ - 0.165 * S);
    const hrPadR = makeMesh('hr_sensor_plate_r', makeRoundedBox(0.036 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.5), matSteel);
    hrPadR.position.set(-0.158 * S, L.mastTopY - 0.085 * S, L.mastTopZ - 0.165 * S);
    animGroup.add(pulseBarL, pulseBarR, hrPadL, hrPadR);

    if (hasConsoleDeck) {
        const consoleGroup = makeGroup('console_deck_group');
        consoleGroup.position.set(0, L.consoleY, L.consoleZ);
        consoleGroup.rotation.x = 0.56;
        animGroup.add(consoleGroup);

        const consoleBody = markNamedPart(makeMesh('console_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.075 * S, 0.024 * S, 2, 2.4)), matShroud));
        const screenBay = makeMesh('console_screen_bay', makeRecessedPanel(0.36 * S, 0.21 * S, 0.036 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matFrame);
        screenBay.position.set(0, 0.022 * S, -0.030 * S);
        const screenGlass = makeMesh('console_screen_glass', makeRoundedBox(0.326 * S, 0.176 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        screenGlass.position.set(0, 0.022 * S, -0.044 * S);
        const consoleLedBar = makeMesh('console_led_strip', makeRoundedBox(0.34 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matLed, false);
        consoleLedBar.position.set(0, -0.112 * S, -0.036 * S);
        const mediaLip = makeMesh('console_media_shelf', makeRoundedBox(0.28 * S, 0.022 * S, 0.048 * S, 0.007 * S, 1, 2.5), matRubberPad);
        mediaLip.position.set(0, -0.145 * S, -0.042 * S);
        const rearVentPanel = makeMesh('console_rear_vent', makeRecessedPanel(0.30 * S, 0.16 * S, 0.024 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }), matFrame);
        rearVentPanel.position.set(0, 0.01 * S, 0.034 * S);
        consoleGroup.add(consoleBody, screenBay, screenGlass, consoleLedBar, mediaLip, rearVentPanel);

        mountSurfaceDecal('console_hud_display', screenBay, matHudDecal, [0.318 * S, 0.170 * S], {
            face: '-z', surfaceOffset: 0.003 * S, insideRecess: true, recessDepth: 0.015 * S, parent: consoleGroup
        });

        const cupTray = markNamedPart(makeMesh('console_bottle_holder', makeRecessedPanel(0.24 * S, 0.095 * S, 0.11 * S, 0.016 * S, 0.072 * S, 0.008 * S, { upAxis: '+y' }), matFrame));
        cupTray.position.set(0, L.mastTopY - 0.14 * S, L.mastTopZ - 0.08 * S);
        animGroup.add(cupTray);
    } else {
        const podMesh = markNamedPart(makeMesh('compact_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.068 * S, 0.022 * S, 2, 2.4)), matShroud));
        podMesh.position.set(0, L.mastTopY + 0.04 * S, L.mastTopZ);
        podMesh.rotation.x = 0.52;
        const podLed = makeMesh('compact_pod_led', makeRoundedBox(0.14 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5), matLed, false);
        podLed.position.set(0, L.mastTopY + 0.01 * S, L.mastTopZ - 0.032 * S);
        podLed.rotation.x = 0.52;
        animGroup.add(podMesh, podLed);
    }

    // ---- 4. Dual Articulated Moving Handlebar Levers & Pedal Linkages ----
    const drumGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rPivotDrum, -0.028 * S], [L.rPivotDrum, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const rollerGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rRoller, -0.028 * S], [L.rRoller, 0.028 * S], [0, 0.028 * S]
    ], 14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const phaseSign = sx;
        const swingAngle = phaseSign * stridePhase * 0.24;

        const armPivot = markNamedPart(mountPivotAtLocal(`lever_${tag}_pivot`, animGroup, [sx * L.armPivotX, L.armPivotY, L.armPivotZ], {
            role: 'elliptical_arm', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-26, 26] }, defaultOpenRatio: stridePhase
        }));
        const armOff = makeOffsetGroup(armPivot, `lever_${tag}_offset`, { rot: [swingAngle, 0, 0] });

        const pivotDrum = makeMesh(`arm_pivot_drum_${tag}`, drumGeo, matAccent);
        pivotDrum.rotation.z = Math.PI * 0.5;
        const upperArmPts = [
            [0, 0, 0],
            [sx * 0.045 * S, 0.14 * S, -0.02 * S],
            [sx * 0.068 * S, 0.34 * S, -0.075 * S],
            [sx * 0.052 * S, 0.54 * S, -0.035 * S]
        ];
        const upperHandle = markNamedPart(makeMesh(`moving_handlebar_${tag}`, makeTaperedTube(upperArmPts, [0.021 * S, 0.020 * S, 0.019 * S, 0.018 * S], 14, 10), matFrame));
        const gripSleevePts = [
            [sx * 0.060 * S, 0.26 * S, -0.056 * S],
            [sx * 0.068 * S, 0.38 * S, -0.072 * S],
            [sx * 0.054 * S, 0.52 * S, -0.040 * S]
        ];
        const gripSleeve = makeMesh(`handlebar_grip_${tag}`, makeTaperedTube(gripSleevePts, L.rGrip, 10, 10), matRubberGrip);
        const lowerArmPts = [
            [0, 0, 0],
            [sx * 0.015 * S, -0.34 * S, 0.01 * S],
            [-sx * 0.035 * S, -(L.armPivotY - L.flywheelY - 0.04 * S), -0.06 * S]
        ];
        const lowerLink = makeMesh(`lower_arm_link_${tag}`, makeTaperedTube(lowerArmPts, [0.022 * S, 0.020 * S, 0.018 * S], 12, 10), matSteel);
        armOff.add(pivotDrum, upperHandle, gripSleeve, lowerLink);

        const pedalShiftZ = -phaseSign * stridePhase * 0.19 * S;
        const pedalShiftY = phaseSign * stridePhase * 0.042 * S;
        const rearRollerZ = L.pedalCenterZ - 0.34 * S + pedalShiftZ;
        const frontClevisZ = L.flywheelZ - 0.04 * S + pedalShiftZ * 0.55;
        const frontClevisY = L.flywheelY + pedalShiftY;
        const rearRollerY = L.railY + 0.038 * S + L.rRoller;

        const pedalGroup = makeGroup(`pedal_assembly_${tag}`);
        animGroup.add(pedalGroup);

        makeStrutBetween(
            `pedal_rail_${tag}`,
            [sx * L.pedalHalfX, frontClevisY, frontClevisZ],
            [sx * L.railHalfX, rearRollerY, rearRollerZ],
            [0.024 * S, 0.022 * S],
            matFrame,
            { parent: pedalGroup, embed: 0.015 * S }
        );

        const roller = markNamedPart(makeMesh(`pedal_glide_roller_${tag}`, rollerGeo, matRubberGrip));
        roller.rotation.z = Math.PI * 0.5;
        roller.position.set(sx * L.railHalfX, rearRollerY, rearRollerZ);
        const rollerHub = makeMesh(`pedal_roller_hub_${tag}`, makeRoundedBox(0.072 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5), matSteel);
        rollerHub.position.set(sx * L.railHalfX, rearRollerY, rearRollerZ);

        const pZ = L.pedalCenterZ + pedalShiftZ * 0.85;
        const pY = L.pedalBaseY + pedalShiftY * 0.65;
        const pedalTray = markNamedPart(makeMesh(`foot_pedal_tray_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, 0.036 * S, L.pedalL, 0.012 * S, 2, 2.4)), matShroud));
        pedalTray.position.set(sx * L.pedalHalfX, pY, pZ);
        const pedalCushion = makeMesh(`foot_pedal_pad_${tag}`, makeRoundedBox(L.pedalW - 0.026 * S, 0.016 * S, L.pedalL - 0.038 * S, 0.006 * S, 1, 2.5), matRubberPad);
        pedalCushion.position.set(sx * L.pedalHalfX, pY + 0.022 * S, pZ - 0.008 * S);
        const toeLip = makeMesh(`foot_pedal_toelip_${tag}`, makeRoundedBox(L.pedalW - 0.016 * S, 0.052 * S, 0.028 * S, 0.009 * S, 2, 2.4), matAccent);
        toeLip.position.set(sx * L.pedalHalfX, pY + 0.024 * S, pZ + L.pedalL * 0.5 - 0.018 * S);
        pedalGroup.add(roller, rollerHub, pedalTray, pedalCushion, toeLip);
    }
    drumGeo.dispose();
    rollerGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.pedalBaseY + 0.03 * S, L.pedalCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'vfx_status']
    });
    addSocket('cup_slot', animGroup, [0, L.mastTopY - 0.11 * S, L.mastTopZ - 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('tabletop_center', animGroup, [0, L.consoleY - 0.06 * S, L.consoleZ - 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_elliptical_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([mastColumn, mastPivotBar], { name: 'col_elliptical_mast', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}