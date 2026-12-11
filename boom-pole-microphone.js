// Asset: boom_pole_microphone | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Articulated studio boom pole microphone on folding tripod stand with mast OLED preamp,
// telescoping carbon-fiber boom arm, elastic lyre shock mount, and toggleable zeppelin windscreen.

export const meta = {
    id: 'boom_pole_microphone',
    name: 'Boom Pole Microphone',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_audio_rig', 'telescoping_boom', 'articulated_mic_mount', 'live_tally_light'],
    sceneTags: ['microphone', 'boom_pole', 'creator_studio', 'film_set', 'broadcast', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinema_carbon', options: ['cinema_carbon', 'broadcast_silver', 'studio_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.85, step: 0.15 },
        hasWindscreen: { type: 'boolean', group: 'structure', default: true },
        extendAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cinema Boom Rig', values: { colorway: 'cinema_carbon', accentColor: '', standHeight: 1.55, hasWindscreen: true, extendAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Mic', values: { colorway: 'broadcast_silver', accentColor: '', standHeight: 1.20, hasWindscreen: false, extendAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Reach Boom', values: { colorway: 'studio_brass', accentColor: '', standHeight: 1.85, hasWindscreen: true, extendAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'On-Air Night Shoot', values: { colorway: 'cinema_carbon', accentColor: '#FF3B6B', standHeight: 1.55, hasWindscreen: true, extendAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Shotgun Capsule', values: { colorway: 'broadcast_silver', accentColor: '#00E5FF', standHeight: 1.70, hasWindscreen: false, extendAmount: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_ring_light_stand', 'cinema_camera_tripod', 'podcast_mixer_desk', 'acoustic_panel_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinema_carbon', 'broadcast_silver', 'studio_brass'], 'cinema_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 1.20, 1.85, 1.55);
    const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasWindscreen, extendAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cinema_carbon: { carbon: '#2B303A', metal: '#A8B5C4', brass: '#D4A24C', rubber: '#22262E', fleece: '#6E747E', accent: '#E0434B', glow: '#FF3B6B' },
        broadcast_silver: { carbon: '#424A58', metal: '#C6D2DE', brass: '#7E8C9C', rubber: '#282D36', fleece: '#8B929E', accent: '#2F6FD6', glow: '#00E5FF' },
        studio_brass: { carbon: '#332F2D', metal: '#B8B0A4', brass: '#DDA84F', rubber: '#252220', fleece: '#7C7268', accent: '#D97B29', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cinema_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        standH: standHeight * S,
        hubY: 0.36 * S,
        spreaderY: 0.14 * S,
        footSpread: 0.42 * S,
        footH: 0.036 * S,
        rFoot: 0.032 * S,
        rHub: 0.044 * S,
        rMastLow: 0.022 * S,
        rMastUp: 0.015 * S,
        mastSplitY: Math.min(standHeight * 0.56, 0.92) * S,
        clutchY: standHeight * S,
        preampY: Math.min(standHeight * 0.48, 0.78) * S,
        preampW: 0.135 * S,
        preampH: 0.175 * S,
        preampD: 0.068 * S,
        preampZ: 0.056 * S,
        boomRearLen: 0.42 * S,
        boomFrontBaseLen: 0.56 * S,
        innerBoomLen: 0.44 * S,
        boomStroke: 0.34 * S,
        boomExtendBaseZ: 0.32 * S,
        rBoom: 0.018 * S,
        rInner: 0.013 * S,
        rGrip: 0.025 * S,
        rWeight: 0.038 * S,
        cradleDrop: 0.085 * S,
        micLen: 0.30 * S,
        rMic: 0.016 * S,
        rBlimp: 0.056 * S,
        blimpLen: 0.38 * S,
        boomTiltRad: -0.26,
        micTiltRad: 0.34
    });

    const matCarbon = makeMat('mat_boom_carbon', 'primary_surface', {
        color: pal.carbon, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_boom_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_boom_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_boom_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matFleece = makeMat('mat_boom_fleece', 'cloth_accent', {
        color: pal.fleece, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_boom_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.48, metalness: 0.06
    });
    const matGlass = makeMat('mat_boom_glass', 'glass_clear', {
        color: '#9ED8F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_boom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_preamp_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0B1218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3342';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8F4FA';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CH1 BOOM  48V', 22, 46, w - 44);
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(w - 42, 36, 10, 0, Math.PI * 2);
        ctx.fill();
        const segs = 16;
        const barW = (w - 60) / segs;
        for (let i = 0; i < segs; i++) {
            const active = i < 12;
            ctx.fillStyle = !active ? '#1B2834' : (i > 10 ? '#FF3B6B' : (i > 7 ? '#FF9E2C' : '#35E08B'));
            ctx.fillRect(24 + i * barW, 74, barW - 5, 34);
            ctx.fillRect(24 + i * barW, 118, barW - 5, 22);
        }
        ctx.fillStyle = '#7CE0FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('GAIN +24dB  HPF 80Hz', 22, 186, w - 44);
        ctx.fillStyle = '#9FB4C4';
        ctx.font = '20px monospace';
        ctx.fillText('48kHz / 24-BIT  REC 01:14', 22, 226, w - 44);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        emissive: '#35A8C8', emissiveIntensity: nightMode ? 1.10 : 0.18,
        dayEmissive: '#35A8C8', dayEmissiveIntensity: 0.18,
        nightEmissive: '#58D6F5', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinema_carbon;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_boom_carbon) matByName.mat_boom_carbon.color.set(p.carbon);
        if (matByName.mat_boom_metal) matByName.mat_boom_metal.color.set(p.metal);
        if (matByName.mat_boom_brass) matByName.mat_boom_brass.color.set(p.brass);
        if (matByName.mat_boom_rubber) matByName.mat_boom_rubber.color.set(p.rubber);
        if (matByName.mat_boom_fleece) matByName.mat_boom_fleece.color.set(p.fleece);
        if (matByName.mat_boom_accent) matByName.mat_boom_accent.color.set(a);
        if (matByName.mat_boom_glow) {
            matByName.mat_boom_glow.color.set(g);
            setDayEmissive(matByName.mat_boom_glow, g, 0.22);
            setNightEmissive(matByName.mat_boom_glow, g, 1.55);
        }
        if (matByName.mat_preamp_oled) {
            setDayEmissive(matByName.mat_preamp_oled, '#35A8C8', 0.18);
            setNightEmissive(matByName.mat_preamp_oled, '#58D6F5', 1.10);
        }
    });

    const standGroup = makeGroup('tripod_stand_group');
    animGroup.add(standGroup);

    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rHub * 0.85, -0.045 * S], [L.rHub, -0.025 * S],
        [L.rHub, 0.025 * S], [L.rHub * 0.80, 0.048 * S], [0, 0.048 * S]
    ], 14);
    const tripodHub = markNamedPart(makeMesh('tripod_upper_hub', hubGeo, matCarbon));
    tripodHub.position.set(0, L.hubY, 0);
    standGroup.add(tripodHub);

    const spreaderGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rHub * 0.78, -0.024 * S], [L.rHub * 0.86, 0],
        [L.rHub * 0.78, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const spreaderHub = makeMesh('tripod_spreader_collar', spreaderGeo, matBrass);
    spreaderHub.position.set(0, L.spreaderY, 0);
    standGroup.add(spreaderHub);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
        [L.rFoot * 0.62, L.footH], [0, L.footH]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const fx = Math.cos(ang) * L.footSpread;
        const fz = Math.sin(ang) * L.footSpread;
        const foot = markNamedPart(makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber));
        foot.position.set(fx, 0, fz);
        standGroup.add(foot);
        makeStrutBetween(`tripod_leg_${i + 1}`, [0, L.hubY, 0], [fx, L.footH * 0.65, fz], 0.015 * S, matCarbon, { parent: standGroup, embed: 0.016 * S, radialSeg: 10 });
        makeStrutBetween(`tripod_spreader_${i + 1}`, [0, L.spreaderY, 0], [fx * 0.56, L.hubY * 0.46 + L.footH * 0.35, fz * 0.56], 0.010 * S, matMetal, { parent: standGroup, embed: 0.014 * S, radialSeg: 8 });
    }
    hubGeo.dispose(); spreaderGeo.dispose(); footGeo.dispose();

    const mastLowGeo = makeLatheProfile([
        [0, L.spreaderY - 0.02 * S], [L.rMastLow, L.spreaderY - 0.02 * S],
        [L.rMastLow, L.mastSplitY], [0, L.mastSplitY]
    ], 14);
    const mastLow = markNamedPart(makeMesh('stand_mast_lower', mastLowGeo, matCarbon));
    standGroup.add(mastLow);
    mastLowGeo.dispose();

    const lockCollarGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rMastLow * 1.38, -0.034 * S], [L.rMastLow * 1.48, -0.012 * S],
        [L.rMastLow * 1.48, 0.018 * S], [L.rMastLow * 1.25, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const mastLock = markNamedPart(makeMesh('stand_mast_lock_collar', lockCollarGeo, matBrass));
    mastLock.position.set(0, L.mastSplitY, 0);
    standGroup.add(mastLock);

    const mastLockKnob = makeMesh('stand_mast_lock_knob', makeRoundedBox(0.052 * S, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.4), matAccent);
    mastLockKnob.position.set(L.rMastLow * 1.75, L.mastSplitY, 0);
    standGroup.add(mastLockKnob);

    const mastUpGeo = makeLatheProfile([
        [0, L.mastSplitY - 0.02 * S], [L.rMastUp, L.mastSplitY - 0.02 * S],
        [L.rMastUp, L.clutchY], [0, L.clutchY]
    ], 12);
    const mastUp = markNamedPart(makeMesh('stand_mast_upper', mastUpGeo, matMetal));
    standGroup.add(mastUp);
    mastUpGeo.dispose();

    const preampClamp = makeMesh('preamp_mast_clamp', makeRoundedBox(0.064 * S, 0.054 * S, 0.068 * S, 0.010 * S, 2, 2.4), matRubber);
    preampClamp.position.set(0, L.preampY, L.preampZ * 0.35);
    standGroup.add(preampClamp);

    const preampBody = markNamedPart(makeMesh('preamp_housing', bakeConvexEdgeHighlight(makeRecessedPanel(L.preampW, L.preampH, L.preampD, 0.016 * S, 0.012 * S, 0.007 * S, { upAxis: '+z' })), matCarbon));
    preampBody.position.set(0, L.preampY, L.preampZ);
    standGroup.add(preampBody);

    mountSurfaceDecal('preamp_oled_display', preampBody, matScreenDecal, [L.preampW * 0.72, L.preampH * 0.38], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.002 * S, offsetUV: [0, 0.024 * S], parent: standGroup
    });

    const preampGlass = makeMesh('preamp_oled_glass', makeRoundedBox(L.preampW * 0.74, L.preampH * 0.40, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
    preampGlass.position.set(0, L.preampY + 0.024 * S, L.preampZ + L.preampD * 0.5 - 0.005 * S);
    standGroup.add(preampGlass);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const gainKnob = makeMesh(`preamp_gain_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        gainKnob.rotation.x = Math.PI * 0.5;
        gainKnob.position.set(sx * 0.032 * S, L.preampY - 0.044 * S, L.preampZ + L.preampD * 0.5 - 0.004 * S);
        standGroup.add(gainKnob);
    }
    knobGeo.dispose();

    const preampLed = makeMesh('preamp_status_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
    preampLed.position.set(0, L.preampY - 0.044 * S, L.preampZ + L.preampD * 0.5 - 0.002 * S);
    standGroup.add(preampLed);

    const preampBackPlate = makeMesh('preamp_rear_heat_plate', makeRecessedPanel(L.preampW * 0.76, L.preampH * 0.68, 0.012 * S, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }), matMetal);
    preampBackPlate.position.set(0, L.preampY, L.preampZ - L.preampD * 0.5 - 0.002 * S);
    standGroup.add(preampBackPlate);

    const clutchYoke = markNamedPart(makeMesh('boom_clutch_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.062 * S, 0.014 * S, 2, 2.4)), matMetal));
    clutchYoke.position.set(0, L.clutchY, 0);
    standGroup.add(clutchYoke);

    const clutchLever = makeMesh('boom_clutch_t_handle', makeRoundedBox(0.095 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.4), matAccent);
    clutchLever.position.set(-0.056 * S, L.clutchY, 0);
    standGroup.add(clutchLever);

    const boomArmPivot = markNamedPart(mountPivotAtLocal('boom_arm_pivot', animGroup, [0, L.clutchY, 0], {
        role: 'boom_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 35] }
    }));
    const boomArmOffset = makeOffsetGroup(boomArmPivot, 'boom_arm_offset', { rot: [L.boomTiltRad, 0, 0] });

    const clutchBarrel = makeMesh('boom_clutch_barrel', makeRoundedBox(0.054 * S, 0.052 * S, 0.11 * S, 0.012 * S, 2, 2.4), matCarbon);
    clutchBarrel.position.set(0, 0, 0);
    boomArmOffset.add(clutchBarrel);

    const mainTubeGeo = makeLatheProfile([
        [0, -L.boomRearLen], [L.rBoom, -L.boomRearLen],
        [L.rBoom, L.boomFrontBaseLen], [0, L.boomFrontBaseLen]
    ], 14);
    const mainBoomTube = markNamedPart(makeMesh('boom_pole_main_tube', mainTubeGeo, matCarbon));
    mainBoomTube.rotation.x = Math.PI * 0.5;
    boomArmOffset.add(mainBoomTube);
    mainTubeGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rGrip * 0.92, -0.24 * S], [L.rGrip, -0.21 * S],
        [L.rGrip, -0.07 * S], [L.rGrip * 0.92, -0.05 * S], [0, -0.05 * S]
    ], 14);
    const foamGrip = markNamedPart(makeMesh('boom_foam_handgrip', gripGeo, matRubber));
    foamGrip.rotation.x = Math.PI * 0.5;
    boomArmOffset.add(foamGrip);
    gripGeo.dispose();

    const weightGeo = makeLatheProfile([
        [0, -L.boomRearLen - 0.08 * S], [L.rWeight * 0.72, -L.boomRearLen - 0.08 * S],
        [L.rWeight, -L.boomRearLen - 0.06 * S], [L.rWeight, -L.boomRearLen + 0.02 * S],
        [L.rWeight * 0.76, -L.boomRearLen + 0.04 * S], [0, -L.boomRearLen + 0.04 * S]
    ], 14);
    const counterweight = markNamedPart(makeMesh('boom_rear_counterweight', weightGeo, matBrass));
    counterweight.rotation.x = Math.PI * 0.5;
    boomArmOffset.add(counterweight);
    weightGeo.dispose();

    const rearXlrCap = makeMesh('boom_rear_xlr_boot', makeRoundedBox(0.026 * S, 0.026 * S, 0.044 * S, 0.008 * S, 2, 2.4), matRubber);
    rearXlrCap.position.set(0, 0, -L.boomRearLen - 0.092 * S);
    boomArmOffset.add(rearXlrCap);

    const stageCollar = makeMesh('boom_stage1_lock_collar', lockCollarGeo, matBrass);
    stageCollar.rotation.x = Math.PI * 0.5;
    stageCollar.scale.set(0.84, 0.92, 0.84);
    stageCollar.position.set(0, 0, L.boomFrontBaseLen - 0.015 * S);
    boomArmOffset.add(stageCollar);
    lockCollarGeo.dispose();

    const coilPts = [];
    const coilTurns = 5.5;
    const coilSteps = 44;
    for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const ang = t * Math.PI * 2 * coilTurns;
        const cz = -0.30 * S + t * 0.62 * S;
        const rCoil = L.rBoom + 0.012 * S;
        coilPts.push([Math.cos(ang) * rCoil, Math.sin(ang) * rCoil, cz]);
    }
    const coiledCable = markNamedPart(makeMesh('boom_coiled_xlr_cable', makeTaperedTube(coilPts, 0.0045 * S, 44, 6), matRubber));
    boomArmOffset.add(coiledCable);

    const dropCablePts = [
        [0, 0, -L.boomRearLen - 0.09 * S],
        [0.06 * S, -0.14 * S, -L.boomRearLen * 0.65],
        [0.07 * S, -(L.clutchY - L.preampY) * 0.65, -0.06 * S],
        [0.03 * S, -(L.clutchY - L.preampY) * 0.98, L.preampZ]
    ];
    const dropCable = makeMesh('stand_xlr_drop_cable', makeTaperedTube(dropCablePts, 0.005 * S, 20, 6), matRubber);
    boomArmOffset.add(dropCable);

    const boomExtendPivot = markNamedPart(mountPivotAtLocal('boom_extend_pivot', boomArmOffset, [0, 0, L.boomExtendBaseZ], {
        role: 'boom_extension', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.boomStroke] }, defaultOpenRatio: extendAmount
    }));
    const boomExtendOffset = makeOffsetGroup(boomExtendPivot, 'boom_extend_offset', { pos: [0, 0, extendAmount * L.boomStroke] });

    const innerTubeGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rInner, -0.10 * S],
        [L.rInner, L.innerBoomLen], [0, L.innerBoomLen]
    ], 12);
    const innerBoomTube = markNamedPart(makeMesh('boom_pole_inner_tube', innerTubeGeo, matCarbon));
    innerBoomTube.rotation.x = Math.PI * 0.5;
    boomExtendOffset.add(innerBoomTube);
    innerTubeGeo.dispose();

    const tipCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rInner * 1.42, -0.022 * S], [L.rInner * 1.48, 0.008 * S],
        [L.rInner * 1.15, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const tipCollar = makeMesh('boom_tip_adapter_collar', tipCollarGeo, matBrass);
    tipCollar.rotation.x = Math.PI * 0.5;
    tipCollar.position.set(0, 0, L.innerBoomLen - 0.012 * S);
    boomExtendOffset.add(tipCollar);
    tipCollarGeo.dispose();

    const micTiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', boomExtendOffset, [0, -0.016 * S, L.innerBoomLen + 0.012 * S], {
        role: 'mic_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 65] }
    }));
    const micTiltOffset = makeOffsetGroup(micTiltPivot, 'mic_tilt_offset', { rot: [L.micTiltRad, 0, 0] });

    const knuckle = makeMesh('shock_mount_knuckle', makeRoundedBox(0.034 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.4), matMetal);
    knuckle.position.set(0, -0.016 * S, 0);
    const thumbWheel = makeMesh('shock_mount_thumb_wheel', makeRoundedBox(0.056 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4), matAccent);
    thumbWheel.position.set(0.026 * S, -0.016 * S, 0);
    const mountStem = makeMesh('shock_mount_stem', makeRoundedBox(0.022 * S, 0.042 * S, 0.026 * S, 0.006 * S, 1, 2.4), matCarbon);
    mountStem.position.set(0, -0.046 * S, 0);
    const railBar = makeMesh('shock_mount_rail', makeRoundedBox(0.024 * S, 0.016 * S, 0.145 * S, 0.005 * S, 2, 2.4), matCarbon);
    railBar.position.set(0, -0.058 * S, 0.01 * S);
    micTiltOffset.add(knuckle, thumbWheel, mountStem, railBar);

    const lyrePts = [
        [-0.038 * S, 0.026 * S], [-0.044 * S, -0.018 * S], [-0.026 * S, -0.042 * S],
        [0.026 * S, -0.042 * S], [0.044 * S, -0.018 * S], [0.038 * S, 0.026 * S],
        [0.028 * S, 0.026 * S], [0.032 * S, -0.014 * S], [0.018 * S, -0.030 * S],
        [-0.018 * S, -0.030 * S], [-0.032 * S, -0.014 * S], [-0.028 * S, 0.026 * S]
    ];
    const lyreGeo = makeBeveledExtrude(lyrePts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    for (const [idx, lz] of [-0.045 * S, 0.065 * S].entries()) {
        const lyre = markNamedPart(makeMesh(`shock_mount_lyre_${idx + 1}`, lyreGeo, matRubber));
        lyre.position.set(0, -L.cradleDrop + 0.012 * S, lz);
        micTiltOffset.add(lyre);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shock_band_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * 0.036 * S, -L.cradleDrop + 0.022 * S, lz], [sx * L.rMic * 0.85, -L.cradleDrop, lz], 0.0036 * S, matAccent, { parent: micTiltOffset, embed: 0.004 * S, radialSeg: 6 });
        }
    }
    lyreGeo.dispose();

    const micBarrelGeo = makeLatheProfile([
        [0, -L.micLen * 0.44], [L.rMic * 0.88, -L.micLen * 0.44], [L.rMic, -L.micLen * 0.36],
        [L.rMic, L.micLen * 0.46], [L.rMic * 0.84, L.micLen * 0.54], [0, L.micLen * 0.56]
    ], 16);
    const micBarrel = markNamedPart(makeMesh('shotgun_mic_barrel', micBarrelGeo, matCarbon));
    micBarrel.rotation.x = Math.PI * 0.5;
    micBarrel.position.set(0, -L.cradleDrop, 0.018 * S);
    micTiltOffset.add(micBarrel);
    micBarrelGeo.dispose();

    const xlrCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rMic * 1.12, -0.022 * S], [L.rMic * 1.12, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const micXlrCollar = makeMesh('shotgun_mic_xlr_collar', xlrCollarGeo, matBrass);
    micXlrCollar.rotation.x = Math.PI * 0.5;
    micXlrCollar.position.set(0, -L.cradleDrop, -L.micLen * 0.36 + 0.018 * S);
    micTiltOffset.add(micXlrCollar);
    xlrCollarGeo.dispose();

    const tallyGeo = makeLatheProfile([
        [0, -0.007 * S], [L.rMic * 1.16, -0.007 * S], [L.rMic * 1.16, 0.007 * S], [0, 0.007 * S]
    ], 14);
    const tallyRing = markNamedPart(makeMesh('shotgun_mic_tally_ring', tallyGeo, matGlow, false));
    tallyRing.rotation.x = Math.PI * 0.5;
    tallyRing.position.set(0, -L.cradleDrop, -L.micLen * 0.24 + 0.018 * S);
    micTiltOffset.add(tallyRing);
    tallyGeo.dispose();

    for (const sx of [-1, 1]) {
        const slotStrip = makeMesh(`shotgun_mic_grille_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.006 * S, 0.010 * S, L.micLen * 0.48, 0.002 * S, 1, 2.4), matMetal);
        slotStrip.position.set(sx * (L.rMic - 0.001 * S), -L.cradleDrop, 0.068 * S);
        micTiltOffset.add(slotStrip);
    }

    const micCap = makeMesh('shotgun_mic_front_cap', makeRoundedBox(L.rMic * 1.55, L.rMic * 1.55, 0.026 * S, 0.007 * S, 2, 2.2), matMetal);
    micCap.position.set(0, -L.cradleDrop, L.micLen * 0.52 + 0.014 * S);
    micTiltOffset.add(micCap);

    if (hasWindscreen) {
        const blimpProfile = [
            [0, -L.blimpLen * 0.50], [L.rBlimp * 0.48, -L.blimpLen * 0.46],
            [L.rBlimp * 0.88, -L.blimpLen * 0.34], [L.rBlimp, -L.blimpLen * 0.16],
            [L.rBlimp * 1.03, 0], [L.rBlimp, L.blimpLen * 0.18],
            [L.rBlimp * 0.86, L.blimpLen * 0.36], [L.rBlimp * 0.46, L.blimpLen * 0.47],
            [0, L.blimpLen * 0.50]
        ];
        const blimpGeo = makeLatheProfile(blimpProfile, 18);
        const deadcatShell = markNamedPart(makeMesh('windscreen_deadcat_blimp', blimpGeo, matFleece));
        deadcatShell.rotation.x = Math.PI * 0.5;
        deadcatShell.position.set(0, -L.cradleDrop, 0.022 * S);
        micTiltOffset.add(deadcatShell);
        blimpGeo.dispose();

        const capRingGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rBlimp * 0.68, -0.016 * S], [L.rBlimp * 0.74, 0],
            [L.rBlimp * 0.64, 0.016 * S], [0, 0.016 * S]
        ], 14);
        for (const [idx, cz] of [-L.blimpLen * 0.37, L.blimpLen * 0.37].entries()) {
            const blimpRing = makeMesh(`windscreen_end_ring_${idx + 1}`, capRingGeo, matCarbon);
            blimpRing.rotation.x = Math.PI * 0.5;
            blimpRing.position.set(0, -L.cradleDrop, 0.022 * S + cz);
            micTiltOffset.add(blimpRing);
        }
        capRingGeo.dispose();

        const blimpSpine = makeMesh('windscreen_top_rib', makeRoundedBox(0.014 * S, 0.016 * S, L.blimpLen * 0.56, 0.005 * S, 2, 2.4), matBrass);
        blimpSpine.position.set(0, -L.cradleDrop + L.rBlimp * 0.96, 0.022 * S);
        micTiltOffset.add(blimpSpine);

        const blimpTally = makeMesh('windscreen_front_tally_badge', makeRoundedBox(0.022 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false);
        blimpTally.position.set(0, -L.cradleDrop + L.rBlimp * 0.92, 0.022 * S + L.blimpLen * 0.32);
        micTiltOffset.add(blimpTally);
    }

    addSocket('tabletop_center', animGroup, [0, L.preampY + L.preampH * 0.5, L.preampZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', boomArmOffset, [0, 0.036 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mic_capsule_tip', micTiltOffset, [0, -L.cradleDrop, (hasWindscreen ? L.blimpLen * 0.52 : L.micLen * 0.56) + 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(standGroup, { name: 'col_tripod_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boomArmOffset, { name: 'col_boom_pole', type: 'box', parentNode: boomArmOffset, layer: 'mechanism' });
    addAutoCollider(micTiltOffset, { name: 'col_mic_head', type: 'box', parentNode: micTiltOffset, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}