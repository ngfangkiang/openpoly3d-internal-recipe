// Asset: gimbal_stabilizer | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 3-Axis Handheld Gimbal Stabilizer | Archetype: web3d_showcase | Rig: handheld_showcase
// Hierarchy: anim_root -> pan_pivot -> roll_pivot -> pitch_pivot -> core_pivot (+ optional focus_wheel_pivot)

export const meta = {
    id: 'gimbal_stabilizer',
    name: '3-Axis Gimbal Stabilizer',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'gimbal_stabilizer', 'camera_rig'],
    sceneTags: ['gimbal', 'stabilizer', 'camera', 'creator', 'ecommerce', 'product', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'titanium_silver', 'creator_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasTripodBase: { type: 'boolean', group: 'structure', default: true },
        hasFollowFocus: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Pro Rig', values: { colorway: 'obsidian_pro', accentColor: '', armReach: 1.0, hasTripodBase: true, hasFollowFocus: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mobile Gimbal', values: { colorway: 'titanium_silver', accentColor: '', armReach: 0.85, hasTripodBase: false, hasFollowFocus: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Cinema Kit', values: { colorway: 'creator_crimson', accentColor: '#FF9E2C', armReach: 1.18, hasTripodBase: true, hasFollowFocus: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Studio Telemetry', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', armReach: 1.05, hasTripodBase: true, hasFollowFocus: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Titanium Tripod Mobile', values: { colorway: 'titanium_silver', accentColor: '#3FB950', armReach: 0.95, hasTripodBase: true, hasFollowFocus: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mirrorless_cinema_camera', 'studio_ring_light', 'wireless_lavalier_mic', 'carbon_camera_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'titanium_silver', 'creator_crimson'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.85, 1.18, 1.0);
    const hasTripodBase = options.hasTripodBase !== undefined ? Boolean(options.hasTripodBase) : true;
    const hasFollowFocus = options.hasFollowFocus !== undefined ? Boolean(options.hasFollowFocus) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, hasTripodBase, hasFollowFocus, nightMode, scale: S });

    const PALETTES = {
        obsidian_pro: { body: '#2B303A', grip: '#1D2128', metal: '#9AA4B2', accent: '#D9434E', glow: '#00E5FF' },
        titanium_silver: { body: '#B8C2CC', grip: '#2C323B', metal: '#DCE4EC', accent: '#D4A24C', glow: '#3FB950' },
        creator_crimson: { body: '#342B30', grip: '#1F1B1E', metal: '#C4CCD4', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseH = (hasTripodBase ? 0.24 : 0.056) * S;
    const gripH = 0.34 * S;
    const gripTopY = baseH + gripH;
    const panY = gripTopY + 0.048 * S;
    const rollRelY = 0.228 * S * armReach;
    const rollRelZ = -0.178 * S * armReach;
    const pitchRelX = -0.188 * S * armReach;
    const pitchRelY = 0.016 * S * armReach;
    const pitchRelZ = 0.188 * S * armReach;

    const L = strictLayout({
        S,
        armReach,
        baseH,
        gripBotY: baseH,
        gripH,
        gripTopY,
        rGrip: 0.052 * S,
        rMotorPan: 0.058 * S,
        rMotorRoll: 0.056 * S,
        rMotorPitch: 0.052 * S,
        panY,
        rollRelY,
        rollRelZ,
        pitchRelX,
        pitchRelY,
        pitchRelZ,
        trayY: -0.082 * S,
        camW: 0.172 * S,
        camH: 0.118 * S,
        camD: 0.112 * S,
        topY: panY + rollRelY + pitchRelY + 0.16 * S
    });

    const matBody = makeMat('mat_gimbal_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_gimbal_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_gimbal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_gimbal_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_gimbal_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_gimbal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gimbal_body) matByName.mat_gimbal_body.color.set(p.body);
        if (matByName.mat_gimbal_grip) matByName.mat_gimbal_grip.color.set(p.grip);
        if (matByName.mat_gimbal_metal) matByName.mat_gimbal_metal.color.set(p.metal);
        if (matByName.mat_gimbal_accent) matByName.mat_gimbal_accent.color.set(p.accent);
        if (matByName.mat_gimbal_glow) {
            matByName.mat_gimbal_glow.color.set(g);
            setDayEmissive(matByName.mat_gimbal_glow, g, 0.35);
            setNightEmissive(matByName.mat_gimbal_glow, g, 1.50);
        }
    });

    const matOled = makeCanvasDecal('mat_gimbal_oled', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D121A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('PF  LOCK', 28, 76, w - 56);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('3-AXIS  24FPS', 28, 138, w - 56);
        ctx2d.strokeStyle = '#3B485A';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(28, 182);
        ctx2d.lineTo(w - 28, 182);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 206, Math.round((w - 56) * 0.78), 26);
        ctx2d.strokeStyle = '#8FA4BC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(28, 206, w - 56, 26);
        ctx2d.fillStyle = '#C8D6E5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('BAT 94%  BT ON', 28, 286, w - 56);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_gimbal_motor_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C2CCD8';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const inner = i % 6 === 0 ? r * 0.72 : r * 0.84;
            ctx2d.strokeStyle = i % 6 === 0 ? glowHex : '#9AA4B2';
            ctx2d.lineWidth = i % 6 === 0 ? 5 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E6EEF6';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('360', cx, cy + 11, w * 0.46);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28 });

    const matViewfinder = makeCanvasDecal('mat_gimbal_viewfinder', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(220,235,250,0.45)';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w / 3, 24);
        ctx2d.lineTo(w / 3, h - 24);
        ctx2d.moveTo((w * 2) / 3, 24);
        ctx2d.lineTo((w * 2) / 3, h - 24);
        ctx2d.moveTo(24, h / 3);
        ctx2d.lineTo(w - 24, h / 3);
        ctx2d.moveTo(24, (h * 2) / 3);
        ctx2d.lineTo(w - 24, (h * 2) / 3);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF3B4E';
        ctx2d.beginPath();
        ctx2d.arc(44, 42, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('REC 00:14:22', 68, 54, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('4K60  ISO400  F2.0', 32, h - 28, w - 64);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    // ---- 1. Base: Folding Mini-Tripod OR Weighted Docking Foot ----
    if (hasTripodBase) {
        const tripodHubGeo = makeLatheProfile([
            [0, -0.032 * S], [0.056 * S, -0.032 * S], [0.062 * S, -0.018 * S],
            [0.062 * S, 0.022 * S], [0.052 * S, 0.032 * S], [0, 0.032 * S]
        ], 20);
        const tripodHub = markNamedPart(makeMesh('gimbal_tripod_hub', tripodHubGeo, matMetal));
        tripodHub.position.set(0, L.baseH - 0.014 * S, 0);
        animGroup.add(tripodHub);

        const collarGeo = makeLatheProfile([
            [0, -0.010 * S], [0.057 * S, -0.010 * S], [0.059 * S, 0],
            [0.057 * S, 0.010 * S], [0, 0.010 * S]
        ], 20);
        const tripodCollar = makeMesh('gimbal_tripod_collar', collarGeo, matAccent);
        tripodCollar.position.set(0, L.baseH + 0.012 * S, 0);
        animGroup.add(tripodCollar);

        const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
        const footGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.052 * S, 0.008 * S, 2, roleProfile.smoothness);
        const knuckleGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.042 * S, 0.008 * S, 2, 2.4);
        for (let i = 0; i < legAngles.length; i++) {
            const ang = legAngles[i];
            const dx = Math.sin(ang);
            const dz = Math.cos(ang);
            const legPts = [
                [dx * 0.040 * S, L.baseH - 0.018 * S, dz * 0.040 * S],
                [dx * 0.125 * S, L.baseH * 0.56, dz * 0.125 * S],
                [dx * 0.215 * S, 0.022 * S, dz * 0.215 * S]
            ];
            const legMesh = makeMesh(`gimbal_tripod_leg_${i + 1}`, makeTaperedTube(legPts, [0.020 * S, 0.017 * S, 0.014 * S], 14, 10, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }), matBody);
            const knuckle = makeMesh(`gimbal_tripod_knuckle_${i + 1}`, knuckleGeo, matMetal);
            knuckle.position.set(dx * 0.056 * S, L.baseH - 0.020 * S, dz * 0.056 * S);
            knuckle.rotation.y = ang;
            const foot = makeMesh(`gimbal_tripod_foot_${i + 1}`, footGeo, matGrip);
            foot.position.set(dx * 0.218 * S, 0.012 * S, dz * 0.218 * S);
            foot.rotation.y = ang;
            animGroup.add(legMesh, knuckle, foot);
        }
        footGeo.dispose();
        knuckleGeo.dispose();
    } else {
        const dockGeo = makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.098 * S, 0.016 * S],
            [0.088 * S, 0.044 * S], [0.058 * S, 0.062 * S], [0, 0.062 * S]
        ], 24);
        const dockFoot = markNamedPart(makeMesh('gimbal_dock_base', dockGeo, matBody));
        const dockPadGeo = makeLatheProfile([
            [0, 0], [0.084 * S, 0], [0.084 * S, 0.008 * S], [0, 0.008 * S]
        ], 20);
        const dockPad = makeMesh('gimbal_dock_rubber_pad', dockPadGeo, matGrip);
        const dockRingGeo = makeLatheProfile([
            [0, 0.042 * S], [0.072 * S, 0.042 * S], [0.074 * S, 0.052 * S], [0.060 * S, 0.056 * S], [0, 0.056 * S]
        ], 22);
        const dockRing = makeMesh('gimbal_dock_accent_ring', dockRingGeo, matAccent);
        animGroup.add(dockFoot, dockPad, dockRing);
    }

    // ---- 2. Ergonomic Handle Grip & Control Console ----
    const handleGeo = makeRoundedBox(L.rGrip * 1.92, L.gripH + 0.024 * S, L.rGrip * 2.10, 0.036 * S, 3, 2.6, 1.08);
    const handleMesh = markNamedPart(makeMesh('gimbal_handle_grip', handleGeo, matGrip));
    handleMesh.position.set(0, L.gripBotY + L.gripH * 0.5, 0);
    animGroup.add(handleMesh);

    const neckCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.12, -0.022 * S], [L.rGrip * 1.16, 0],
        [L.rGrip * 1.06, 0.026 * S], [0, 0.026 * S]
    ], 22);
    const neckCollar = markNamedPart(makeMesh('gimbal_neck_collar', neckCollarGeo, matBody));
    neckCollar.position.set(0, L.gripTopY + 0.006 * S, 0);
    animGroup.add(neckCollar);

    const consoleBezel = markNamedPart(makeMesh('gimbal_control_console', makeRoundedBox(0.086 * S, 0.165 * S, 0.030 * S, 0.010 * S, 2, 2.5), matBody));
    mountOnBounds(consoleBezel, handleMesh, '+z', 0.012 * S, [0, 0.045 * S, 0], animGroup);

    const oledHousing = makeMesh('gimbal_oled_bezel', makeRoundedBox(0.068 * S, 0.050 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
    mountOnBounds(oledHousing, consoleBezel, '+z', 0.004 * S, [0, 0.044 * S, 0], animGroup);
    mountSurfaceDecal('gimbal_oled_screen', oledHousing, matOled, [0.060 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const consoleFrontZ = consoleBezel.position.z + 0.015 * S;
    const joyBase = makeMesh('gimbal_joystick_base', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 14), matMetal);
    joyBase.rotation.x = Math.PI * 0.5;
    joyBase.position.set(0, consoleBezel.position.y - 0.010 * S, consoleFrontZ - 0.004 * S);
    const joyCap = makeMesh('gimbal_joystick_cap', makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.018 * S, 0.014 * S], [0.019 * S, 0.022 * S], [0.012 * S, 0.025 * S], [0, 0.023 * S]
    ], 16), matGrip);
    joyCap.rotation.x = Math.PI * 0.5;
    joyCap.position.set(0, consoleBezel.position.y - 0.010 * S, consoleFrontZ + 0.002 * S);
    animGroup.add(joyBase, joyCap);

    const btnGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const btnMode = makeMesh('gimbal_btn_mode', btnGeo, matMetal);
    btnMode.rotation.x = Math.PI * 0.5;
    btnMode.position.set(0.020 * S, consoleBezel.position.y - 0.052 * S, consoleFrontZ - 0.003 * S);
    const btnRec = makeMesh('gimbal_btn_record', btnGeo, matAccent);
    btnRec.rotation.x = Math.PI * 0.5;
    btnRec.position.set(-0.020 * S, consoleBezel.position.y - 0.052 * S, consoleFrontZ - 0.003 * S);
    animGroup.add(btnMode, btnRec);
    btnGeo.dispose();

    // Rear (-Z) Trigger Bay & Battery LED Strip (Back 3/4 polish)
    const rearBay = makeMesh('gimbal_rear_trigger_bay', makeRecessedPanel(0.064 * S, 0.115 * S, 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S), matBody);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.gripTopY - 0.095 * S, -(L.rGrip * 1.05 - 0.004 * S));
    const triggerLever = makeMesh('gimbal_rear_trigger', makeRoundedBox(0.024 * S, 0.054 * S, 0.032 * S, 0.007 * S, 2, 2.5), matAccent);
    triggerLever.position.set(0, L.gripTopY - 0.088 * S, -(L.rGrip * 1.05 + 0.014 * S));
    triggerLever.rotation.x = 0.24;
    const batteryLedBar = makeMesh('gimbal_battery_led_bar', makeRoundedBox(0.034 * S, 0.009 * S, 0.012 * S, 0.003 * S, 2, 2.4), matGlow, false);
    batteryLedBar.position.set(0, L.gripBotY + 0.075 * S, -(L.rGrip * 1.05 + 0.003 * S));
    animGroup.add(rearBay, triggerLever, batteryLedBar);

    // Left (+X) NATO Accessory Rail & Optional Follow-Focus Wheel
    const natoRail = makeMesh('gimbal_nato_rail_l', makeRoundedBox(0.022 * S, 0.125 * S, 0.034 * S, 0.005 * S, 2, 2.4), matMetal);
    mountOnBounds(natoRail, handleMesh, '+x', 0.008 * S, [0, 0.04 * S, 0], animGroup);

    if (hasFollowFocus) {
        const focusPivot = markNamedPart(mountPivotAtLocal('focus_wheel_pivot', animGroup, [natoRail.position.x + 0.032 * S, natoRail.position.y + 0.028 * S, 0.018 * S], {
            role: 'rotary_dial', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const focusAxle = makeStrutBetween('gimbal_focus_axle', [natoRail.position.x - 0.005 * S, natoRail.position.y + 0.028 * S, 0.018 * S], [natoRail.position.x + 0.034 * S, natoRail.position.y + 0.028 * S, 0.018 * S], 0.011 * S, matMetal, { embed: 0.008 * S, parent: animGroup });
        focusAxle.visible = true;
        const wheelGeo = makeBeveledExtrude(makeCogPoints(22, 0.038 * S, 0.034 * S, 0.52), 0.022 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
        const focusWheel = makeMesh('gimbal_focus_wheel', wheelGeo, matAccent);
        const focusCap = makeMesh('gimbal_focus_cap', makeRoundedBox(0.026 * S, 0.034 * S, 0.034 * S, 0.010 * S, 2, 2.5), matBody);
        focusPivot.add(focusWheel, focusCap);

        // Right (-X) Side Cold-Shoe Fill Light Arm
        const sideMount = makeMesh('gimbal_side_mount_r', makeRoundedBox(0.022 * S, 0.068 * S, 0.032 * S, 0.005 * S, 2, 2.4), matMetal);
        mountOnBounds(sideMount, handleMesh, '-x', 0.008 * S, [0, 0.04 * S, 0], animGroup);
        const fillArm = makeStrutBetween('gimbal_fill_arm', [sideMount.position.x, sideMount.position.y, 0], [sideMount.position.x - 0.068 * S, sideMount.position.y + 0.045 * S, 0.018 * S], 0.010 * S, matBody, { embed: 0.010 * S, parent: animGroup });
        fillArm.visible = true;
        const fillPod = makeMesh('gimbal_fill_light_pod', makeRoundedBox(0.042 * S, 0.072 * S, 0.026 * S, 0.007 * S, 2, 2.5), matBody);
        fillPod.position.set(sideMount.position.x - 0.072 * S, sideMount.position.y + 0.056 * S, 0.020 * S);
        const fillDiffuser = makeMesh('gimbal_fill_light_diffuser', makeRoundedBox(0.032 * S, 0.056 * S, 0.008 * S, 0.003 * S, 2, 2.4), matGlow, false);
        fillDiffuser.position.set(fillPod.position.x, fillPod.position.y, fillPod.position.z + 0.012 * S);
        animGroup.add(fillPod, fillDiffuser);
    }

    // ---- 3. Axis 1: Pan Motor & Swept L-Arm (pan_pivot) ----
    const panPivot = markNamedPart(mountPivotAtLocal('pan_pivot', animGroup, [0, L.panY, 0], {
        role: 'gimbal_pan', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const panMotorGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rMotorPan * 0.92, -0.036 * S], [L.rMotorPan, -0.026 * S],
        [L.rMotorPan, 0.024 * S], [L.rMotorPan * 0.90, 0.036 * S], [0, 0.036 * S]
    ], 24);
    const panMotor = markNamedPart(makeMesh('gimbal_pan_motor', panMotorGeo, matMetal));
    const panRingGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rMotorPan * 1.03, -0.008 * S], [L.rMotorPan * 1.03, 0.008 * S], [0, 0.008 * S]
    ], 24);
    const panRing = makeMesh('gimbal_pan_ring', panRingGeo, matAccent);
    const panLock = makeMesh('gimbal_pan_lock_latch', makeRoundedBox(0.024 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4), matAccent);
    panLock.position.set(L.rMotorPan * 0.94, 0.012 * S, 0.022 * S);

    const panArmPts = [
        [0, 0.008 * S, -0.018 * S],
        [0, 0.032 * S, L.rollRelZ * 0.72],
        [0, L.rollRelY * 0.45, L.rollRelZ * 0.98],
        [0, L.rollRelY, L.rollRelZ]
    ];
    const panArm = markNamedPart(makeMesh('gimbal_pan_arm', makeTaperedTube(panArmPts, [0.024 * S, 0.022 * S, 0.021 * S, 0.022 * S], 18, 12, { profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0], capEnds: true }), matBody));
    panPivot.add(panMotor, panRing, panLock, panArm);

    // ---- 4. Axis 2: Roll Motor & Swept Arm (roll_pivot) ----
    const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', panPivot, [0, L.rollRelY, L.rollRelZ], {
        role: 'gimbal_roll', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));

    const rollMotorGeo = makeLatheProfile([
        [0, -0.038 * S], [L.rMotorRoll * 0.90, -0.038 * S], [L.rMotorRoll, -0.026 * S],
        [L.rMotorRoll, 0.026 * S], [L.rMotorRoll * 0.90, 0.038 * S], [0, 0.038 * S]
    ], 24);
    const rollMotor = markNamedPart(makeMesh('gimbal_roll_motor', rollMotorGeo, matMetal));
    rollMotor.rotation.x = Math.PI * 0.5;
    const rollRing = makeMesh('gimbal_roll_ring', makeLatheProfile([
        [0, -0.008 * S], [L.rMotorRoll * 1.03, -0.008 * S], [L.rMotorRoll * 1.03, 0.008 * S], [0, 0.008 * S]
    ], 24), matAccent);
    rollRing.rotation.x = Math.PI * 0.5;
    const rollLock = makeMesh('gimbal_roll_lock_latch', makeRoundedBox(0.018 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4), matAccent);
    rollLock.position.set(L.rMotorRoll * 0.92, 0.020 * S, -0.010 * S);
    rollPivot.add(rollMotor, rollRing, rollLock);

    mountSurfaceDecal('gimbal_roll_dial_decal', rollMotor, matDial, [L.rMotorRoll * 1.56, L.rMotorRoll * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rollPivot
    });

    const rollArmPts = [
        [0, 0, 0.012 * S],
        [L.pitchRelX * 0.88, 0, 0.018 * S],
        [L.pitchRelX, L.pitchRelY * 0.45, L.pitchRelZ * 0.55],
        [L.pitchRelX, L.pitchRelY, L.pitchRelZ]
    ];
    const rollArm = markNamedPart(makeMesh('gimbal_roll_arm', makeTaperedTube(rollArmPts, [0.022 * S, 0.020 * S, 0.019 * S, 0.020 * S], 18, 12, { profile: 'rect', aspect: 0.76, normalHint: [0, 1, 0], capEnds: true }), matBody));
    const balanceKnob = makeMesh('gimbal_balance_thumbscrew', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 16), matMetal);
    balanceKnob.position.set(L.pitchRelX * 0.52, 0.018 * S, 0.016 * S);
    rollPivot.add(rollArm, balanceKnob);

    // ---- 5. Axis 3: Pitch Motor & Quick-Release Plate (pitch_pivot) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('pitch_pivot', rollPivot, [L.pitchRelX, L.pitchRelY, L.pitchRelZ], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 65] }
    }));

    const pitchMotorGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rMotorPitch * 0.90, -0.034 * S], [L.rMotorPitch, -0.022 * S],
        [L.rMotorPitch, 0.022 * S], [L.rMotorPitch * 0.90, 0.034 * S], [0, 0.034 * S]
    ], 24);
    const pitchMotor = markNamedPart(makeMesh('gimbal_pitch_motor', pitchMotorGeo, matMetal));
    pitchMotor.rotation.z = -Math.PI * 0.5;
    const pitchRing = makeMesh('gimbal_pitch_ring', makeLatheProfile([
        [0, -0.007 * S], [L.rMotorPitch * 1.03, -0.007 * S], [L.rMotorPitch * 1.03, 0.007 * S], [0, 0.007 * S]
    ], 24), matAccent);
    pitchRing.rotation.z = -Math.PI * 0.5;
    pitchPivot.add(pitchMotor, pitchRing);

    mountSurfaceDecal('gimbal_pitch_dial_decal', pitchMotor, matDial, [L.rMotorPitch * 1.54, L.rMotorPitch * 1.54], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pitchPivot
    });

    const centerXInPitch = -L.pitchRelX;
    const pitchDropFlange = makeMesh('gimbal_pitch_drop_flange', makeRoundedBox(0.024 * S, 0.108 * S, 0.044 * S, 0.006 * S, 2, 2.4), matBody);
    pitchDropFlange.position.set(0.026 * S, L.trayY * 0.48, 0);
    const qrSpanX = centerXInPitch + 0.045 * S;
    const qrTray = markNamedPart(makeMesh('gimbal_quick_release_plate', makeRoundedBox(qrSpanX, 0.022 * S, 0.092 * S, 0.006 * S, 2, 2.5), matMetal));
    qrTray.position.set(0.022 * S + qrSpanX * 0.5 - 0.008 * S, L.trayY, 0);
    const qrClamp = makeMesh('gimbal_arca_clamp', makeRoundedBox(0.105 * S, 0.018 * S, 0.084 * S, 0.005 * S, 2, 2.4), matBody);
    qrClamp.position.set(centerXInPitch, L.trayY + 0.016 * S, 0);
    const qrLever = makeMesh('gimbal_qr_lock_lever', makeRoundedBox(0.042 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4), matAccent);
    qrLever.position.set(centerXInPitch + 0.062 * S, L.trayY + 0.014 * S, 0.020 * S);
    pitchPivot.add(pitchDropFlange, qrTray, qrClamp, qrLever);

    // ---- 6. Mounted Optical Payload (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pitchPivot, [centerXInPitch, L.trayY + 0.022 * S, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-15, 15] }
    }));

    if (hasFollowFocus) {
        const camBody = markNamedPart(makeMesh('gimbal_camera_body', makeRoundedBox(L.camW, L.camH, L.camD, 0.018 * S, 3, 2.5), matBody));
        camBody.position.set(0, L.camH * 0.5 - 0.004 * S, 0);
        const camGrip = makeMesh('gimbal_camera_grip', makeRoundedBox(0.046 * S, L.camH * 0.92, L.camD * 1.12, 0.014 * S, 2, 2.5), matGrip);
        camGrip.position.set(-L.camW * 0.42, L.camH * 0.48, 0.012 * S);
        const evfHump = makeMesh('gimbal_camera_evf', makeRoundedBox(0.072 * S, 0.036 * S, 0.078 * S, 0.010 * S, 2, 2.4), matBody);
        evfHump.position.set(0, L.camH + 0.010 * S, -0.008 * S);
        const topDial = makeMesh('gimbal_camera_mode_dial', makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.020 * S, 0.016 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
        ], 16), matMetal);
        topDial.position.set(-0.048 * S, L.camH - 0.006 * S, 0.012 * S);
        const tallyLed = makeMesh('gimbal_camera_tally_led', makeRoundedBox(0.022 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlow, false);
        tallyLed.position.set(0, L.camH + 0.014 * S, 0.030 * S);

        const lensGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.048 * S, 0.020 * S], [0.046 * S, 0.058 * S],
            [0.052 * S, 0.068 * S], [0.052 * S, 0.118 * S], [0.046 * S, 0.124 * S], [0, 0.124 * S]
        ], 26);
        const lensBarrel = markNamedPart(makeMesh('gimbal_cinema_lens', lensGeo, matGrip));
        lensBarrel.rotation.x = Math.PI * 0.5;
        lensBarrel.position.set(0.008 * S, L.camH * 0.48, L.camD * 0.44);

        const lensAccentRing = makeMesh('gimbal_lens_accent_ring', makeLatheProfile([
            [0, 0], [0.0535 * S, 0], [0.0535 * S, 0.011 * S], [0, 0.011 * S]
        ], 26), matAccent);
        lensAccentRing.rotation.x = Math.PI * 0.5;
        lensAccentRing.position.set(0.008 * S, L.camH * 0.48, L.camD * 0.44 + 0.096 * S);

        const lensGlass = makeMesh('gimbal_lens_glass', makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.036 * S, 0.008 * S], [0, 0.012 * S]
        ], 22), matGlass, false);
        lensGlass.rotation.x = Math.PI * 0.5;
        lensGlass.position.set(0.008 * S, L.camH * 0.48, L.camD * 0.44 + 0.120 * S);

        const lensGlowRing = makeMesh('gimbal_lens_status_ring', new THREE.TorusGeometry(0.042 * S, 0.003 * S, 8, 24), matGlow, false);
        lensGlowRing.position.set(0.008 * S, L.camH * 0.48, L.camD * 0.44 + 0.123 * S);

        corePivot.add(camBody, camGrip, evfHump, topDial, tallyLed, lensBarrel, lensAccentRing, lensGlass, lensGlowRing);
        mountSurfaceDecal('gimbal_camera_viewfinder', camBody, matViewfinder, [L.camW * 0.72, L.camH * 0.68], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: corePivot
        });
    } else {
        const clampSpine = makeMesh('gimbal_phone_clamp_spine', makeRoundedBox(0.052 * S, 0.145 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
        clampSpine.position.set(0, 0.068 * S, -0.008 * S);
        const jawBot = makeMesh('gimbal_phone_jaw_bot', makeRoundedBox(0.054 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.4), matGrip);
        jawBot.position.set(0, 0.008 * S, 0.004 * S);
        const jawTop = makeMesh('gimbal_phone_jaw_top', makeRoundedBox(0.054 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.4), matGrip);
        jawTop.position.set(0, 0.132 * S, 0.004 * S);

        const phoneBody = markNamedPart(makeMesh('gimbal_smartphone_body', makeRoundedBox(0.205 * S, 0.104 * S, 0.018 * S, 0.010 * S, 3, 2.6), matBody));
        phoneBody.position.set(0, 0.070 * S, 0.006 * S);
        const camIsland = makeMesh('gimbal_phone_camera_island', makeRoundedBox(0.052 * S, 0.052 * S, 0.010 * S, 0.008 * S, 2, 2.5), matMetal);
        camIsland.position.set(0.064 * S, 0.088 * S, 0.016 * S);

        const phoneLensGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.010 * S, 0.006 * S], [0, 0.006 * S]
        ], 14);
        const lensOffsets = [[-0.012, 0.012], [-0.012, -0.012], [0.012, 0]];
        for (let i = 0; i < lensOffsets.length; i++) {
            const [lx, ly] = lensOffsets[i];
            const pl = makeMesh(`gimbal_phone_lens_${i + 1}`, phoneLensGeo, matGlass, false);
            pl.rotation.x = Math.PI * 0.5;
            pl.position.set(camIsland.position.x + lx * S, camIsland.position.y + ly * S, 0.020 * S);
            corePivot.add(pl);
        }
        phoneLensGeo.dispose();

        const flashDot = makeMesh('gimbal_phone_flash_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
        flashDot.position.set(camIsland.position.x + 0.012 * S, camIsland.position.y + 0.014 * S, 0.022 * S);

        corePivot.add(clampSpine, jawBot, jawTop, phoneBody, camIsland, flashDot);
        mountSurfaceDecal('gimbal_phone_viewfinder', phoneBody, matViewfinder, [0.184 * S, 0.086 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: corePivot
        });
    }

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.topY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('custom_cold_shoe', animGroup, [natoRail.position.x + 0.014 * S, natoRail.position.y, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_payload_mount', pitchPivot, [centerXInPitch, L.trayY + 0.022 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(handleMesh, { name: 'col_gimbal_handle', type: 'capsule', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(panPivot, { name: 'col_gimbal_head', type: 'box', parentNode: panPivot, layer: 'equipment' });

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