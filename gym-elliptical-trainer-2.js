// Asset: gym_elliptical_trainer | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Rear-drive commercial elliptical trainer with articulated swing arms, flywheel rotor,
// resistance lever, dynamic pedal linkages, and 512px telemetry console.

export const meta = {
    id: 'gym_elliptical_trainer',
    name: 'Gym Elliptical Trainer',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_trainer', 'articulated_handles', 'telemetry_console', 'resistance_lever'],
    sceneTags: ['gym', 'fitness', 'elliptical', 'cardio', 'equipment', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_volt', options: ['carbon_volt', 'titanium_crimson', 'studio_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strideLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.45, max: 1.85, step: 0.10 },
        hasBottleAndFan: { type: 'boolean', group: 'structure', default: true },
        stridePhase: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carbon Volt Pro', values: { colorway: 'carbon_volt', accentColor: '', strideLength: 1.65, hasBottleAndFan: true, stridePhase: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Trainer', values: { colorway: 'titanium_crimson', accentColor: '', strideLength: 1.45, hasBottleAndFan: false, stridePhase: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Studio Ivory Extended', values: { colorway: 'studio_ivory', accentColor: '', strideLength: 1.85, hasBottleAndFan: true, stridePhase: 0.5, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Cardio Session', values: { colorway: 'carbon_volt', accentColor: '#00E5FF', strideLength: 1.75, hasBottleAndFan: true, stridePhase: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Sprint Mode', values: { colorway: 'titanium_crimson', accentColor: '#FF9E2C', strideLength: 1.55, hasBottleAndFan: false, stridePhase: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_commercial_treadmill', 'gym_adjustable_weight_bench', 'gym_dumbbell_rack', 'gym_rowing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_volt', 'titanium_crimson', 'studio_ivory'], 'carbon_volt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strideLength = clamp(options.strideLength, 1.45, 1.85, 1.65);
    const hasBottleAndFan = options.hasBottleAndFan !== undefined ? Boolean(options.hasBottleAndFan) : true;
    const stridePhase = clamp(options.stridePhase, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, strideLength, hasBottleAndFan, stridePhase, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_volt: { frame: '#2C313A', shroud: '#3B424E', metal: '#B8C4D0', rubber: '#22252B', accent: '#00E5FF', bottle: '#4FD8F0' },
        titanium_crimson: { frame: '#555E6B', shroud: '#363C46', metal: '#C6D0DA', rubber: '#23262C', accent: '#FF3B5C', bottle: '#FF6B7D' },
        studio_ivory: { frame: '#343A44', shroud: '#E8E3D9', metal: '#D4A24C', rubber: '#262930', accent: '#FF9E2C', bottle: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_volt;
    const glowHex = resolveHex(accentColor, pal.accent);
    const sm = clamp(roleProfile.smoothness, 2.25, 2.60, 2.50);
    const phaseRad = stridePhase * Math.PI * 2;
    const armSwingRad = Math.sin(phaseRad) * 0.24;

    const totalL = strideLength * S;
    const halfL = totalL * 0.5;
    const L = strictLayout({
        S,
        totalL,
        halfL,
        stabW: 0.68 * S,
        stabHalfW: 0.34 * S,
        stabFrontZ: -halfL + 0.14 * S,
        stabRearZ: halfL - 0.14 * S,
        railX: 0.11 * S,
        railY: 0.068 * S,
        mastBaseZ: -halfL + 0.21 * S,
        mastTopZ: -halfL + 0.34 * S,
        mastTopY: 1.30 * S,
        armPivotX: 0.25 * S,
        armPivotY: 1.14 * S,
        armPivotZ: -halfL + 0.31 * S,
        armLowerDrop: 0.84 * S,
        flyZ: halfL - 0.30 * S,
        flyY: 0.31 * S,
        rFly: 0.21 * S,
        rCrank: 0.105 * S,
        shroudW: 0.24 * S,
        shroudH: 0.48 * S,
        shroudD: 0.50 * S,
        consoleW: 0.44 * S,
        consoleH: 0.28 * S,
        consoleD: 0.075 * S,
        pedalW: 0.165 * S,
        pedalH: 0.036 * S,
        pedalL: 0.38 * S,
        hasBottleAndFan: hasBottleAndFan ? 1 : 0
    });

    const matFrame = makeMat('mat_ellip_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.58, weathering: 'subtle'
    });
    const matShroud = makeMat('mat_ellip_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_ellip_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_ellip_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ellip_glass', 'glass_clear', {
        color: '#BCE8FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
    });
    const matBottle = makeMat('mat_ellip_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_ellip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStopKey = makeMat('mat_ellip_stop', 'secondary_trim', {
        color: '#D93848', roughness: 0.36, metalness: 0.05
    });

    const matScreen = makeCanvasDecal('mat_ellip_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D141F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#182436';
        ctx.fillRect(20, 20, w - 40, 34);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CARDIO PRO X-900', 30, 44, 240);
        ctx.fillStyle = '#9FB3C8';
        ctx.textAlign = 'right';
        ctx.fillText('LVL 12 · HR 142', w - 30, 44, 180);

        const bars = [0.35, 0.52, 0.68, 0.85, 0.72, 0.94, 0.80, 0.62, 0.76, 0.90];
        for (let i = 0; i < bars.length; i++) {
            const bx = 28 + i * 26;
            const bh = Math.round(bars[i] * 92);
            ctx.fillStyle = i < 6 ? glowHex : '#2E435B';
            ctx.fillRect(bx, 170 - bh, 18, bh);
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('18.4', w - 32, 126, 150);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('KM/H · 312 KCAL', w - 32, 156, 170);

        ctx.strokeStyle = '#FF4B6E';
        ctx.lineWidth = 3;
        ctx.beginPath();
        const pts = [[24, 214], [90, 214], [110, 194], [126, 232], [142, 186], [158, 224], [176, 214], [488, 214]];
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.34,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matHubBadge = makeCanvasDecal('mat_ellip_badge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1C222B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('X9', cx, cy - 8, w * 0.56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PRO DRIVE', cx, cy + 36, w * 0.62);
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_volt;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_ellip_frame) matByName.mat_ellip_frame.color.set(p.frame);
        if (matByName.mat_ellip_shroud) matByName.mat_ellip_shroud.color.set(p.shroud);
        if (matByName.mat_ellip_metal) matByName.mat_ellip_metal.color.set(p.metal);
        if (matByName.mat_ellip_bottle) matByName.mat_ellip_bottle.color.set(p.bottle);
        if (matByName.mat_ellip_glow) {
            matByName.mat_ellip_glow.color.set(g);
            setDayEmissive(matByName.mat_ellip_glow, g, 0.28);
            setNightEmissive(matByName.mat_ellip_glow, g, 1.55);
        }
        if (matByName.mat_ellip_screen) {
            setDayEmissive(matByName.mat_ellip_screen, '#FFFFFF', 0.34);
            setNightEmissive(matByName.mat_ellip_screen, '#FFFFFF', 1.15);
        }
    });

    // 1. Base Stabilizers, Leveling Feet, Transport Wheels & Twin Chassis Spine
    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.016 * S], [0.026 * S, 0.028 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const endCapGeo = makeRoundedBox(0.068 * S, 0.074 * S, 0.094 * S, 0.018 * S, 2, sm);

    for (const [zPos, tag] of [[L.stabFrontZ, 'front'], [L.stabRearZ, 'rear']]) {
        const bar = markNamedPart(makeMesh(`stabilizer_bar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.stabW, 0.064 * S, 0.082 * S, 0.016 * S, 2, sm)), matFrame));
        bar.position.set(0, 0.052 * S, zPos);
        animGroup.add(bar);

        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            const fx = sgn * (L.stabHalfW - 0.02 * S);
            const cap = makeMesh(`stabilizer_cap_${tag}_${st}`, endCapGeo, matRubber);
            cap.position.set(fx, 0.052 * S, zPos);
            const foot = makeMesh(`leveling_foot_${tag}_${st}`, footGeo, matRubber);
            foot.position.set(fx, 0, zPos);
            animGroup.add(cap, foot);
        }
    }
    footGeo.dispose();
    endCapGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.016 * S], [0.032 * S, -0.016 * S], [0.035 * S, -0.008 * S], [0.035 * S, 0.008 * S], [0.032 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.stabHalfW - 0.11 * S);
        const wBracket = makeMesh(`transport_bracket_${st}`, makeRoundedBox(0.042 * S, 0.042 * S, 0.068 * S, 0.008 * S, 1, 2.5), matMetal);
        wBracket.position.set(wx, 0.044 * S, L.stabFrontZ - 0.046 * S);
        const wheel = makeMesh(`transport_wheel_${st}`, wheelGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(wx, 0.038 * S, L.stabFrontZ - 0.066 * S);
        animGroup.add(wBracket, wheel);
    }
    wheelGeo.dispose();

    const spineLen = L.stabRearZ - L.stabFrontZ;
    const spineMidZ = (L.stabFrontZ + L.stabRearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`chassis_rail_${st}`, bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, spineLen, 0.014 * S, 2, sm)), matFrame));
        rail.position.set(sgn * L.railX, L.railY, spineMidZ);
        animGroup.add(rail);
    }
    const centerBridge = makeMesh('chassis_center_deck', makeRoundedBox(L.railX * 2 + 0.03 * S, 0.026 * S, spineLen * 0.56, 0.008 * S, 2, sm), matRubber);
    centerBridge.position.set(0, L.railY + 0.028 * S, spineMidZ - 0.08 * S);
    const frontGusset = makeMesh('mast_base_gusset', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.22 * S, 0.018 * S, 2, sm)), matFrame);
    frontGusset.position.set(0, 0.11 * S, L.mastBaseZ);
    animGroup.add(centerBridge, frontGusset);

    // 2. Rear Flywheel Shroud & Articulated Flywheel Rotor
    const shroud = markNamedPart(makeMesh('flywheel_shroud', bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.055 * S, 3, 2.35, 0.90)), matShroud));
    shroud.position.set(0, L.flyY, L.flyZ);
    animGroup.add(shroud);

    const shroudCrest = makeMesh('flywheel_crest_strip', makeRoundedBox(0.044 * S, 0.018 * S, L.shroudD * 0.62, 0.006 * S, 1, 2.5), matGlow, false);
    shroudCrest.position.set(0, L.flyY + L.shroudH * 0.5 + 0.004 * S, L.flyZ);
    const rearVent = makeMesh('flywheel_rear_vent', makeRecessedPanel(0.14 * S, 0.22 * S, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }), matFrame);
    rearVent.position.set(0, L.flyY - 0.02 * S, L.flyZ + L.shroudD * 0.5 - 0.010 * S);
    animGroup.add(shroudCrest, rearVent);

    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const sideRecess = makeMesh(`shroud_bay_${st}`, makeRecessedPanel(0.036 * S, 0.32 * S, 0.34 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideRecess.position.set(sgn * (L.shroudW * 0.5 - 0.004 * S), L.flyY, L.flyZ);
        animGroup.add(sideRecess);
    }

    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'flywheel_rotor', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 45, spinAxis: 'x' }
    }));
    const flywheelOff = makeOffsetGroup(flywheelPivot, 'flywheel_offset', { rot: [phaseRad, 0, 0] });

    const discGeo = makeLatheProfile([
        [0, -0.142 * S], [L.rFly * 0.78, -0.142 * S], [L.rFly * 0.86, -0.132 * S],
        [L.rFly * 0.86, 0.132 * S], [L.rFly * 0.78, 0.142 * S], [0, 0.142 * S]
    ], 18);
    const flyDisc = markNamedPart(makeMesh('flywheel_disc', discGeo, matMetal));
    flyDisc.rotation.z = Math.PI * 0.5;
    flywheelOff.add(flyDisc);
    discGeo.dispose();

    const crankPinWorld = {};
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const capX = sgn * (L.shroudW * 0.5 + 0.022 * S);
        const crankDisc = makeMesh(`crank_disc_${st}`, makeLatheProfile([
            [0, -0.016 * S], [0.118 * S, -0.016 * S], [0.124 * S, 0], [0.118 * S, 0.016 * S], [0, 0.016 * S]
        ], 16), matFrame);
        crankDisc.rotation.z = Math.PI * 0.5;
        crankDisc.position.set(capX, 0, 0);
        flywheelOff.add(crankDisc);

        mountSurfaceDecal(`flywheel_badge_${st}`, crankDisc, matHubBadge, [0.14 * S, 0.14 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        const crankAngLocal = sgn > 0 ? 0 : Math.PI;
        const armLocalY = Math.sin(crankAngLocal) * L.rCrank;
        const armLocalZ = Math.cos(crankAngLocal) * L.rCrank;
        const pinX = sgn * (L.shroudW * 0.5 + 0.062 * S);

        makeStrutBetween(`crank_arm_${st}`, [capX, 0, 0], [pinX, armLocalY, armLocalZ], [0.022 * S, 0.018 * S], matMetal, {
            parent: flywheelOff, embed: 0.012 * S
        });

        const pinKnob = makeMesh(`crank_pin_${st}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.5), matMetal);
        pinKnob.position.set(pinX, armLocalY, armLocalZ);
        flywheelOff.add(pinKnob);

        const totalAng = crankAngLocal - phaseRad;
        crankPinWorld[st] = [
            pinX,
            L.flyY + Math.sin(totalAng) * L.rCrank,
            L.flyZ + Math.cos(totalAng) * L.rCrank
        ];
    }

    // 3. Front Upright Mast, Rear Louver Panel, Pulse Bullhorn & Resistance Lever
    const mastSlopeAng = Math.atan2(L.mastTopZ - L.mastBaseZ, L.mastTopY - 0.10 * S);
    const mastLen = Math.hypot(L.mastTopZ - L.mastBaseZ, L.mastTopY - 0.10 * S);
    const mastMidY = (L.mastTopY + 0.10 * S) * 0.5;
    const mastMidZ = (L.mastTopZ + L.mastBaseZ) * 0.5;

    const mastGroup = markNamedPart(mountPivotAtLocal('mast_column_anchor', animGroup, [0, mastMidY, mastMidZ]));
    const mastOff = makeOffsetGroup(mastGroup, 'mast_tilt_offset', { rot: [mastSlopeAng, 0, 0] });

    const mastColumn = markNamedPart(makeMesh('upright_mast_column', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, mastLen, 0.115 * S, 0.024 * S, 2, sm, 0.88)), matFrame));
    const mastFrontShield = makeMesh('mast_front_shroud', makeRoundedBox(0.11 * S, mastLen * 0.86, 0.024 * S, 0.010 * S, 2, sm), matShroud);
    mastFrontShield.position.set(0, 0, 0.056 * S);
    const mastRearPanel = makeMesh('mast_rear_service_panel', makeRecessedPanel(0.105 * S, mastLen * 0.72, 0.026 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matShroud);
    mastRearPanel.position.set(0, -0.02 * S, -0.052 * S);
    const mastAccentBar = makeMesh('mast_accent_strip', makeRoundedBox(0.018 * S, mastLen * 0.64, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    mastAccentBar.position.set(0, 0.04 * S, 0.068 * S);
    mastOff.add(mastColumn, mastFrontShield, mastRearPanel, mastAccentBar);

    for (let i = 0; i < 4; i++) {
        const ly = -0.28 * S + i * 0.055 * S;
        const louver = makeMesh(`mast_rear_louver_${i}`, makeRoundedBox(0.072 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5), matFrame);
        louver.position.set(0, ly, -0.060 * S);
        mastOff.add(louver);
    }

    const axleHub = makeMesh('arm_axle_crossbar', makeRoundedBox(L.armPivotX * 2 + 0.06 * S, 0.078 * S, 0.078 * S, 0.022 * S, 2, sm), matFrame);
    axleHub.position.set(0, L.armPivotY, L.armPivotZ);
    animGroup.add(axleHub);

    // Resistance Control Lever (satisfies hinge_mechanism lever_pivot contract)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.095 * S, 1.02 * S, L.mastTopZ - 0.01 * S], {
        role: 'resistance_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: stridePhase
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(stridePhase - 0.5) * 0.45, 0, 0] });
    const leverCollar = makeMesh('resistance_lever_collar', makeRoundedBox(0.032 * S, 0.052 * S, 0.052 * S, 0.010 * S, 1, 2.5), matMetal);
    const leverStem = makeStrutBetween('resistance_lever_stem', [-0.008 * S, 0, 0], [-0.038 * S, 0.095 * S, 0.065 * S], 0.010 * S, matMetal, { parent: leverOff });
    const leverKnob = makeMesh('resistance_lever_knob', makeRoundedBox(0.036 * S, 0.036 * S, 0.052 * S, 0.012 * S, 2, 2.3), matRubber);
    leverKnob.position.set(-0.042 * S, 0.105 * S, 0.072 * S);
    leverOff.add(leverCollar, leverStem, leverKnob);

    // Stationary Heart-Rate Bullhorn Grips
    const pulseBarPtsL = [[0, 1.18 * S, L.mastTopZ + 0.02 * S], [0.11 * S, 1.18 * S, L.mastTopZ + 0.07 * S], [0.13 * S, 1.21 * S, L.mastTopZ + 0.19 * S]];
    const pulseBarPtsR = [[0, 1.18 * S, L.mastTopZ + 0.02 * S], [-0.11 * S, 1.18 * S, L.mastTopZ + 0.07 * S], [-0.13 * S, 1.21 * S, L.mastTopZ + 0.19 * S]];
    const pulseL = makeMesh('pulse_grip_l', makeTaperedTube(pulseBarPtsL, [0.016 * S, 0.017 * S, 0.017 * S], 10, 10), matRubber);
    const pulseR = makeMesh('pulse_grip_r', makeTaperedTube(pulseBarPtsR, [0.016 * S, 0.017 * S, 0.017 * S], 10, 10), matRubber);
    const sensorL = makeMesh('pulse_sensor_l', makeRoundedBox(0.038 * S, 0.036 * S, 0.065 * S, 0.014 * S, 1, 2.4), matMetal);
    sensorL.position.set(0.125 * S, 1.20 * S, L.mastTopZ + 0.145 * S);
    const sensorR = makeMesh('pulse_sensor_r', makeRoundedBox(0.038 * S, 0.036 * S, 0.065 * S, 0.014 * S, 1, 2.4), matMetal);
    sensorR.position.set(-0.125 * S, 1.20 * S, L.mastTopZ + 0.145 * S);
    animGroup.add(pulseL, pulseR, sensorL, sensorR);

    // 4. Ergonomic Telemetry Console with 512px Screen & Tactile Buttons
    const consolePivot = markNamedPart(mountPivotAtLocal('console_mount_anchor', animGroup, [0, L.mastTopY + 0.10 * S, L.mastTopZ + 0.05 * S]));
    const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.52, 0, 0] });

    const consoleNeck = makeMesh('console_neck_bracket', makeRoundedBox(0.16 * S, 0.12 * S, 0.095 * S, 0.018 * S, 2, sm), matFrame);
    consoleNeck.position.set(0, -0.09 * S, -0.02 * S);
    const consoleBody = markNamedPart(makeMesh('telemetry_console_body', bakeConvexEdgeHighlight(makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.032 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' })), matShroud));
    const consoleRearCap = makeMesh('console_rear_housing', makeRoundedBox(L.consoleW * 0.88, L.consoleH * 0.82, 0.036 * S, 0.014 * S, 2, 2.4), matFrame);
    consoleRearCap.position.set(0, 0, -L.consoleD * 0.5 - 0.010 * S);
    const consoleGlass = makeMesh('console_screen_glass', makeRoundedBox(L.consoleW - 0.072 * S, L.consoleH * 0.62, 0.006 * S, 0.002 * S, 1, 2.6), matGlass, false);
    consoleGlass.position.set(0, 0.026 * S, L.consoleD * 0.5 - 0.008 * S);
    consoleOff.add(consoleNeck, consoleBody, consoleRearCap, consoleGlass);

    mountSurfaceDecal('console_telemetry_display', consoleBody, matScreen, [L.consoleW - 0.076 * S, L.consoleH * 0.60], {
        face: '+z', insideRecess: true, recessDepth: 0.017 * S, surfaceOffset: 0.004, offsetUV: [0, 0.026 * S]
    });

    const startKey = makeMesh('console_btn_start', makeRoundedBox(0.068 * S, 0.024 * S, 0.014 * S, 0.006 * S, 1, 2.5), matGlow, false);
    startKey.position.set(0.055 * S, -0.098 * S, L.consoleD * 0.5 + 0.002 * S);
    const stopKey = makeMesh('console_btn_stop', makeRoundedBox(0.068 * S, 0.024 * S, 0.014 * S, 0.006 * S, 1, 2.5), matStopKey);
    stopKey.position.set(-0.055 * S, -0.098 * S, L.consoleD * 0.5 + 0.002 * S);
    consoleOff.add(startKey, stopKey);

    for (const sgn of [-1, 1]) {
        const keyPad = makeMesh(`console_quick_keys_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.046 * S, 0.024 * S, 0.012 * S, 0.005 * S, 1, 2.5), matRubber);
        keyPad.position.set(sgn * 0.145 * S, -0.098 * S, L.consoleD * 0.5 + 0.001 * S);
        consoleOff.add(keyPad);
    }

    // 5. Optional Structure Knob: Water Bottle Cage, Sports Bottle, Cooling Fan Vents & Tablet Ledge
    if (hasBottleAndFan) {
        const cageY = 0.86 * S;
        const cageZ = L.mastBaseZ + (L.mastTopZ - L.mastBaseZ) * 0.64 + 0.088 * S;
        const cageBase = makeMesh('bottle_cage_mount', makeRoundedBox(0.095 * S, 0.12 * S, 0.095 * S, 0.016 * S, 2, sm), matFrame);
        cageBase.position.set(0, cageY, cageZ);
        animGroup.add(cageBase);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.018 * S], [0.035 * S, 0.14 * S],
            [0.026 * S, 0.165 * S], [0.022 * S, 0.185 * S], [0, 0.185 * S]
        ], 12);
        const bottle = markNamedPart(makeMesh('sports_water_bottle', bottleGeo, matBottle, false));
        bottle.position.set(0, cageY - 0.03 * S, cageZ + 0.010 * S);
        const bottleCap = makeMesh('sports_bottle_cap', makeLatheProfile([
            [0, 0], [0.025 * S, 0], [0.025 * S, 0.026 * S], [0.011 * S, 0.030 * S], [0.010 * S, 0.048 * S], [0, 0.048 * S]
        ], 10), matRubber);
        bottleCap.position.set(0, cageY + 0.15 * S, cageZ + 0.010 * S);
        animGroup.add(bottle, bottleCap);
        bottleGeo.dispose();

        const tabletLedge = makeMesh('console_tablet_ledge', makeRoundedBox(0.24 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5), matRubber);
        tabletLedge.position.set(0, -L.consoleH * 0.5 - 0.004 * S, L.consoleD * 0.5 + 0.018 * S);
        consoleOff.add(tabletLedge);

        for (const sgn of [-1, 1]) {
            const fanPod = makeMesh(`console_fan_pod_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.056 * S, 0.064 * S, 0.034 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }), matFrame);
            fanPod.position.set(sgn * (L.consoleW * 0.5 + 0.022 * S), -0.02 * S, 0);
            consoleOff.add(fanPod);
        }
    }

    // 6. Dual Articulated Moving Handlebars, Pedal Rails & Oversized Cushioned Pedals
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const swing = sgn > 0 ? armSwingRad : -armSwingRad;
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${st}_pivot`, animGroup, [sgn * L.armPivotX, L.armPivotY, L.armPivotZ], {
            role: 'elliptical_handlebar', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-28, 28] }, defaultOpenRatio: stridePhase
        }));
        const armOff = makeOffsetGroup(armPivot, `arm_${st}_offset`, { rot: [swing, 0, 0] });

        const pivotCap = makeMesh(`arm_pivot_cap_${st}`, makeLatheProfile([
            [0, -0.024 * S], [0.044 * S, -0.024 * S], [0.048 * S, 0], [0.042 * S, 0.024 * S], [0, 0.024 * S]
        ], 12), matMetal);
        pivotCap.rotation.z = Math.PI * 0.5;
        armOff.add(pivotCap);

        const upperHandlePts = [
            [0, 0, 0],
            [sgn * 0.035 * S, 0.14 * S, 0.05 * S],
            [sgn * 0.065 * S, 0.30 * S, 0.09 * S],
            [sgn * 0.072 * S, 0.44 * S, 0.06 * S]
        ];
        const upperArm = markNamedPart(makeMesh(`handlebar_upper_${st}`, makeTaperedTube(upperHandlePts, [0.021 * S, 0.019 * S, 0.018 * S, 0.018 * S], 12, 10), matMetal));
        const gripPts = [
            [sgn * 0.046 * S, 0.19 * S, 0.065 * S],
            [sgn * 0.066 * S, 0.32 * S, 0.088 * S],
            [sgn * 0.072 * S, 0.435 * S, 0.062 * S]
        ];
        const gripSleeve = makeMesh(`handlebar_grip_${st}`, makeTaperedTube(gripPts, 0.024 * S, 10, 10), matRubber);
        const gripEndCap = makeMesh(`handlebar_endcap_${st}`, makeRoundedBox(0.038 * S, 0.024 * S, 0.038 * S, 0.010 * S, 1, 2.4), matGlow, false);
        gripEndCap.position.set(sgn * 0.072 * S, 0.446 * S, 0.060 * S);
        armOff.add(upperArm, gripSleeve, gripEndCap);

        const lowerPts = [
            [0, 0, 0],
            [sgn * 0.012 * S, -L.armLowerDrop * 0.48, 0.03 * S],
            [sgn * 0.008 * S, -L.armLowerDrop, 0.04 * S]
        ];
        const lowerArm = makeMesh(`handlebar_lower_${st}`, makeTaperedTube(lowerPts, [0.022 * S, 0.020 * S, 0.019 * S], 10, 10), matFrame);
        const clevis = makeMesh(`arm_clevis_${st}`, makeRoundedBox(0.052 * S, 0.056 * S, 0.064 * S, 0.012 * S, 1, 2.5), matMetal);
        clevis.position.set(sgn * 0.008 * S, -L.armLowerDrop, 0.04 * S);
        armOff.add(lowerArm, clevis);

        // World coordinates of the lower clevis joint under current swing angle
        const cLocY = -L.armLowerDrop;
        const cLocZ = 0.04 * S;
        const clevisWorld = [
            sgn * (L.armPivotX + 0.008 * S),
            L.armPivotY + cLocY * Math.cos(swing) - cLocZ * Math.sin(swing),
            L.armPivotZ + cLocY * Math.sin(swing) + cLocZ * Math.cos(swing)
        ];
        const pinW = crankPinWorld[st];

        makeStrutBetween(`pedal_rail_${st}`, clevisWorld, pinW, [0.022 * S, 0.022 * S], matMetal, {
            parent: animGroup, embed: 0.018 * S
        });

        const tPed = 0.56;
        const px = clevisWorld[0] + (pinW[0] - clevisWorld[0]) * tPed;
        const py = clevisWorld[1] + (pinW[1] - clevisWorld[1]) * tPed;
        const pz = clevisWorld[2] + (pinW[2] - clevisWorld[2]) * tPed;

        const pedalMount = makeMesh(`pedal_mount_${st}`, makeRoundedBox(0.072 * S, 0.048 * S, 0.16 * S, 0.010 * S, 1, 2.5), matFrame);
        pedalMount.position.set(px, py + 0.016 * S, pz);
        const pedalDeck = markNamedPart(makeMesh(`foot_pedal_${st}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalL, 0.014 * S, 2, 2.4)), matRubber));
        pedalDeck.position.set(px, py + 0.052 * S, pz);
        const pedalRim = makeMesh(`foot_pedal_rim_${st}`, makeRoundedBox(L.pedalW + 0.012 * S, 0.020 * S, L.pedalL + 0.012 * S, 0.008 * S, 2, 2.5), matShroud);
        pedalRim.position.set(px, py + 0.036 * S, pz);
        const toeGuard = makeMesh(`foot_pedal_toeguard_${st}`, makeRoundedBox(L.pedalW * 0.92, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.5), matRubber);
        toeGuard.position.set(px, py + 0.078 * S, pz - L.pedalL * 0.5 + 0.018 * S);
        animGroup.add(pedalMount, pedalDeck, pedalRim, toeGuard);

        for (let r = -2; r <= 2; r++) {
            const tread = makeMesh(`pedal_tread_${st}_${r + 2}`, makeRoundedBox(L.pedalW * 0.78, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matFrame);
            tread.position.set(px, py + 0.072 * S, pz + r * 0.058 * S);
            animGroup.add(tread);
        }
    }

    // 7. Sockets & Analytical Physics Colliders
    addSocket('seat_point', animGroup, [0, 0.34 * S, 0.06 * S], [0, Math.PI, 0], { accepts: ['character_driver', 'character_rider', 'vfx_status'] });
    addSocket('tabletop_center', consoleOff, [0, -L.consoleH * 0.5 + 0.01 * S, L.consoleD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [0, 0.88 * S, L.mastBaseZ + 0.17 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_elliptical_base', type: 'box', parentNode: animGroup,
        center: [0, 0.30 * S, 0.04 * S], halfExtents: [L.stabHalfW + 0.04 * S, 0.30 * S, L.halfL + 0.02 * S], layer: 'prop'
    });
    addCollider({
        name: 'col_elliptical_mast', type: 'box', parentNode: animGroup,
        center: [0, 0.96 * S, L.mastTopZ + 0.02 * S], halfExtents: [L.armPivotX + 0.12 * S, 0.62 * S, 0.24 * S], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}