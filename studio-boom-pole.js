// Asset: studio_boom_pole | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Telescoping carbon-fiber cinema boom pole on weighted studio stand with articulated shock mount & windscreen.
export const meta = {
    id: 'studio_boom_pole',
    name: 'Studio Boom Pole',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_audio_rig', 'telescoping_boom', 'articulated_mic_mount'],
    sceneTags: ['boom_pole', 'microphone', 'audio', 'creator_studio', 'cinema', 'broadcast', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinema_carbon', options: ['cinema_carbon', 'broadcast_brass', 'studio_arctic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        windscreenStyle: { type: 'select', group: 'structure', default: 'blimp_zeppelin', options: ['blimp_zeppelin', 'foam_shotgun', 'deadcat_furry'] },
        hasRecorderPack: { type: 'boolean', group: 'structure', default: true },
        extendAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cinema Blimp Boom', values: { colorway: 'cinema_carbon', accentColor: '', windscreenStyle: 'blimp_zeppelin', hasRecorderPack: true, extendAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Foam Boom', values: { colorway: 'studio_arctic', accentColor: '', windscreenStyle: 'foam_shotgun', hasRecorderPack: false, extendAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Reach Broadcast', values: { colorway: 'broadcast_brass', accentColor: '', windscreenStyle: 'blimp_zeppelin', hasRecorderPack: true, extendAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Set Recording', values: { colorway: 'cinema_carbon', accentColor: '#00E5FF', windscreenStyle: 'foam_shotgun', hasRecorderPack: true, extendAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Outdoor Deadcat Rig', values: { colorway: 'broadcast_brass', accentColor: '#FF9E2C', windscreenStyle: 'deadcat_furry', hasRecorderPack: false, extendAmount: 0.65, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_softbox_light', 'podcast_condenser_mic', 'cinema_mattebox_camera', 'audio_mixer_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinema_carbon', 'broadcast_brass', 'studio_arctic'], 'cinema_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const windscreenStyle = pick(options.windscreenStyle, ['blimp_zeppelin', 'foam_shotgun', 'deadcat_furry'], 'blimp_zeppelin');
    const hasRecorderPack = options.hasRecorderPack !== undefined ? Boolean(options.hasRecorderPack) : true;
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, windscreenStyle, hasRecorderPack, extendAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cinema_carbon: {
            pole: '#2B303A', hardware: '#B8C4D0', trim: '#D94343',
            rubber: '#1E2228', windscreen: '#4B525E', fur: '#7A808A', glow: '#38E54D'
        },
        broadcast_brass: {
            pole: '#353942', hardware: '#D4A24C', trim: '#2F6FD6',
            rubber: '#23201E', windscreen: '#3C4048', fur: '#A89B8C', glow: '#FF9E2C'
        },
        studio_arctic: {
            pole: '#DCE3EC', hardware: '#4A5464', trim: '#00A8E8',
            rubber: '#2A3038', windscreen: '#5C6573', fur: '#C5CCD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cinema_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standLegSpan: 0.44 * S,
        standHubY: 0.14 * S,
        rStandHub: 0.058 * S,
        riserBotY: 0.12 * S,
        riserMidY: 0.82 * S,
        riserTopY: 1.48 * S,
        rRiserLow: 0.026 * S,
        rRiserHigh: 0.019 * S,
        knuckleY: 1.50 * S,
        knuckleZ: 0.04 * S,
        boomPitchRad: 0.34,
        poleRearLen: 0.56 * S,
        poleMainLen: 0.68 * S,
        poleMidLen: 0.52 * S,
        poleTipLen: 0.36 * S,
        extendStroke: 0.44 * S,
        rPoleBase: 0.025 * S,
        rPoleMid: 0.020 * S,
        rPoleTip: 0.015 * S,
        rCollar: 0.032 * S,
        gripLen: 0.32 * S,
        rGrip: 0.031 * S,
        recW: 0.056 * S,
        recH: 0.125 * S,
        recD: 0.092 * S,
        yokeH: 0.115 * S,
        rBlimp: 0.068 * S,
        blimpLen: 0.38 * S,
        rMic: 0.019 * S,
        micLen: 0.30 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPole = makeMat('mat_boom_pole', 'primary_surface', {
        color: pal.pole, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.45, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_boom_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_boom_dark_metal', 'metal_hardware', {
        color: '#343A44', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_boom_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.72
    });
    const matRubber = makeMat('mat_boom_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matWindscreen = makeMat('mat_boom_windscreen', 'cloth_accent', {
        color: windscreenStyle === 'deadcat_furry' ? pal.fur : pal.windscreen,
        roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_boom_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_boom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const oledMat = makeCanvasDecal('mat_boom_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0B1117';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#243447';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF3B4E';
        ctx.beginPath();
        ctx.arc(46, 46, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8F2FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('REC 48V', 72, 56, w - 92);
        ctx.fillStyle = '#7AA2C7';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CH1 BOOM -12dB', 26, 98, w - 52);
        const barColors = ['#2EE66B', '#2EE66B', '#2EE66B', '#2EE66B', '#2EE66B', '#FFD166', '#FFD166', '#FF4D5A'];
        for (let i = 0; i < 8; i++) {
            const bx = 26 + i * 26;
            ctx.fillStyle = i < 6 ? barColors[i] : '#1F2A36';
            ctx.fillRect(bx, 118, 20, 38);
            ctx.fillStyle = i < 5 ? barColors[i] : '#1F2A36';
            ctx.fillRect(bx, 166, 20, 38);
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('00:14:28:12', 26, 236, w - 52);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinema_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boom_pole) matByName.mat_boom_pole.color.set(p.pole);
        if (matByName.mat_boom_hardware) matByName.mat_boom_hardware.color.set(p.hardware);
        if (matByName.mat_boom_trim) matByName.mat_boom_trim.color.set(p.trim);
        if (matByName.mat_boom_rubber) matByName.mat_boom_rubber.color.set(p.rubber);
        if (matByName.mat_boom_windscreen) {
            matByName.mat_boom_windscreen.color.set(applied.windscreenStyle === 'deadcat_furry' ? p.fur : p.windscreen);
        }
        if (matByName.mat_boom_glow) {
            matByName.mat_boom_glow.color.set(g);
            setDayEmissive(matByName.mat_boom_glow, g, 0.30);
            setNightEmissive(matByName.mat_boom_glow, g, 1.55);
        }
        if (matByName.mat_boom_oled) {
            setDayEmissive(matByName.mat_boom_oled, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_boom_oled, '#FFFFFF', 1.15);
        }
    });

    // 1. Weighted Tripod Stand Base & Vertical Riser Column
    const hubGeo = makeLatheProfile([
        [0, 0], [L.rStandHub * 0.95, 0], [L.rStandHub, 0.028 * S],
        [L.rStandHub * 0.86, 0.085 * S], [L.rRiserLow * 1.35, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const standHub = markNamedPart(makeMesh('stand_center_hub', hubGeo, matDarkMetal));
    standHub.position.set(0, L.standHubY - 0.04 * S, 0);
    animGroup.add(standHub);
    hubGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.016 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const fx = Math.sin(ang) * L.standLegSpan;
        const fz = Math.cos(ang) * L.standLegSpan;
        const hx = Math.sin(ang) * (L.rStandHub * 0.65);
        const hz = Math.cos(ang) * (L.rStandHub * 0.65);
        makeStrutBetween(
            `stand_leg_${i + 1}`,
            [hx, L.standHubY + 0.02 * S, hz],
            [fx, 0.024 * S, fz],
            [0.018 * S, 0.014 * S],
            matPole,
            { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            `stand_brace_${i + 1}`,
            [hx * 0.85, L.standHubY + 0.18 * S, hz * 0.85],
            [fx * 0.56, 0.075 * S, fz * 0.56],
            0.010 * S,
            matHardware,
            { parent: animGroup, embed: 0.012 * S }
        );
        const foot = markNamedPart(makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubber));
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const riserLowGeo = makeLatheProfile([
        [0, 0], [L.rRiserLow, 0], [L.rRiserLow, L.riserMidY - L.riserBotY], [0, L.riserMidY - L.riserBotY]
    ], 14);
    const riserLow = markNamedPart(makeMesh('stand_riser_lower', riserLowGeo, matPole));
    riserLow.position.set(0, L.riserBotY, 0);
    animGroup.add(riserLow);
    riserLowGeo.dispose();

    const riserCollarGeo = makeLatheProfile([
        [0, 0], [L.rRiserLow * 1.48, 0], [L.rRiserLow * 1.56, 0.022 * S],
        [L.rRiserLow * 1.56, 0.072 * S], [L.rRiserLow * 1.32, 0.090 * S], [0, 0.090 * S]
    ], 14);
    const riserCollar = markNamedPart(makeMesh('stand_riser_collar', riserCollarGeo, matDarkMetal));
    riserCollar.position.set(0, L.riserMidY - 0.03 * S, 0);
    animGroup.add(riserCollar);
    riserCollarGeo.dispose();

    const riserRingGeo = makeLatheProfile([
        [0, 0], [L.rRiserLow * 1.62, 0], [L.rRiserLow * 1.62, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const riserRing = makeMesh('stand_riser_trim_ring', riserRingGeo, matTrim);
    riserRing.position.set(0, L.riserMidY + 0.014 * S, 0);
    animGroup.add(riserRing);
    riserRingGeo.dispose();

    const riserKnob = makeMesh('stand_riser_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matHardware);
    riserKnob.position.set(L.rRiserLow * 2.05, L.riserMidY + 0.018 * S, 0);
    animGroup.add(riserKnob);

    const riserHighGeo = makeLatheProfile([
        [0, 0], [L.rRiserHigh, 0], [L.rRiserHigh, L.riserTopY - L.riserMidY + 0.03 * S], [0, L.riserTopY - L.riserMidY + 0.03 * S]
    ], 14);
    const riserHigh = markNamedPart(makeMesh('stand_riser_upper', riserHighGeo, matHardware));
    riserHigh.position.set(0, L.riserMidY, 0);
    animGroup.add(riserHigh);
    riserHighGeo.dispose();

    // Heavy Grip-Head Knuckle at top of stand
    const knuckleBody = markNamedPart(makeMesh('stand_grip_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.096 * S, 0.022 * S, 2, L.smooth)), matDarkMetal));
    knuckleBody.position.set(0, L.knuckleY, L.knuckleZ * 0.5);
    animGroup.add(knuckleBody);

    const tHandleGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.014 * S, 0.085 * S], [0.010 * S, 0.115 * S], [0, 0.115 * S]
    ], 10);
    const tHandle = makeMesh('stand_knuckle_thandle', tHandleGeo, matHardware);
    tHandle.rotation.z = -Math.PI * 0.5;
    tHandle.position.set(0.036 * S, L.knuckleY, L.knuckleZ * 0.5);
    const tCross = makeMesh('stand_knuckle_tbar', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.115 * S, 0.008 * S, 2, L.smooth)), matTrim);
    tCross.position.set(0.142 * S, L.knuckleY, L.knuckleZ * 0.5);
    animGroup.add(tHandle, tCross);
    tHandleGeo.dispose();

    // 2. Articulated Boom Pitch Pivot (Zeroed Rest Pose + Offset Group)
    const boomPitchPivot = markNamedPart(mountPivotAtLocal('boom_pitch_pivot', animGroup, [0, L.knuckleY, L.knuckleZ], {
        role: 'boom_pitch', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const boomPitchOff = makeOffsetGroup(boomPitchPivot, 'boom_pitch_offset', { rot: [-L.boomPitchRad, 0, 0] });

    // Boom Clamp Cradle Sleeve
    const clampSleeve = makeMesh('boom_clamp_sleeve', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.074 * S, 0.135 * S, 0.018 * S, 2, L.smooth)), matHardware);
    clampSleeve.position.set(0, 0, 0);
    boomPitchOff.add(clampSleeve);

    // Stage 1: Main Carbon-Fiber Boom Tube (rear to front collar)
    const totalBaseLen = L.poleRearLen + L.poleMainLen;
    const baseTubeGeo = makeLatheProfile([
        [0, 0], [L.rPoleBase, 0], [L.rPoleBase, totalBaseLen], [0, totalBaseLen]
    ], 16);
    const baseTube = markNamedPart(makeMesh('boom_stage1_tube', baseTubeGeo, matPole));
    baseTube.rotation.x = Math.PI * 0.5;
    baseTube.position.set(0, 0, -L.poleRearLen);
    boomPitchOff.add(baseTube);
    baseTubeGeo.dispose();

    // Ergonomic Rear Foam Operator Grip
    const gripGeo = makeLatheProfile([
        [0, 0], [L.rPoleBase * 1.05, 0], [L.rGrip, 0.018 * S],
        [L.rGrip, L.gripLen - 0.018 * S], [L.rPoleBase * 1.05, L.gripLen], [0, L.gripLen]
    ], 14);
    const rearGrip = markNamedPart(makeMesh('boom_rear_foam_grip', gripGeo, matRubber));
    rearGrip.rotation.x = Math.PI * 0.5;
    rearGrip.position.set(0, 0, -L.poleRearLen + 0.055 * S);
    boomPitchOff.add(rearGrip);
    gripGeo.dispose();

    // Rear Counterweight & Right-Angle XLR Cap
    const tailCapGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.16, 0], [L.rGrip * 1.22, 0.022 * S],
        [L.rGrip * 1.18, 0.068 * S], [L.rPoleBase * 1.08, 0.082 * S], [0, 0.082 * S]
    ], 14);
    const tailCap = markNamedPart(makeMesh('boom_rear_counterweight', tailCapGeo, matHardware));
    tailCap.rotation.x = Math.PI * 0.5;
    tailCap.position.set(0, 0, -L.poleRearLen - 0.032 * S);
    boomPitchOff.add(tailCap);
    tailCapGeo.dispose();

    const xlrPlug = makeMesh('boom_rear_xlr_plug', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.052 * S, 0.036 * S, 0.008 * S, 2, L.smooth)), matDarkMetal);
    xlrPlug.position.set(0, -0.026 * S, -L.poleRearLen - 0.012 * S);
    boomPitchOff.add(xlrPlug);

    // Twist-Lock Collar 1 (Stage 1 -> Stage 2)
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPoleBase * 1.18, 0], [L.rCollar, 0.012 * S],
        [L.rCollar, 0.064 * S], [L.rPoleMid * 1.26, 0.078 * S], [0, 0.078 * S]
    ], 14);
    const collar1 = markNamedPart(makeMesh('boom_twist_collar_1', collarGeo, matDarkMetal));
    collar1.rotation.x = Math.PI * 0.5;
    collar1.position.set(0, 0, L.poleMainLen - 0.035 * S);
    boomPitchOff.add(collar1);

    const trimRingGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.06, 0], [L.rCollar * 1.06, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const trimRing1 = makeMesh('boom_collar_ring_1', trimRingGeo, matTrim);
    trimRing1.rotation.x = Math.PI * 0.5;
    trimRing1.position.set(0, 0, L.poleMainLen - 0.004 * S);
    boomPitchOff.add(trimRing1);

    // Optional Clip-On Wireless Transmitter / Field Recorder Pack + Glowing OLED VU Meter
    if (hasRecorderPack) {
        const recZ = -L.poleRearLen * 0.44;
        const recX = L.rGrip + L.recW * 0.46;
        const recClamp = makeMesh('recorder_mount_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.052 * S, 0.008 * S, 2, L.smooth)), matHardware);
        recClamp.position.set(L.rGrip * 0.85, 0, recZ);
        const recBody = markNamedPart(makeMesh('recorder_pack_body', bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.012 * S, 2, L.smooth)), matDarkMetal));
        recBody.position.set(recX, 0, recZ);
        const recBezel = makeMesh('recorder_oled_bezel', makeRecessedPanel(0.014 * S, L.recH * 0.68, L.recD * 0.80, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' }), matRubber);
        recBezel.position.set(recX + L.recW * 0.5 + 0.002 * S, 0.006 * S, recZ);
        const recLed = makeMesh('recorder_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
        recLed.position.set(recX + L.recW * 0.5 + 0.003 * S, L.recH * 0.38, recZ + L.recD * 0.28);
        const recAntenna = makeMesh('recorder_rf_antenna', makeTaperedTube([[0, 0, 0], [0, 0.07 * S, -0.008 * S], [0, 0.14 * S, -0.018 * S]], [0.006 * S, 0.0045 * S, 0.0035 * S], 8, 8), matRubber);
        recAntenna.position.set(recX, L.recH * 0.48, recZ - L.recD * 0.24);
        boomPitchOff.add(recClamp, recBody, recBezel, recLed, recAntenna);

        mountSurfaceDecal('recorder_oled_screen', recBody, oledMat, [L.recD * 0.70, L.recH * 0.54], {
            face: '+x', surfaceOffset: 0.010 * S, offsetUV: [0, 0.006 * S], parent: boomPitchOff
        });

        // Short XLR jumper cable from rear cap to recorder pack
        const jumperGeo = makeTaperedTube([
            [0, -0.044 * S, -L.poleRearLen - 0.012 * S],
            [0.032 * S, -0.072 * S, -L.poleRearLen + 0.08 * S],
            [recX, -L.recH * 0.52, recZ - 0.01 * S],
            [recX, -L.recH * 0.40, recZ]
        ], 0.0065 * S, 12, 8);
        const jumperMesh = makeMesh('recorder_xlr_jumper', jumperGeo, matRubber);
        boomPitchOff.add(jumperMesh);
    }

    // 3. Prismatic Telescoping Extension Pivot (Stage 2 + Stage 3)
    const extendPivot = markNamedPart(mountPivotAtLocal('boom_extend_pivot', boomPitchOff, [0, 0, L.poleMainLen], {
        role: 'boom_telescope', kind: 'prismatic_slide',
        axes: ['z'], limitsMeters: { z: [0, L.extendStroke] }, defaultOpenRatio: extendAmount
    }));
    const extendOff = makeOffsetGroup(extendPivot, 'boom_extend_offset', { pos: [0, 0, extendAmount * L.extendStroke] });

    // Embedded telescoping sleeve back inside Stage 1 so 100% extension never disconnects
    const stage2StartZ = -L.extendStroke - 0.06 * S;
    const stage2Len = L.poleMidLen - stage2StartZ;
    const stage2Geo = makeLatheProfile([
        [0, 0], [L.rPoleMid, 0], [L.rPoleMid, stage2Len], [0, stage2Len]
    ], 14);
    const stage2Tube = markNamedPart(makeMesh('boom_stage2_tube', stage2Geo, matPole));
    stage2Tube.rotation.x = Math.PI * 0.5;
    stage2Tube.position.set(0, 0, stage2StartZ);
    extendOff.add(stage2Tube);
    stage2Geo.dispose();

    // Twist-Lock Collar 2 (Stage 2 -> Stage 3)
    const collar2 = markNamedPart(makeMesh('boom_twist_collar_2', collarGeo, matDarkMetal));
    collar2.scale.set(0.84, 0.84, 0.84);
    collar2.rotation.x = Math.PI * 0.5;
    collar2.position.set(0, 0, L.poleMidLen - 0.03 * S);
    const trimRing2 = makeMesh('boom_collar_ring_2', trimRingGeo, matTrim);
    trimRing2.scale.set(0.84, 0.84, 0.84);
    trimRing2.rotation.x = Math.PI * 0.5;
    trimRing2.position.set(0, 0, L.poleMidLen - 0.002 * S);
    extendOff.add(collar2, trimRing2);
    collarGeo.dispose();
    trimRingGeo.dispose();

    // Stage 3: Front Carbon Tip Tube
    const stage3Geo = makeLatheProfile([
        [0, 0], [L.rPoleTip, 0], [L.rPoleTip, L.poleTipLen + 0.04 * S], [0, L.poleTipLen + 0.04 * S]
    ], 14);
    const stage3Tube = markNamedPart(makeMesh('boom_stage3_tube', stage3Geo, matPole));
    stage3Tube.rotation.x = Math.PI * 0.5;
    stage3Tube.position.set(0, 0, L.poleMidLen - 0.02 * S);
    extendOff.add(stage3Tube);
    stage3Geo.dispose();

    // Helical Coiled XLR Cable wrapped cleanly along Stage 3 tip
    const coilGeo = wrapRibbonOnSurface(L.rPoleTip + 0.002 * S, 0.04 * S, L.poleTipLen - 0.04 * S, {
        turns: 4.5, samples: 44, thickness: 0.006 * S, width: 0.008 * S, embed: 0.001 * S, profile: 'round'
    });
    const coilMesh = markNamedPart(makeMesh('boom_coiled_xlr_cable', coilGeo, matRubber));
    coilMesh.rotation.x = Math.PI * 0.5;
    coilMesh.position.set(0, 0, L.poleMidLen);
    extendOff.add(coilMesh);

    // Front Threaded Brass Stud + 48V Tally Ring
    const tipZ = L.poleMidLen + L.poleTipLen;
    const tipCapGeo = makeLatheProfile([
        [0, 0], [L.rPoleTip * 1.32, 0], [L.rPoleTip * 1.38, 0.018 * S],
        [L.rPoleTip * 1.15, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const tipCap = markNamedPart(makeMesh('boom_tip_mount_stud', tipCapGeo, matHardware));
    tipCap.rotation.x = Math.PI * 0.5;
    tipCap.position.set(0, 0, tipZ - 0.012 * S);
    const tallyRingGeo = makeLatheProfile([
        [0, 0], [L.rPoleTip * 1.44, 0], [L.rPoleTip * 1.44, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const tallyRing = makeMesh('boom_tally_led_ring', tallyRingGeo, matGlow, false);
    tallyRing.rotation.x = Math.PI * 0.5;
    tallyRing.position.set(0, 0, tipZ + 0.006 * S);
    extendOff.add(tipCap, tallyRing);
    tipCapGeo.dispose();
    tallyRingGeo.dispose();

    // 4. Articulated Mic Shock-Mount Tilt Pivot
    const micTiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', extendOff, [0, 0, tipZ + 0.032 * S], {
        role: 'mic_mount_tilt', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-60, 60] }
    }));
    const micTiltOff = makeOffsetGroup(micTiltPivot, 'mic_tilt_offset', { rot: [L.boomPitchRad * 0.85, 0, 0] });

    // Pistol-Grip Knuckle & Tension Thumbscrew
    const yokeBase = markNamedPart(makeMesh('mic_yoke_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.052 * S, 0.012 * S, 2, L.smooth)), matDarkMetal));
    yokeBase.position.set(0, -0.018 * S, 0.012 * S);
    const thumbScrewGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const thumbScrew = makeMesh('mic_yoke_thumbscrew', thumbScrewGeo, matHardware);
    thumbScrew.rotation.z = -Math.PI * 0.5;
    thumbScrew.position.set(0.018 * S, -0.018 * S, 0.012 * S);
    micTiltOff.add(yokeBase, thumbScrew);
    thumbScrewGeo.dispose();

    // Curved Suspension Cradle Spine & Twin Lyre Shock Hoops
    const micCenterY = -L.yokeH;
    const cradleSpine = makeMesh('mic_shock_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.165 * S, 0.008 * S, 2, L.smooth)), matDarkMetal);
    cradleSpine.position.set(0, micCenterY + 0.072 * S, 0.042 * S);
    makeStrutBetween('mic_yoke_stem', [0, -0.024 * S, 0.014 * S], [0, micCenterY + 0.072 * S, 0.036 * S], 0.013 * S, matHardware, { parent: micTiltOff, embed: 0.012 * S });
    micTiltOff.add(cradleSpine);

    for (const [idx, zOff] of [-0.018 * S, 0.102 * S].entries()) {
        const hoopPts = [];
        for (let k = 0; k <= 12; k++) {
            const a = -Math.PI * 0.72 + (k / 12) * Math.PI * 1.44;
            hoopPts.push([Math.sin(a) * 0.044 * S, micCenterY + Math.cos(a) * 0.044 * S, zOff]);
        }
        const lyreHoop = makeMesh(`mic_lyre_hoop_${idx + 1}`, makeTaperedTube(hoopPts, 0.007 * S, 14, 8), matTrim);
        const lyreBridge = makeMesh(`mic_lyre_mount_${idx + 1}`, makeRoundedBox(0.024 * S, 0.030 * S, 0.022 * S, 0.006 * S, 1, L.smooth), matRubber);
        lyreBridge.position.set(0, micCenterY + 0.056 * S, zOff);
        micTiltOff.add(lyreHoop, lyreBridge);
    }

    // 5. Windscreen / Shotgun Microphone Head (Structure Knob Variations)
    let micTipZ = 0.24 * S;
    if (windscreenStyle === 'blimp_zeppelin') {
        const blimpGeo = makeLatheProfile([
            [0, 0],
            [L.rBlimp * 0.56, 0.018 * S],
            [L.rBlimp * 0.92, 0.058 * S],
            [L.rBlimp, 0.115 * S],
            [L.rBlimp, L.blimpLen - 0.115 * S],
            [L.rBlimp * 0.92, L.blimpLen - 0.058 * S],
            [L.rBlimp * 0.56, L.blimpLen - 0.018 * S],
            [0, L.blimpLen]
        ], 18);
        const blimpShell = markNamedPart(makeMesh('mic_blimp_shell', blimpGeo, matWindscreen));
        blimpShell.rotation.x = Math.PI * 0.5;
        blimpShell.position.set(0, micCenterY, -0.115 * S);
        micTiltOff.add(blimpShell);
        blimpGeo.dispose();

        // Structural Acoustic Cage Rings & Longitudinal Ribs
        const ringGeo = makeLatheProfile([
            [0, 0], [L.rBlimp * 1.05, 0], [L.rBlimp * 1.05, 0.016 * S], [0, 0.016 * S]
        ], 16);
        for (const [idx, rz] of [-0.035 * S, 0.055 * S, 0.145 * S].entries()) {
            const cRing = makeMesh(`mic_blimp_ring_${idx + 1}`, ringGeo, idx === 1 ? matTrim : matDarkMetal);
            cRing.rotation.x = Math.PI * 0.5;
            cRing.position.set(0, micCenterY, rz);
            micTiltOff.add(cRing);
        }
        ringGeo.dispose();

        for (let r = 0; r < 4; r++) {
            const a = (r * Math.PI) / 2 + Math.PI / 4;
            const ribPts = [
                [Math.cos(a) * L.rBlimp * 0.84, micCenterY + Math.sin(a) * L.rBlimp * 0.84, -0.068 * S],
                [Math.cos(a) * L.rBlimp * 1.03, micCenterY + Math.sin(a) * L.rBlimp * 1.03, 0.055 * S],
                [Math.cos(a) * L.rBlimp * 0.84, micCenterY + Math.sin(a) * L.rBlimp * 0.84, 0.188 * S]
            ];
            const rib = makeMesh(`mic_blimp_rib_${r + 1}`, makeTaperedTube(ribPts, 0.0055 * S, 10, 6), matHardware);
            micTiltOff.add(rib);
        }

        // Front acoustic glass/mesh badge & rear XLR tail
        const noseCap = makeMesh('mic_blimp_nose_cap', new THREE.SphereGeometry(L.rBlimp * 0.46, 12, 8), matDarkMetal);
        noseCap.scale.set(1, 1, 0.45);
        noseCap.position.set(0, micCenterY, L.blimpLen - 0.118 * S);
        micTiltOff.add(noseCap);
        micTipZ = L.blimpLen - 0.10 * S;
    } else if (windscreenStyle === 'foam_shotgun') {
        const bodyGeo = makeLatheProfile([
            [0, 0], [L.rMic * 1.08, 0], [L.rMic * 1.08, 0.095 * S],
            [L.rMic * 0.94, 0.108 * S], [L.rMic * 0.94, L.micLen], [0, L.micLen]
        ], 14);
        const micBody = markNamedPart(makeMesh('mic_shotgun_barrel', bodyGeo, matDarkMetal));
        micBody.rotation.x = Math.PI * 0.5;
        micBody.position.set(0, micCenterY, -0.075 * S);
        micTiltOff.add(micBody);
        bodyGeo.dispose();

        const foamGeo = makeLatheProfile([
            [0, 0], [L.rMic * 1.48, 0], [L.rMic * 1.54, 0.025 * S],
            [L.rMic * 1.54, 0.145 * S], [L.rMic * 1.25, 0.175 * S], [0, 0.185 * S]
        ], 14);
        const foamCover = markNamedPart(makeMesh('mic_foam_windscreen', foamGeo, matWindscreen));
        foamCover.rotation.x = Math.PI * 0.5;
        foamCover.position.set(0, micCenterY, 0.055 * S);
        micTiltOff.add(foamCover);
        foamGeo.dispose();

        const preampRing = makeMesh('mic_preamp_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.rMic * 2.35, L.rMic * 2.35, 0.022 * S, 0.008 * S, 2, L.smooth)), matHardware);
        preampRing.position.set(0, micCenterY, -0.032 * S);
        const statusDot = makeMesh('mic_phantom_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matGlow, false);
        statusDot.position.set(L.rMic * 1.12, micCenterY + 0.006 * S, -0.032 * S);
        micTiltOff.add(preampRing, statusDot);
        micTipZ = 0.245 * S;
    } else {
        // deadcat_furry: Sculpted plush windjammer + layered fur puffs + rear drawcord cuff
        const coreFur = markNamedPart(makeMesh('mic_deadcat_body', makeSmoothBlob(L.rBlimp * 1.08, {
            wSeg: 14, hSeg: 10, amp: 0.16, freq: 3.4, scaleX: 1.05, scaleY: 1.02, scaleZ: 2.55, seed: 42
        }), matWindscreen));
        coreFur.position.set(0, micCenterY, 0.055 * S);
        micTiltOff.add(coreFur);

        const tuftSpecs = [
            [0.032, 0.034, -0.03, 0.044],
            [-0.034, 0.026, 0.02, 0.046],
            [0.028, -0.028, 0.09, 0.045],
            [-0.026, -0.024, 0.14, 0.042],
            [0.0, 0.036, 0.13, 0.044]
        ];
        for (const [idx, [tx, ty, tz, tr]] of tuftSpecs.entries()) {
            const tuft = makeMesh(`mic_deadcat_tuft_${idx + 1}`, makeSmoothBlob(tr * S, {
                wSeg: 10, hSeg: 8, amp: 0.20, freq: 3.8, scaleX: 1.1, scaleY: 0.95, scaleZ: 1.35, seed: 100 + idx * 17
            }), matWindscreen);
            tuft.position.set(tx * S, micCenterY + ty * S, tz * S);
            micTiltOff.add(tuft);
        }

        const cuffGeo = makeLatheProfile([
            [0, 0], [L.rBlimp * 0.72, 0], [L.rBlimp * 0.76, 0.028 * S], [L.rBlimp * 0.52, 0.044 * S], [0, 0.044 * S]
        ], 12);
        const drawCuff = makeMesh('mic_deadcat_cuff', cuffGeo, matRubber);
        drawCuff.rotation.x = Math.PI * 0.5;
        drawCuff.position.set(0, micCenterY, -0.118 * S);
        micTiltOff.add(drawCuff);
        cuffGeo.dispose();
        micTipZ = 0.235 * S;
    }

    // Small acoustic glass lens badge on the yoke knuckle for glossy roughness contrast
    const badgeLens = makeMesh('mic_yoke_lens', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlass, false);
    badgeLens.scale.set(0.4, 1, 1);
    badgeLens.position.set(-0.021 * S, -0.018 * S, 0.012 * S);
    micTiltOff.add(badgeLens);

    // Flexible Mic Jumper Cable from Tip Stud to Rear of Mic
    const micLeadGeo = makeTaperedTube([
        [0, -0.012 * S, -0.012 * S],
        [-0.026 * S, micCenterY * 0.55, -0.072 * S],
        [-0.014 * S, micCenterY - 0.012 * S, -0.112 * S],
        [0, micCenterY, -0.088 * S]
    ], 0.0055 * S, 12, 8);
    const micLead = makeMesh('mic_xlr_pigtail', micLeadGeo, matRubber);
    micTiltOff.add(micLead);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('top_stack', standHub, [0, 0.115 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('mic_tip', micTiltOff, [0, micCenterY, micTipZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('accessory_shoe', boomPitchOff, [0, L.rPoleBase + 0.012 * S, -L.poleRearLen * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([standHub, riserLow, riserHigh], { name: 'col_boom_stand', type: 'cylinder' === 'box' ? 'box' : 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([baseTube, rearGrip, tailCap], { name: 'col_boom_pole', type: 'box', parentNode: boomPitchOff, layer: 'prop' });
    addAutoCollider([yokeBase, cradleSpine], { name: 'col_mic_mount', type: 'box', parentNode: micTiltOff, layer: 'prop' });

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