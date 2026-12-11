// Asset: camera_gimbal | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// 3-Axis Motorized Cinema Camera Gimbal with articulated pan/roll/pitch pivots, focus wheel, OLED telemetry, and mirrorless cine camera.

export const meta = {
    id: 'camera_gimbal',
    name: '3-Axis Cinema Camera Gimbal',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'camera_stabilizer', 'gimbal_rig'],
    sceneTags: ['ecommerce', 'product', 'camera', 'gimbal', 'stabilizer', 'cinema', 'studio', 'tech'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_stealth', options: ['carbon_stealth', 'titanium_pro', 'crimson_cine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTripodBase: { type: 'boolean', group: 'structure', default: true },
        hasFollowFocus: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carbon Stealth Pro', values: { colorway: 'carbon_stealth', accentColor: '', armSpan: 1.0, hasTripodBase: true, hasFollowFocus: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Plinth Edition', values: { colorway: 'titanium_pro', accentColor: '', armSpan: 0.85, hasTripodBase: false, hasFollowFocus: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Cinema Rig', values: { colorway: 'crimson_cine', accentColor: '', armSpan: 1.2, hasTripodBase: true, hasFollowFocus: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Studio Telemetry', values: { colorway: 'carbon_stealth', accentColor: '#00E5FF', armSpan: 1.0, hasTripodBase: true, hasFollowFocus: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Titanium Studio Stand', values: { colorway: 'titanium_pro', accentColor: '#FF9E2C', armSpan: 1.1, hasTripodBase: false, hasFollowFocus: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cinema_matte_box', 'wireless_follow_focus', 'studio_field_monitor', 'carbon_camera_slider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_stealth', 'titanium_pro', 'crimson_cine'], 'carbon_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpan = clamp(options.armSpan, 0.85, 1.2, 1.0);
    const hasTripodBase = options.hasTripodBase !== undefined ? Boolean(options.hasTripodBase) : true;
    const hasFollowFocus = options.hasFollowFocus !== undefined ? Boolean(options.hasFollowFocus) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpan, hasTripodBase, hasFollowFocus, nightMode, scale: S });

    const PALETTES = {
        carbon_stealth: { body: '#2B303A', metal: '#5A6372', accent: '#C93B4B', grip: '#1F232B', cam: '#232730', glow: '#00E5FF' },
        titanium_pro: { body: '#5E6876', metal: '#B8C4D0', accent: '#D4A24C', grip: '#2B3038', cam: '#343B46', glow: '#FF9E2C' },
        crimson_cine: { body: '#36272C', metal: '#8A94A2', accent: '#C93B4B', grip: '#221E22', cam: '#2A252A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_stealth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseHeight = (hasTripodBase ? 0.21 : 0.11) * S;
    const L = strictLayout({
        S,
        armSpan,
        baseH: baseHeight,
        rPlinth: 0.23 * S,
        tripodSpread: 0.27 * S,
        handleH: 0.34 * S,
        rHandle: 0.044 * S,
        ctrlHeadH: 0.13 * S,
        ctrlHeadW: 0.105 * S,
        ctrlHeadD: 0.105 * S,
        panMotorY: baseHeight + 0.34 * S + 0.13 * S + 0.032 * S,
        rMotor: 0.048 * S,
        motorThick: 0.048 * S,
        rollYRel: 0.255 * S * armSpan,
        rollZRel: -0.215 * S * armSpan,
        pitchXRel: 0.195 * S * armSpan,
        pitchZRel: 0.215 * S * armSpan,
        camW: 0.22 * S,
        camH: 0.155 * S,
        camD: 0.135 * S,
        rLens: 0.062 * S,
        lensLen: 0.165 * S
    });

    const matBody = makeMat('mat_gimbal_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_gimbal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_gimbal_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_gimbal_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matCam = makeMat('mat_gimbal_camera', 'primary_surface', {
        color: pal.cam, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48, microKind: 'leather'
    });
    const matGlass = makeMat('mat_gimbal_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_gimbal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_stealth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gimbal_body) matByName.mat_gimbal_body.color.set(p.body);
        if (matByName.mat_gimbal_metal) matByName.mat_gimbal_metal.color.set(p.metal);
        if (matByName.mat_gimbal_accent) matByName.mat_gimbal_accent.color.set(p.accent);
        if (matByName.mat_gimbal_grip) matByName.mat_gimbal_grip.color.set(p.grip);
        if (matByName.mat_gimbal_camera) matByName.mat_gimbal_camera.color.set(p.cam);
        if (matByName.mat_gimbal_glow) {
            matByName.mat_gimbal_glow.color.set(g);
            setDayEmissive(matByName.mat_gimbal_glow, g, 0.45);
            setNightEmissive(matByName.mat_gimbal_glow, g, 1.55);
        }
    });

    // --- 1. Base: Folding Mini-Tripod OR Studio Showcase Plinth ---
    if (hasTripodBase) {
        const tripodHub = markNamedPart(makeMesh(
            'gimbal_tripod_hub',
            makeLatheProfile([
                [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S],
                [0.056 * S, 0.044 * S], [0.048 * S, 0.058 * S], [0, 0.058 * S]
            ], 20),
            matMetal
        ));
        tripodHub.position.set(0, L.baseH - 0.036 * S, 0);
        animGroup.add(tripodHub);

        const tripodRing = makeMesh(
            'gimbal_tripod_lock_ring',
            makeLatheProfile([
                [0, 0], [0.054 * S, 0], [0.054 * S, 0.018 * S], [0, 0.018 * S]
            ], 20),
            matAccent
        );
        tripodRing.position.set(0, L.baseH + 0.016 * S, 0);
        animGroup.add(tripodRing);

        const legAngles = [Math.PI * 0.30, -Math.PI * 0.30, Math.PI];
        const footPadGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.030 * S, 0.010 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        for (let i = 0; i < legAngles.length; i++) {
            const ang = legAngles[i];
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const legPts = [
                [sx * 0.036 * S, L.baseH - 0.010 * S, sz * 0.036 * S],
                [sx * (L.tripodSpread * 0.56), L.baseH * 0.56, sz * (L.tripodSpread * 0.56)],
                [sx * L.tripodSpread, 0.016 * S, sz * L.tripodSpread]
            ];
            const legMesh = makeMesh(
                `gimbal_tripod_leg_${i + 1}`,
                makeTaperedTube(legPts, [0.024 * S, 0.021 * S, 0.017 * S], 14, 10, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }),
                matBody
            );
            const footPad = makeMesh(`gimbal_tripod_foot_${i + 1}`, footPadGeo, matGrip);
            footPad.position.set(sx * L.tripodSpread, 0, sz * L.tripodSpread);
            animGroup.add(legMesh, footPad);
        }
        footPadGeo.dispose();
    } else {
        const plinth = markNamedPart(makeMesh(
            'gimbal_showcase_plinth',
            makeLatheProfile([
                [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.018 * S],
                [L.rPlinth * 0.94, 0.034 * S], [L.rPlinth * 0.90, L.baseH - 0.014 * S],
                [L.rPlinth * 0.84, L.baseH], [0, L.baseH]
            ], 28),
            matGrip
        ));
        plinth.position.set(0, 0, 0);
        animGroup.add(plinth);

        const plinthRing = makeMesh(
            'gimbal_plinth_trim_ring',
            makeLatheProfile([
                [0, 0], [L.rPlinth * 0.93, 0], [L.rPlinth * 0.93, 0.014 * S], [0, 0.014 * S]
            ], 28),
            matAccent
        );
        plinthRing.position.set(0, L.baseH * 0.42, 0);
        animGroup.add(plinthRing);

        const plaqueBezel = markNamedPart(makeMesh(
            'gimbal_plinth_plaque_bezel',
            makeRoundedBox(0.19 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.012 * S, [0, -0.006 * S, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_gimbal_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RS-PRO 3X', w * 0.5, h * 0.48, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('CINEMA GIMBAL', w * 0.5, h * 0.80, w - 48);
        }, { width: 512, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true });
        mountSurfaceDecal('gimbal_plinth_plaque_face', plaqueBezel, matPlaque, [0.165 * S, 0.040 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    // --- 2. Ergonomic Battery Grip Handle & Control Head ---
    const handleBaseY = L.baseH - 0.010 * S;
    const handleMesh = markNamedPart(makeMesh(
        'gimbal_battery_handle',
        makeLatheProfile([
            [0, 0], [L.rHandle * 0.92, 0], [L.rHandle, 0.022 * S],
            [L.rHandle * 1.04, L.handleH * 0.45], [L.rHandle * 0.98, L.handleH * 0.88],
            [L.rHandle * 1.06, L.handleH], [0, L.handleH]
        ], 20),
        matGrip
    ));
    handleMesh.position.set(0, handleBaseY, 0);
    animGroup.add(handleMesh);

    const handleSpine = makeMesh(
        'gimbal_handle_spine_trim',
        makeRoundedBox(0.024 * S, L.handleH * 0.76, L.rHandle * 2.08, 0.008 * S, 2, roleProfile.smoothness),
        matBody
    );
    handleSpine.position.set(0, handleBaseY + L.handleH * 0.48, 0);
    animGroup.add(handleSpine);

    const pipGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.2);
    for (let i = 0; i < 4; i++) {
        const pip = makeMesh(`gimbal_battery_led_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set(L.rHandle * 0.98, handleBaseY + 0.08 * S + i * 0.022 * S, 0.010 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const ctrlHeadY = handleBaseY + L.handleH + L.ctrlHeadH * 0.46;
    const ctrlHead = markNamedPart(makeMesh(
        'gimbal_control_head',
        makeRoundedBox(L.ctrlHeadW, L.ctrlHeadH, L.ctrlHeadD, 0.022 * S, 3, roleProfile.smoothness),
        matBody
    ));
    ctrlHead.position.set(0, ctrlHeadY, 0);
    animGroup.add(ctrlHead);

    // Rear (-Z) Operator OLED Display & Joystick/Buttons
    const oledBezel = markNamedPart(makeMesh(
        'gimbal_oled_bezel',
        makeRoundedBox(0.078 * S, 0.056 * S, 0.020 * S, 0.006 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(oledBezel, ctrlHead, '-z', 0.008 * S, [0, 0.022 * S, 0], animGroup);
    const matOled = makeCanvasDecal('mat_gimbal_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A0E14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PF  3-AXIS', 28, 72, w - 160);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 110, 34, 80, 38);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('24.0 FPS  |  0.0°', 28, 146, w - 56);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(48, 204);
        ctx2d.lineTo(w - 48, 204);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.5 - 24, 194, 48, 20);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });
    mountSurfaceDecal('gimbal_oled_screen', oledBezel, matOled, [0.066 * S, 0.042 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const joyBase = makeMesh(
        'gimbal_joystick_cap',
        makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S],
            [0.019 * S, 0.020 * S], [0.018 * S, 0.026 * S], [0, 0.023 * S]
        ], 14),
        matGrip
    );
    joyBase.rotation.x = -Math.PI * 0.5;
    joyBase.position.set(0, ctrlHeadY - 0.028 * S, -L.ctrlHeadD * 0.5 + 0.004 * S);
    animGroup.add(joyBase);

    const recBtn = makeMesh('gimbal_record_button', makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4), matAccent);
    recBtn.position.set(-0.028 * S, ctrlHeadY - 0.032 * S, -L.ctrlHeadD * 0.5 - 0.002 * S);
    const modeBtn = makeMesh('gimbal_mode_button', makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal);
    modeBtn.position.set(0.028 * S, ctrlHeadY - 0.032 * S, -L.ctrlHeadD * 0.5 - 0.002 * S);
    animGroup.add(recBtn, modeBtn);

    // Front (+Z) Ergonomic Index Trigger & Side Focus Wheel
    const triggerGuard = makeMesh(
        'gimbal_front_trigger',
        makeRoundedBox(0.026 * S, 0.044 * S, 0.030 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    triggerGuard.position.set(0, ctrlHeadY - 0.010 * S, L.ctrlHeadD * 0.5 + 0.006 * S);
    animGroup.add(triggerGuard);

    const focusWheelPivot = markNamedPart(mountPivotAtLocal('focus_wheel_pivot', animGroup, [L.ctrlHeadW * 0.5 + 0.012 * S, ctrlHeadY + 0.008 * S, 0.012 * S], {
        role: 'focus_dial', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const focusWheelDrum = makeMesh(
        'gimbal_focus_wheel_drum',
        makeLatheProfile([
            [0, -0.016 * S], [0.026 * S, -0.016 * S], [0.030 * S, -0.012 * S],
            [0.030 * S, 0.012 * S], [0.026 * S, 0.016 * S], [0, 0.016 * S]
        ], 20),
        matGrip
    );
    focusWheelDrum.rotation.z = -Math.PI * 0.5;
    const focusWheelAccent = makeMesh(
        'gimbal_focus_wheel_ring',
        makeLatheProfile([
            [0, -0.005 * S], [0.0315 * S, -0.005 * S], [0.0315 * S, 0.005 * S], [0, 0.005 * S]
        ], 20),
        matAccent
    );
    focusWheelAccent.rotation.z = -Math.PI * 0.5;
    focusWheelPivot.add(focusWheelDrum, focusWheelAccent);

    // --- 3. Axis 1: Pan Motor & Swept Pan-to-Roll Arm ---
    const panPivot = markNamedPart(mountPivotAtLocal('pan_axis_pivot', animGroup, [0, L.panMotorY, 0], {
        role: 'gimbal_pan', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', swayAmpDeg: 8, swayHz: 0.35 }
    }));
    const panMotorDrum = markNamedPart(makeMesh(
        'gimbal_pan_motor_drum',
        makeLatheProfile([
            [0, -L.motorThick * 0.55], [L.rMotor * 0.88, -L.motorThick * 0.55],
            [L.rMotor, -L.motorThick * 0.35], [L.rMotor, L.motorThick * 0.35],
            [L.rMotor * 0.88, L.motorThick * 0.55], [0, L.motorThick * 0.55]
        ], 24),
        matMetal
    ));
    const panAccentCollar = makeMesh(
        'gimbal_pan_accent_ring',
        makeLatheProfile([
            [0, -0.006 * S], [L.rMotor * 1.03, -0.006 * S], [L.rMotor * 1.03, 0.006 * S], [0, 0.006 * S]
        ], 24),
        matAccent
    );
    const panLockTab = makeMesh('gimbal_pan_axis_lock', makeRoundedBox(0.022 * S, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.3), matAccent);
    panLockTab.position.set(L.rMotor * 0.92, 0.004 * S, 0);
    panPivot.add(panMotorDrum, panAccentCollar, panLockTab);

    const panArmPts = [
        [0, 0.010 * S, -0.015 * S],
        [0, 0.036 * S, L.rollZRel * 0.62],
        [0, L.rollYRel * 0.42, L.rollZRel * 0.98],
        [0, L.rollYRel, L.rollZRel]
    ];
    const panSweepArm = markNamedPart(makeMesh(
        'gimbal_pan_sweep_arm',
        makeTaperedTube(panArmPts, [0.028 * S, 0.026 * S, 0.024 * S, 0.024 * S], 18, 10, {
            profile: 'rect', aspect: 0.68, widthHint: [1, 0, 0], capEnds: true
        }),
        matBody
    ));
    panPivot.add(panSweepArm);

    // --- 4. Axis 2: Roll Motor & L-Shaped Roll Arm ---
    const rollPivot = markNamedPart(mountPivotAtLocal('roll_axis_pivot', panPivot, [0, L.rollYRel, L.rollZRel], {
        role: 'gimbal_roll', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));
    const rollMotorDrum = markNamedPart(makeMesh(
        'gimbal_roll_motor_drum',
        makeLatheProfile([
            [0, -L.motorThick * 0.55], [L.rMotor * 0.86, -L.motorThick * 0.55],
            [L.rMotor, -L.motorThick * 0.35], [L.rMotor, L.motorThick * 0.35],
            [L.rMotor * 0.84, L.motorThick * 0.55], [0, L.motorThick * 0.55]
        ], 24),
        matMetal
    ));
    rollMotorDrum.rotation.x = -Math.PI * 0.5;
    const rollAccentRing = makeMesh(
        'gimbal_roll_accent_ring',
        makeLatheProfile([
            [0, -0.006 * S], [L.rMotor * 1.03, -0.006 * S], [L.rMotor * 1.03, 0.006 * S], [0, 0.006 * S]
        ], 24),
        matAccent
    );
    rollAccentRing.rotation.x = -Math.PI * 0.5;
    rollPivot.add(rollMotorDrum, rollAccentRing);

    const matMotorBadge = makeCanvasDecal('mat_gimbal_motor_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('3X', w * 0.5, h * 0.58, w * 0.58);
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });
    mountSurfaceDecal('gimbal_roll_motor_cap', rollMotorDrum, matMotorBadge, [0.064 * S, 0.064 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rollPivot });

    const rollArmPts = [
        [0.015 * S, 0, 0],
        [L.pitchXRel * 0.85, 0, 0],
        [L.pitchXRel, 0, L.pitchZRel * 0.22],
        [L.pitchXRel, 0, L.pitchZRel]
    ];
    const rollArmMesh = markNamedPart(makeMesh(
        'gimbal_roll_l_arm',
        makeTaperedTube(rollArmPts, [0.023 * S, 0.022 * S, 0.022 * S, 0.021 * S], 18, 10, {
            profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
        }),
        matBody
    ));
    const rollBalanceKnob = makeMesh(
        'gimbal_roll_balance_knob',
        makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, 0.016 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
        ], 14),
        matAccent
    );
    rollBalanceKnob.position.set(L.pitchXRel * 0.55, 0.014 * S, 0);
    rollPivot.add(rollArmMesh, rollBalanceKnob);

    // --- 5. Axis 3: Pitch Motor, Quick-Release Cradle & Cinema Camera ---
    const pitchPivot = markNamedPart(mountPivotAtLocal('pitch_axis_pivot', rollPivot, [L.pitchXRel, 0, L.pitchZRel], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 90] }
    }));
    const pitchMotorDrum = markNamedPart(makeMesh(
        'gimbal_pitch_motor_drum',
        makeLatheProfile([
            [0, -L.motorThick * 0.52], [L.rMotor * 0.84, -L.motorThick * 0.52],
            [L.rMotor * 0.96, -L.motorThick * 0.34], [L.rMotor * 0.96, L.motorThick * 0.34],
            [L.rMotor * 0.82, L.motorThick * 0.52], [0, L.motorThick * 0.52]
        ], 24),
        matMetal
    ));
    pitchMotorDrum.rotation.z = -Math.PI * 0.5;
    const pitchAccentRing = makeMesh(
        'gimbal_pitch_accent_ring',
        makeLatheProfile([
            [0, -0.005 * S], [L.rMotor * 0.99, -0.005 * S], [L.rMotor * 0.99, 0.005 * S], [0, 0.005 * S]
        ], 24),
        matAccent
    );
    pitchAccentRing.rotation.z = -Math.PI * 0.5;
    pitchPivot.add(pitchMotorDrum, pitchAccentRing);
    mountSurfaceDecal('gimbal_pitch_motor_cap', pitchMotorDrum, matMotorBadge, [0.060 * S, 0.060 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pitchPivot });

    const camX = -L.pitchXRel;
    const cradleY = -L.camH * 0.5 - 0.022 * S;
    const cradleArmPts = [
        [-0.012 * S, 0, 0],
        [-0.032 * S, cradleY, 0],
        [camX - 0.05 * S, cradleY, 0]
    ];
    const pitchCradleArm = makeMesh(
        'gimbal_pitch_cradle_arm',
        makeTaperedTube(cradleArmPts, [0.020 * S, 0.018 * S, 0.018 * S], 14, 10, {
            profile: 'rect', aspect: 0.65, widthHint: [0, 0, 1], capEnds: true
        }),
        matBody
    );
    const qrPlate = markNamedPart(makeMesh(
        'gimbal_quick_release_plate',
        makeRoundedBox(0.145 * S, 0.022 * S, 0.145 * S, 0.006 * S, 2, roleProfile.smoothness),
        matAccent
    ));
    qrPlate.position.set(camX, cradleY + 0.016 * S, 0.006 * S);
    const qrLever = makeMesh('gimbal_qr_lock_lever', makeRoundedBox(0.026 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.2), matMetal);
    qrLever.position.set(camX - 0.074 * S, cradleY + 0.016 * S, 0.022 * S);
    pitchPivot.add(pitchCradleArm, qrPlate, qrLever);

    // Compact Mirrorless Cinema Camera (centered at world X = 0, Z = 0)
    const camBody = markNamedPart(makeMesh(
        'gimbal_camera_body',
        makeRoundedBox(L.camW, L.camH, L.camD, 0.018 * S, 3, roleProfile.smoothness),
        matCam
    ));
    camBody.position.set(camX, 0.006 * S, -0.004 * S);
    pitchPivot.add(camBody);

    const camGrip = makeMesh(
        'gimbal_camera_grip_bulge',
        makeRoundedBox(0.056 * S, L.camH * 0.90, 0.058 * S, 0.018 * S, 2, roleProfile.smoothness),
        matGrip
    );
    camGrip.position.set(camX - L.camW * 0.39, 0.002 * S, L.camD * 0.36);
    const camEvf = makeMesh(
        'gimbal_camera_evf_housing',
        makeRoundedBox(0.092 * S, 0.044 * S, 0.095 * S, 0.012 * S, 2, roleProfile.smoothness),
        matBody
    );
    camEvf.position.set(camX + 0.008 * S, L.camH * 0.5 + 0.018 * S, -0.012 * S);
    const hotShoe = makeMesh(
        'gimbal_camera_hot_shoe',
        makeRoundedBox(0.046 * S, 0.012 * S, 0.046 * S, 0.003 * S, 2, 2.2),
        matMetal
    );
    hotShoe.position.set(camX + 0.008 * S, L.camH * 0.5 + 0.040 * S, -0.012 * S);
    const shutterDial = makeMesh(
        'gimbal_camera_mode_dial',
        makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.016 * S], [0, 0.016 * S]], 16),
        matMetal
    );
    shutterDial.position.set(camX - 0.068 * S, L.camH * 0.5 + 0.004 * S, 0.002 * S);
    const tallyLed = makeMesh('gimbal_camera_tally_led', makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matGlow, false);
    tallyLed.position.set(camX + 0.064 * S, L.camH * 0.34, L.camD * 0.5 - 0.002 * S);
    pitchPivot.add(camGrip, camEvf, hotShoe, shutterDial, tallyLed);

    // Camera Rear (-Z) Live-View LCD Monitor
    const lcdBezel = makeMesh(
        'gimbal_camera_lcd_bezel',
        makeRecessedPanel(0.132 * S, 0.088 * S, 0.018 * S, 0.008 * S, 0.008 * S, 0.004 * S),
        matBody
    );
    lcdBezel.rotation.y = Math.PI;
    mountOnBounds(lcdBezel, camBody, '-z', 0.008 * S, [0.018 * S, -0.006 * S, 0], pitchPivot);
    const matLcd = makeCanvasDecal('mat_gimbal_cam_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w / 3, 18); ctx2d.lineTo(w / 3, h - 18);
        ctx2d.moveTo((w * 2) / 3, 18); ctx2d.lineTo((w * 2) / 3, h - 18);
        ctx2d.moveTo(18, h / 3); ctx2d.lineTo(w - 18, h / 3);
        ctx2d.moveTo(18, (h * 2) / 3); ctx2d.lineTo(w - 18, (h * 2) / 3);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(44, 44, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('REC  00:14:28', 72, 56, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('RAW 4K  ISO 800  F2.0', 30, h - 26, w - 60);
    }, { width: 512, height: 320, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });
    mountSurfaceDecal('gimbal_camera_lcd_screen', lcdBezel, matLcd, [0.114 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: pitchPivot });

    // Cinema Prime Lens Barrel (+Z)
    const lensMountZ = L.camD * 0.5 - 0.014 * S;
    const lensBarrel = markNamedPart(makeMesh(
        'gimbal_cinema_lens_barrel',
        makeLatheProfile([
            [0, 0], [L.rLens * 0.92, 0], [L.rLens * 0.96, 0.028 * S],
            [L.rLens, 0.042 * S], [L.rLens, L.lensLen * 0.78],
            [L.rLens * 1.08, L.lensLen * 0.88], [L.rLens * 1.08, L.lensLen],
            [L.rLens * 0.90, L.lensLen], [L.rLens * 0.84, L.lensLen * 0.84],
            [0, L.lensLen * 0.84]
        ], 28),
        matBody
    ));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(camX + 0.008 * S, 0.004 * S, lensMountZ);
    const lensFocusRing = makeMesh(
        'gimbal_lens_focus_ring',
        makeLatheProfile([
            [0, 0], [L.rLens * 1.05, 0], [L.rLens * 1.05, 0.042 * S], [0, 0.042 * S]
        ], 28),
        matGrip
    );
    lensFocusRing.rotation.x = Math.PI * 0.5;
    lensFocusRing.position.set(camX + 0.008 * S, 0.004 * S, lensMountZ + L.lensLen * 0.34);
    const lensAccentRing = makeMesh(
        'gimbal_lens_cine_ring',
        makeLatheProfile([
            [0, 0], [L.rLens * 1.04, 0], [L.rLens * 1.04, 0.010 * S], [0, 0.010 * S]
        ], 28),
        matAccent
    );
    lensAccentRing.rotation.x = Math.PI * 0.5;
    lensAccentRing.position.set(camX + 0.008 * S, 0.004 * S, lensMountZ + L.lensLen * 0.68);
    const lensGlass = markNamedPart(makeMesh(
        'gimbal_lens_front_glass',
        makeLatheProfile([
            [0, 0], [L.rLens * 0.82, 0], [L.rLens * 0.82, 0.010 * S],
            [L.rLens * 0.48, 0.020 * S], [0, 0.024 * S]
        ], 24),
        matGlass,
        false
    ));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(camX + 0.008 * S, 0.004 * S, lensMountZ + L.lensLen * 0.82);
    pitchPivot.add(lensBarrel, lensFocusRing, lensAccentRing, lensGlass);

    // --- 6. Optional Follow-Focus Motor & Side Sling Briefcase Handle ---
    if (hasFollowFocus) {
        const rodY = cradleY + 0.010 * S;
        const rodX = camX - L.rLens * 1.24;
        const rodMesh = makeStrutBetween(
            'gimbal_ff_support_rod',
            [rodX, rodY, -0.010 * S],
            [rodX, rodY, lensMountZ + L.lensLen * 0.65],
            0.009 * S, matMetal, { embed: 0.010 * S, parent: pitchPivot }
        );
        const rodClamp = makeMesh('gimbal_ff_rod_clamp', makeRoundedBox(0.056 * S, 0.024 * S, 0.032 * S, 0.005 * S, 2, 2.3), matBody);
        rodClamp.position.set(camX - 0.068 * S, rodY, 0.040 * S);
        const ffMotor = markNamedPart(makeMesh(
            'gimbal_ff_motor_unit',
            makeLatheProfile([
                [0, -0.026 * S], [0.026 * S, -0.026 * S], [0.028 * S, -0.018 * S],
                [0.028 * S, 0.018 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]
            ], 18),
            matMetal
        ));
        ffMotor.rotation.x = Math.PI * 0.5;
        ffMotor.position.set(rodX, 0.004 * S, lensMountZ + L.lensLen * 0.46);
        const ffArm = makeStrutBetween(
            'gimbal_ff_motor_bracket',
            [rodX, rodY, lensMountZ + L.lensLen * 0.46],
            [rodX, 0.004 * S, lensMountZ + L.lensLen * 0.46],
            0.011 * S, matBody, { embed: 0.012 * S, parent: pitchPivot }
        );
        const ffGear = makeMesh(
            'gimbal_ff_spur_gear',
            makeBeveledExtrude(makeCogPoints(12, 0.026 * S, 0.019 * S, 0.45), 0.016 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }),
            matAccent
        );
        ffGear.position.set(rodX + 0.018 * S, 0.004 * S, lensMountZ + L.lensLen * 0.46);
        pitchPivot.add(rodClamp, ffMotor, ffGear);
        void rodMesh;
        void ffArm;

        // Asymmetric Side Briefcase Sling Handle on -X side of control head
        const natoClamp = makeMesh('gimbal_nato_side_clamp', makeRoundedBox(0.032 * S, 0.056 * S, 0.044 * S, 0.008 * S, 2, 2.4), matMetal);
        natoClamp.position.set(-L.ctrlHeadW * 0.5 - 0.008 * S, ctrlHeadY, 0);
        const slingPts = [
            [-L.ctrlHeadW * 0.5 - 0.014 * S, ctrlHeadY, 0],
            [-0.145 * S, ctrlHeadY + 0.025 * S, -0.055 * S],
            [-0.175 * S, ctrlHeadY + 0.020 * S, -0.185 * S]
        ];
        const slingArm = markNamedPart(makeMesh(
            'gimbal_sling_briefcase_handle',
            makeTaperedTube(slingPts, [0.018 * S, 0.021 * S, 0.022 * S], 16, 12, { profile: 'round', capEnds: true }),
            matGrip
        ));
        const slingEndCap = makeMesh('gimbal_sling_end_cap', makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.010 * S, 2, 2.4), matAccent);
        slingEndCap.position.set(-0.175 * S, ctrlHeadY + 0.020 * S, -0.188 * S);
        animGroup.add(natoClamp, slingArm, slingEndCap);
    }

    // --- 7. Sockets & Analytical Colliders ---
    const topAnchorY = L.panMotorY + L.rollYRel + L.camH * 0.5 + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('optic_rail', pitchPivot, [camX + 0.008 * S, L.camH * 0.5 + 0.046 * S, -0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_gimbal_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pitchPivot, { name: 'col_gimbal_camera', type: 'box', parentNode: pitchPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}