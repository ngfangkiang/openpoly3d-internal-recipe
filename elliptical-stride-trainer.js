// Asset: elliptical_stride_trainer | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial front-flywheel elliptical cross-trainer with oscillating dual-action stride arms,
// twin chrome glide rails, sliding cushioned pedals, recessed OLED telemetry console & night LEDs.

export const meta = {
    id: 'elliptical_stride_trainer',
    name: 'Elliptical Stride Trainer',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_trainer', 'oscillating_handlebars', 'sliding_pedals', 'telemetry_console'],
    sceneTags: ['elliptical', 'gym', 'fitness', 'cardio', 'trainer', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_obsidian', options: ['pro_obsidian', 'studio_titanium', 'volt_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strideLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.35, max: 1.75, step: 0.10 },
        hasAccessoryPack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Obsidian Trainer', values: { colorway: 'pro_obsidian', accentColor: '', strideLength: 1.55, hasAccessoryPack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Strider', values: { colorway: 'studio_titanium', accentColor: '', strideLength: 1.35, hasAccessoryPack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Club Extended Stride', values: { colorway: 'volt_coral', accentColor: '', strideLength: 1.75, hasAccessoryPack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Cardio', values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', strideLength: 1.65, hasAccessoryPack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Titanium Deck', values: { colorway: 'studio_titanium', accentColor: '#FF9E2C', strideLength: 1.55, hasAccessoryPack: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pro_cardio_treadmill', 'adjustable_weight_bench', 'olympic_squat_rack', 'smart_rowing_ergometer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, attachCenteredSpinMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_obsidian', 'studio_titanium', 'volt_coral'], 'pro_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strideLength = clamp(options.strideLength, 1.35, 1.75, 1.55);
    const hasAccessoryPack = options.hasAccessoryPack !== undefined ? Boolean(options.hasAccessoryPack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, strideLength, hasAccessoryPack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_obsidian: { frame: '#2E343D', shroud: '#3B424E', accent: '#E05A2B', chrome: '#C4CFD9', rubber: '#1F2329', glow: '#00E5FF', bottle: '#2F6FD6' },
        studio_titanium: { frame: '#525A66', shroud: '#D6DDE5', accent: '#2F6FD6', chrome: '#D4DEE8', rubber: '#262B32', glow: '#38E8C6', bottle: '#3B8C5A' },
        volt_coral: { frame: '#323844', shroud: '#E8EDF2', accent: '#E84A5F', chrome: '#C8D3DC', rubber: '#23272E', glow: '#FF9E2C', bottle: '#E84A5F' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalLen: strideLength * S,
        halfL: strideLength * 0.5 * S,
        baseW: 0.68 * S,
        footH: 0.032 * S,
        stabH: 0.056 * S,
        stabD: 0.072 * S,
        railX: 0.165 * S,
        railY: 0.215 * S,
        rRail: 0.018 * S,
        rFlywheel: 0.215 * S,
        flywheelY: 0.34 * S,
        flywheelZ: -(strideLength * 0.5 - 0.36) * S,
        mastZ: -(strideLength * 0.5 - 0.34) * S,
        mastTopY: 1.32 * S,
        mastTopZ: -(strideLength * 0.5 - 0.42) * S,
        armPivotX: 0.245 * S,
        armPivotY: 1.15 * S,
        armPivotZ: -(strideLength * 0.5 - 0.44) * S,
        pedalStroke: 0.18 * S,
        pedalW: 0.165 * S,
        pedalL: 0.38 * S,
        pedalH: 0.044 * S,
        consoleW: 0.44 * S,
        consoleH: 0.30 * S,
        consoleD: 0.075 * S,
        rHandle: 0.017 * S,
        rRoller: 0.026 * S,
        rFoot: 0.034 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_trainer_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matShroud = makeMat('mat_trainer_shroud', 'primary_surface', {
        color: pal.shroud, roughness: 0.36, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matChrome = makeMat('mat_trainer_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFlywheel = makeMat('mat_trainer_flywheel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_trainer_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_trainer_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.32, metalness: 0.38, hdrMetalness: 0.70
    });
    const matGlass = makeMat('mat_trainer_glass', 'glass_clear', {
        color: '#9AD8F0', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matBottle = makeMat('mat_trainer_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.18, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_trainer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_trainer_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2D40';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('STRIDE PRO X1', 30, 58, 280);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('LVL 12', w - 30, 56, 140);

        ctx.strokeStyle = '#1A2738';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(w * 0.5, 198, 92, Math.PI * 0.80, Math.PI * 2.20);
        ctx.stroke();

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(w * 0.5, 198, 92, Math.PI * 0.80, Math.PI * 1.88);
        ctx.stroke();

        ctx.fillStyle = '#F2F7FF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('78', w * 0.5, 212, 140);
        ctx.fillStyle = '#7F9BB8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SPM CADENCE', w * 0.5, 246, 170);

        const bars = [0.35, 0.52, 0.72, 0.88, 0.65, 0.94, 0.78, 0.56];
        for (let i = 0; i < bars.length; i++) {
            const bx = 34 + i * 56;
            const bh = Math.round(bars[i] * 78);
            ctx.fillStyle = i < 6 ? '#00E5FF' : '#26384E';
            ctx.fillRect(bx, 384 - bh, 38, bh);
        }

        ctx.fillStyle = '#15202E';
        ctx.fillRect(28, 404, 138, 76);
        ctx.fillRect(186, 404, 138, 76);
        ctx.fillRect(344, 404, 138, 76);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#FF5D73';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('142', 97, 444, 120);
        ctx.fillStyle = '#8FA6BF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('BPM', 97, 468, 120);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('4.82', 255, 444, 120);
        ctx.fillStyle = '#8FA6BF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('KM', 255, 468, 120);

        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('348', 413, 444, 120);
        ctx.fillStyle = '#8FA6BF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('KCAL', 413, 468, 120);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.34,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
    });

    const matHubBadge = makeCanvasDecal('mat_trainer_hub_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1F252E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E05A2B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STRIDE', w * 0.5, h * 0.47, w * 0.68);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAG-DRIVE', w * 0.5, h * 0.64, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trainer_frame) matByName.mat_trainer_frame.color.set(p.frame);
        if (matByName.mat_trainer_shroud) matByName.mat_trainer_shroud.color.set(p.shroud);
        if (matByName.mat_trainer_accent) matByName.mat_trainer_accent.color.set(p.accent);
        if (matByName.mat_trainer_chrome) matByName.mat_trainer_chrome.color.set(p.chrome);
        if (matByName.mat_trainer_rubber) matByName.mat_trainer_rubber.color.set(p.rubber);
        if (matByName.mat_trainer_bottle) matByName.mat_trainer_bottle.color.set(p.bottle);
        if (matByName.mat_trainer_glow) {
            matByName.mat_trainer_glow.color.set(g);
            setDayEmissive(matByName.mat_trainer_glow, g, 0.28);
            setNightEmissive(matByName.mat_trainer_glow, g, 1.55);
        }
        if (matByName.mat_trainer_screen) {
            setDayEmissive(matByName.mat_trainer_screen, '#FFFFFF', 0.34);
            setNightEmissive(matByName.mat_trainer_screen, '#FFFFFF', 0.92);
        }
    });

    // 1. Floor Stabilizers, Leveling Feet, Transport Wheels & Twin Glide Rails
    const stabZRear = -L.halfL + 0.11 * S;
    const stabZFront = L.halfL - 0.10 * S;
    const stabY = L.footH + L.stabH * 0.5 - 0.008 * S;

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.65, L.footH], [0, L.footH]], 12);
    const rollerGeo = makeLatheProfile([[0, -0.018 * S], [L.rRoller, -0.018 * S], [L.rRoller, 0.018 * S], [0, 0.018 * S]], 12);

    for (const [zPos, tag] of [[stabZRear, 'rear'], [stabZFront, 'front']]) {
        const bar = markNamedPart(makeMesh(`stabilizer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.stabH, L.stabD, 0.016 * S, 2, L.smooth)), matFrame));
        bar.position.set(0, stabY, zPos);
        animGroup.add(bar);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const cap = makeMesh(`stabilizer_cap_${tag}_${sTag}`, makeRoundedBox(0.056 * S, L.stabH + 0.008 * S, L.stabD + 0.008 * S, 0.016 * S, 2, L.smooth), matRubber);
            cap.position.set(sgn * (L.baseW * 0.5 + 0.014 * S), stabY, zPos);
            const foot = makeMesh(`leveling_foot_${tag}_${sTag}`, footGeo, matRubber);
            foot.position.set(sgn * (L.baseW * 0.5 - 0.045 * S), 0, zPos);
            animGroup.add(cap, foot);
        }
    }

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const wheel = makeMesh(`transport_wheel_${sTag}`, rollerGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(sgn * 0.19 * S, L.rRoller + 0.014 * S, stabZRear - L.stabD * 0.5 - 0.012 * S);
        const wheelAxle = makeMesh(`transport_axle_${sTag}`, makeRoundedBox(0.052 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5), matChrome);
        wheelAxle.position.set(sgn * 0.19 * S, L.rRoller + 0.014 * S, stabZRear - L.stabD * 0.5 + 0.004 * S);
        animGroup.add(wheel, wheelAxle);
    }
    footGeo.dispose();

    const railStartZ = L.flywheelZ + 0.12 * S;
    const railEndZ = stabZFront - 0.02 * S;
    const railSpan = railEndZ - railStartZ;
    const railMidZ = (railStartZ + railEndZ) * 0.5;

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const spine = makeMesh(`base_spine_${sTag}`, makeRoundedBox(0.048 * S, 0.048 * S, L.totalLen - 0.22 * S, 0.010 * S, 2, L.smooth), matFrame);
        spine.position.set(sgn * L.railX, stabY + 0.004 * S, 0);
        animGroup.add(spine);

        const railBeam = markNamedPart(makeMesh(`glide_rail_${sTag}`, makeRoundedBox(0.044 * S, 0.036 * S, railSpan, 0.010 * S, 2, L.smooth), matChrome));
        railBeam.position.set(sgn * L.railX, L.railY, railMidZ);
        const railGuard = makeMesh(`glide_rail_guard_${sTag}`, makeRoundedBox(0.054 * S, 0.016 * S, railSpan - 0.04 * S, 0.005 * S, 1, 2.5), matFrame);
        railGuard.position.set(sgn * L.railX, L.railY - 0.022 * S, railMidZ);
        const ledStrip = makeMesh(`rail_night_led_${sTag}`, makeRoundedBox(0.010 * S, 0.010 * S, railSpan * 0.72, 0.003 * S, 1, 2.4), matGlow, false);
        ledStrip.position.set(sgn * (L.railX + 0.026 * S), L.railY - 0.022 * S, railMidZ);
        animGroup.add(railBeam, railGuard, ledStrip);

        makeStrutBetween(`rail_pedestal_front_${sTag}`, [sgn * L.railX, stabY + 0.01 * S, railEndZ - 0.04 * S], [sgn * L.railX, L.railY - 0.01 * S, railEndZ - 0.04 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`rail_pedestal_mid_${sTag}`, [sgn * L.railX, stabY + 0.01 * S, railStartZ + 0.08 * S], [sgn * L.railX, L.railY - 0.01 * S, railStartZ + 0.08 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }

    const railBridge = makeMesh('rail_front_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 + 0.08 * S, 0.052 * S, 0.078 * S, 0.012 * S, 2, L.smooth)), matShroud);
    railBridge.position.set(0, L.railY - 0.012 * S, railEndZ + 0.01 * S);
    const railBumper = makeMesh('rail_front_bumper', makeRoundedBox(L.railX * 2 + 0.04 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.5), matAccent);
    railBumper.position.set(0, L.railY - 0.012 * S, railEndZ + 0.046 * S);
    animGroup.add(railBridge, railBumper);

    // 2. Sculpted Flywheel Shroud, Recessed Side Bays & Spinning Flywheel Rotor
    const shroudPts = [
        [-0.27 * S, 0.14 * S], [-0.14 * S, 0.08 * S], [0.18 * S, 0.12 * S],
        [0.32 * S, 0.24 * S], [0.28 * S, 0.42 * S], [0.12 * S, 0.56 * S],
        [-0.14 * S, 0.58 * S], [-0.28 * S, 0.44 * S], [-0.30 * S, 0.28 * S]
    ];
    const shroudGeo = makeBeveledExtrude(shroudPts, 0.23 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2, smoothBevel: true });
    const shroudMesh = markNamedPart(makeMesh('flywheel_shroud', shroudGeo, matShroud));
    shroudMesh.position.set(0, 0.02 * S, L.flywheelZ);
    animGroup.add(shroudMesh);

    const shroudStripe = makeMesh('flywheel_top_stripe', makeRoundedBox(0.068 * S, 0.024 * S, 0.36 * S, 0.008 * S, 2, L.smooth), matAccent);
    shroudStripe.position.set(0, 0.59 * S, L.flywheelZ - 0.02 * S);
    const rearVentBay = makeMesh('flywheel_rear_vents', makeRecessedPanel(0.16 * S, 0.20 * S, 0.036 * S, 0.016 * S, 0.018 * S, 0.005 * S), matFrame);
    rearVentBay.rotation.y = Math.PI;
    rearVentBay.position.set(0, 0.32 * S, L.flywheelZ - 0.295 * S);
    const powerPlug = makeMesh('rear_power_inlet', makeRoundedBox(0.062 * S, 0.042 * S, 0.026 * S, 0.006 * S, 1, 2.5), matRubber);
    powerPlug.position.set(0, 0.15 * S, L.flywheelZ - 0.275 * S);
    animGroup.add(shroudStripe, rearVentBay, powerPlug);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`rear_louver_${i + 1}`, makeRoundedBox(0.12 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4), matChrome);
        louver.position.set(0, 0.26 * S + i * 0.038 * S, L.flywheelZ - 0.302 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }

    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flywheelY, L.flywheelZ], {
        role: 'flywheel_rotor', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 38, spinAxis: 'x' }
    }));
    const flywheelGroup = new THREE.Group();
    const discGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rFlywheel, -0.026 * S], [L.rFlywheel, 0.026 * S],
        [L.rFlywheel * 0.84, 0.026 * S], [L.rFlywheel * 0.84, 0.014 * S],
        [0, 0.014 * S]
    ], 24);
    const discMesh = makeMesh('flywheel_rotor_disc', discGeo, matFlywheel);
    discMesh.rotation.z = Math.PI * 0.5;
    flywheelGroup.add(discMesh);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const spoke = makeMesh(`flywheel_spoke_${i + 1}`, makeRoundedBox(0.056 * S, 0.024 * S, L.rFlywheel * 1.65, 0.005 * S, 1, 2.4), matAccent);
        spoke.rotation.x = ang;
        flywheelGroup.add(spoke);
    }
    attachCenteredSpinMesh(flywheelPivot, flywheelGroup, 'x');
    discGeo.dispose();

    const hubCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.092 * S, 0.024 * S], [0.078 * S, 0.032 * S], [0, 0.032 * S]], 18);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const ringGeo = new THREE.TorusGeometry(0.118 * S, 0.010 * S, 8, 24);
        const ledRing = makeMesh(`flywheel_led_ring_${sTag}`, ringGeo, matGlow, false);
        ledRing.rotation.y = Math.PI * 0.5;
        ledRing.position.set(sgn * 0.132 * S, L.flywheelY, L.flywheelZ);
        animGroup.add(ledRing);

        const cap = makeMesh(`flywheel_hub_cap_${sTag}`, hubCapGeo, matFrame);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * 0.125 * S, L.flywheelY, L.flywheelZ);
        animGroup.add(cap);
        mountSurfaceDecal(`flywheel_badge_${sTag}`, cap, matHubBadge, [0.138 * S, 0.138 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    hubCapGeo.dispose();

    // 3. Swept Console Mast, Pulse Grips & Recessed OLED Telemetry Console
    const mastGeo = makeTaperedTube([
        [0, 0.48 * S, L.mastZ - 0.02 * S],
        [0, 0.88 * S, L.mastZ + 0.03 * S],
        [0, L.mastTopY, L.mastTopZ]
    ], [0.068 * S, 0.056 * S, 0.048 * S], 12, 12, { profile: 'rect', aspect: 1.25 });
    const mastMesh = markNamedPart(makeMesh('console_mast', mastGeo, matFrame));
    const mastCollar = makeMesh('mast_base_collar', makeRoundedBox(0.17 * S, 0.10 * S, 0.19 * S, 0.022 * S, 2, L.smooth), matShroud);
    mastCollar.position.set(0, 0.55 * S, L.mastZ - 0.01 * S);
    const mastRearSpine = makeMesh('mast_rear_cable_spine', makeRoundedBox(0.052 * S, 0.68 * S, 0.036 * S, 0.010 * S, 2, L.smooth), matShroud);
    mastRearSpine.position.set(0, 0.90 * S, L.mastZ - 0.036 * S);
    mastRearSpine.rotation.x = 0.09;
    animGroup.add(mastMesh, mastCollar, mastRearSpine);

    // Stationary Heart-Rate Pulse Handlebars
    const pulseBaseY = 1.04 * S;
    const pulseBaseZ = L.mastZ + 0.04 * S;
    const pulseBar = makeMesh('pulse_grip_crossbar', makeRoundedBox(0.32 * S, 0.036 * S, 0.042 * S, 0.010 * S, 2, L.smooth), matFrame);
    pulseBar.position.set(0, pulseBaseY, pulseBaseZ + 0.04 * S);
    animGroup.add(pulseBar);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const gripCurve = makeTaperedTube([
            [sgn * 0.14 * S, pulseBaseY, pulseBaseZ + 0.05 * S],
            [sgn * 0.16 * S, pulseBaseY + 0.02 * S, pulseBaseZ + 0.16 * S],
            [sgn * 0.14 * S, pulseBaseY + 0.12 * S, pulseBaseZ + 0.21 * S]
        ], [0.015 * S, 0.016 * S, 0.015 * S], 10, 10);
        const gripMesh = makeMesh(`pulse_handle_${sTag}`, gripCurve, matRubber);
        const sensor = makeMesh(`pulse_sensor_${sTag}`, makeRoundedBox(0.034 * S, 0.072 * S, 0.034 * S, 0.012 * S, 2, 2.4), matChrome);
        sensor.position.set(sgn * 0.15 * S, pulseBaseY + 0.075 * S, pulseBaseZ + 0.19 * S);
        sensor.rotation.x = -0.35;
        animGroup.add(gripMesh, sensor);
    }

    // Hinged Telemetry Console Head (faces +Z toward user & hero camera)
    const consolePivot = markNamedPart(mountPivotAtLocal('console_pivot', animGroup, [0, L.mastTopY + 0.03 * S, L.mastTopZ + 0.03 * S], {
        role: 'console_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-15, 15] }
    }));
    const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.52, 0, 0] });
    const consoleBody = markNamedPart(makeMesh('console_housing', makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.028 * S, 0.018 * S, 0.010 * S), matShroud));
    consoleBody.position.set(0, 0.06 * S, 0);
    const consoleBack = makeMesh('console_rear_cowl', makeRoundedBox(L.consoleW * 0.86, L.consoleH * 0.80, 0.036 * S, 0.016 * S, 2, L.smooth), matFrame);
    consoleBack.position.set(0, 0.06 * S, -L.consoleD * 0.5 - 0.010 * S);
    const screenPlate = makeMesh('console_screen_plate', makeRoundedBox(L.consoleW - 0.072 * S, L.consoleH - 0.088 * S, 0.010 * S, 0.004 * S, 1, 2.4), matFrame);
    screenPlate.position.set(0, 0.078 * S, L.consoleD * 0.5 - 0.016 * S);
    const screenGlass = makeMesh('console_glass_visor', makeRoundedBox(L.consoleW - 0.064 * S, L.consoleH - 0.080 * S, 0.006 * S, 0.003 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(0, 0.078 * S, L.consoleD * 0.5 - 0.003 * S);
    const consoleLedBar = makeMesh('console_status_led', makeRoundedBox(L.consoleW * 0.64, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
    consoleLedBar.position.set(0, 0.06 * S + L.consoleH * 0.5 - 0.014 * S, L.consoleD * 0.5 - 0.002 * S);
    const consoleTray = makeMesh('console_accessory_tray', makeRecessedPanel(L.consoleW * 0.72, 0.036 * S, 0.068 * S, 0.008 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    consoleTray.position.set(0, -L.consoleH * 0.5 + 0.042 * S, L.consoleD * 0.5 + 0.024 * S);
    consoleOff.add(consoleBody, consoleBack, screenPlate, screenGlass, consoleLedBar, consoleTray);

    mountSurfaceDecal('console_oled_decal', screenPlate, matScreen, [L.consoleW - 0.084 * S, L.consoleH - 0.100 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    for (let i = -2; i <= 2; i++) {
        const btn = makeMesh(`console_btn_${i + 3}`, makeRoundedBox(0.038 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4), i === 0 ? matAccent : matRubber);
        btn.position.set(i * 0.058 * S, -0.056 * S, L.consoleD * 0.5 + 0.002 * S);
        consoleOff.add(btn);
    }

    // 4. Dual-Action Oscillating Stride Handlebars (Zeroed Pivots + Offset Swing)
    const swingAng = openAmount * 0.34;
    const crossAxle = makeMesh('handle_pivot_axle', makeRoundedBox(L.armPivotX * 2 + 0.02 * S, 0.054 * S, 0.054 * S, 0.016 * S, 2, L.smooth), matChrome);
    crossAxle.position.set(0, L.armPivotY, L.armPivotZ);
    animGroup.add(crossAxle);

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const armPivot = markNamedPart(mountPivotAtLocal(`handle_${sTag}_pivot`, animGroup, [sgn * L.armPivotX, L.armPivotY, L.armPivotZ], {
            role: 'stride_arm', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-28, 28] }, defaultOpenRatio: openAmount
        }));
        const armOff = makeOffsetGroup(armPivot, `handle_${sTag}_offset`, { rot: [sgn * swingAng, 0, 0] });

        const boss = makeMesh(`handle_boss_${sTag}`, makeRoundedBox(0.052 * S, 0.072 * S, 0.072 * S, 0.018 * S, 2, L.smooth), matShroud);
        const upperArmGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.045 * S, 0.14 * S, 0.06 * S],
            [sgn * 0.065 * S, 0.34 * S, 0.14 * S],
            [sgn * 0.045 * S, 0.44 * S, 0.11 * S]
        ], [0.020 * S, L.rHandle, L.rHandle, 0.015 * S], 12, 10);
        const upperArm = makeMesh(`handle_upper_${sTag}`, upperArmGeo, matFrame);

        const gripGeo = makeTaperedTube([
            [sgn * 0.056 * S, 0.18 * S, 0.08 * S],
            [sgn * 0.065 * S, 0.34 * S, 0.14 * S],
            [sgn * 0.049 * S, 0.42 * S, 0.115 * S]
        ], [0.023 * S, 0.024 * S, 0.022 * S], 10, 10);
        const gripSleeve = makeMesh(`handle_foam_grip_${sTag}`, gripGeo, matRubber);

        const lowerArmGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.01 * S, -0.34 * S, 0.02 * S],
            [-sgn * 0.035 * S, -0.68 * S, 0.04 * S]
        ], [0.020 * S, 0.019 * S, 0.018 * S], 10, 10);
        const lowerArm = makeMesh(`handle_lower_${sTag}`, lowerArmGeo, matChrome);

        const lowerClevis = makeMesh(`handle_clevis_${sTag}`, makeRoundedBox(0.046 * S, 0.048 * S, 0.058 * S, 0.010 * S, 2, 2.5), matAccent);
        lowerClevis.position.set(-sgn * 0.035 * S, -0.68 * S, 0.04 * S);
        armOff.add(boss, upperArm, gripSleeve, lowerArm, lowerClevis);
    }

    // 5. Twin Prismatic-Slide Pedal Carriages & Oversized Non-Slip Footpads
    const pedalRestZ = railMidZ + 0.04 * S;
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const slidePos = -sgn * openAmount * L.pedalStroke;
        const pedalPivot = markNamedPart(mountPivotAtLocal(`pedal_${sTag}_pivot`, animGroup, [sgn * L.railX, L.railY + 0.038 * S, pedalRestZ], {
            role: 'pedal_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.pedalStroke, L.pedalStroke] }, defaultOpenRatio: openAmount
        }));
        const pedalOff = makeOffsetGroup(pedalPivot, `pedal_${sTag}_offset`, { pos: [0, 0, slidePos] });

        const carriage = makeMesh(`pedal_carriage_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.042 * S, L.pedalL * 0.78, 0.010 * S, 2, L.smooth)), matFrame);
        carriage.position.set(0, -0.010 * S, 0);

        for (const rz of [-0.10 * S, 0.10 * S]) {
            const rWheel = makeMesh(`pedal_roller_${sTag}_${rz > 0 ? 'f' : 'b'}`, rollerGeo, matRubber);
            rWheel.rotation.z = Math.PI * 0.5;
            rWheel.position.set(0, -0.024 * S, rz);
            pedalOff.add(rWheel);
        }

        const footTray = markNamedPart(makeMesh(`pedal_tray_${sTag}`, makeRoundedBox(L.pedalW, L.pedalH, L.pedalL, 0.014 * S, 2, L.smooth), matShroud));
        footTray.position.set(0, 0.022 * S, 0);
        const footPad = makeMesh(`pedal_rubber_pad_${sTag}`, makeRoundedBox(L.pedalW - 0.024 * S, 0.014 * S, L.pedalL - 0.032 * S, 0.006 * S, 1, 2.5), matRubber);
        footPad.position.set(0, 0.046 * S, 0);
        const toeGuard = makeMesh(`pedal_toe_guard_${sTag}`, makeRoundedBox(L.pedalW - 0.016 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.4), matAccent);
        toeGuard.position.set(0, 0.048 * S, -L.pedalL * 0.5 + 0.014 * S);
        pedalOff.add(carriage, footTray, footPad, toeGuard);
    }
    rollerGeo.dispose();

    // 6. Optional Structure Knob: Accessory Pack (Media Tablet Cradle, Bottle Cage & Rear Incline Fairing)
    if (hasAccessoryPack) {
        const tabletLedge = makeMesh('console_tablet_cradle', makeRoundedBox(L.consoleW * 0.58, 0.018 * S, 0.046 * S, 0.006 * S, 2, L.smooth), matAccent);
        tabletLedge.position.set(0, -0.004 * S, L.consoleD * 0.5 + 0.022 * S);
        const tabletBack = makeMesh('console_tablet_back', makeRoundedBox(L.consoleW * 0.44, 0.11 * S, 0.012 * S, 0.005 * S, 1, 2.4), matFrame);
        tabletBack.position.set(0, 0.06 * S + L.consoleH * 0.5 + 0.045 * S, -0.006 * S);
        consoleOff.add(tabletLedge, tabletBack);

        const cageX = -0.095 * S, cageY = 0.86 * S, cageZ = L.mastZ + 0.065 * S;
        const cage = makeMesh('mast_bottle_cage', makeRecessedPanel(0.088 * S, 0.13 * S, 0.088 * S, 0.010 * S, 0.11 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
        cage.position.set(cageX, cageY, cageZ);
        const bottleGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.15 * S], [0.024 * S, 0.19 * S], [0.016 * S, 0.21 * S], [0, 0.21 * S]], 14);
        const bottle = makeMesh('sports_water_bottle', bottleGeo, matBottle, false);
        bottle.position.set(cageX, cageY - 0.045 * S, cageZ);
        const bottleCap = makeMesh('sports_bottle_cap', makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.4), matRubber);
        bottleCap.position.set(cageX, cageY + 0.17 * S, cageZ);
        animGroup.add(cage, bottle, bottleCap);
        bottleGeo.dispose();

        const inclineBox = makeMesh('incline_actuator_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.16 * S, 0.018 * S, 2, L.smooth)), matShroud);
        inclineBox.position.set(0, stabY + 0.062 * S, stabZFront - 0.03 * S);
        animGroup.add(inclineBox);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`incline_lift_rod_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.07 * S, stabY + 0.09 * S, stabZFront - 0.03 * S], [sgn * 0.07 * S, L.railY - 0.01 * S, railEndZ], 0.014 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', consoleOff, [0, -L.consoleH * 0.5 + 0.056 * S, L.consoleD * 0.5 + 0.024 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', consoleOff, [0, -L.consoleH * 0.5 + 0.048 * S, L.consoleD * 0.5 + 0.024 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('seat_point', animGroup, [0, L.railY + 0.09 * S, pedalRestZ], [0, Math.PI, 0], { accepts: ['character_rider', 'vfx_status'] });
    if (hasAccessoryPack) {
        addSocket('cup_slot', animGroup, [-0.095 * S, 0.86 * S, L.mastZ + 0.065 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addCollider({
        name: 'col_elliptical_base', type: 'box', parentNode: animGroup,
        center: [0, 0.24 * S, 0.04 * S], halfExtents: [L.baseW * 0.5, 0.24 * S, L.halfL], layer: 'prop'
    });
    addCollider({
        name: 'col_elliptical_mast', type: 'box', parentNode: animGroup,
        center: [0, 0.96 * S, L.mastTopZ], halfExtents: [0.34 * S, 0.58 * S, 0.26 * S], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}