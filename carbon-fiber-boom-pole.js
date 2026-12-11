// Asset: carbon_fiber_boom_pole | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Telescoping 4-stage woven carbon fiber boom pole on a weighted studio C-stand cradle
// with knurled twist-lock collars, shock mount, shotgun mic / blimp windscreen, and field recorder.

export const meta = {
    id: 'carbon_fiber_boom_pole',
    name: 'Carbon Fiber Boom Pole',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_audio_rig', 'telescoping_boom', 'tilt_mic_mount', 'surface_placement'],
    sceneTags: ['boom_pole', 'carbon_fiber', 'microphone', 'audio', 'creator_studio', 'film_gear', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_crimson', options: ['carbon_crimson', 'studio_cobalt', 'stealth_titanium', 'cinema_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.10, max: 1.85, step: 0.15 },
        hasBlimpWindscreen: { type: 'boolean', group: 'structure', default: true },
        extendAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carbon Crimson Blimp Rig', values: { colorway: 'carbon_crimson', accentColor: '', poleLength: 1.45, hasBlimpWindscreen: true, extendAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stealth Shotgun', values: { colorway: 'stealth_titanium', accentColor: '', poleLength: 1.10, hasBlimpWindscreen: false, extendAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Full-Reach Broadcast Cobalt', values: { colorway: 'studio_cobalt', accentColor: '', poleLength: 1.85, hasBlimpWindscreen: true, extendAmount: 1.0, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Set Studio Recording', values: { colorway: 'carbon_crimson', accentColor: '#00E5FF', poleLength: 1.55, hasBlimpWindscreen: true, extendAmount: 0.60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cinema Brass Bare Shotgun', values: { colorway: 'cinema_brass', accentColor: '#FF9E2C', poleLength: 1.45, hasBlimpWindscreen: false, extendAmount: 0.40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_shotgun_mic_kit', 'broadcast_field_mixer', 'cinema_key_light_stand', 'soundproof_vocal_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_crimson', 'studio_cobalt', 'stealth_titanium', 'cinema_brass'], 'carbon_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleLength = clamp(options.poleLength, 1.10, 1.85, 1.45);
    const hasBlimpWindscreen = options.hasBlimpWindscreen !== undefined ? Boolean(options.hasBlimpWindscreen) : true;
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poleLength, hasBlimpWindscreen, extendAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_crimson: { carbon: '#262A30', metal: '#3B414B', accent: '#C93B4B', brass: '#D4A24C', rubber: '#1F2227', fleece: '#6D747E', glow: '#FF3B4E' },
        studio_cobalt: { carbon: '#242933', metal: '#414A58', accent: '#2F6FD6', brass: '#C4CED9', rubber: '#1D2026', fleece: '#5B6574', glow: '#00E5FF' },
        stealth_titanium: { carbon: '#22252A', metal: '#535B66', accent: '#9BA6B4', brass: '#B8C4D0', rubber: '#1B1E22', fleece: '#464C54', glow: '#38E89A' },
        cinema_brass: { carbon: '#292725', metal: '#3D3B38', accent: '#D4A24C', brass: '#E2B45A', rubber: '#221F1D', fleece: '#8B8276', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const poleBaseLen = poleLength * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.5,
        standSpread: 0.34 * S,
        hubY: 0.16 * S,
        mastH: 1.14 * S,
        cradleY: 1.16 * S,
        rMast: 0.020 * S,
        rFootPad: 0.030 * S,
        footPadH: 0.022 * S,
        trayY: 0.75 * S,
        trayW: 0.24 * S,
        trayH: 0.030 * S,
        trayD: 0.18 * S,
        trayX: 0.145 * S,
        trayZ: 0.03 * S,
        boomPitchRad: 0.56,
        rearHandleLen: 0.44 * S,
        sec1Len: poleBaseLen * 0.44,
        sec2Len: poleBaseLen * 0.34,
        sec3Len: poleBaseLen * 0.26,
        slideStroke: poleBaseLen * 0.36,
        rSec1: 0.021 * S,
        rSec2: 0.0175 * S,
        rSec3: 0.014 * S,
        rGrip: 0.027 * S,
        rCollar1: 0.027 * S,
        rCollar2: 0.0235 * S,
        rCollar3: 0.020 * S,
        collarH: 0.056 * S,
        shockH: 0.095 * S,
        micLen: 0.30 * S,
        rMic: 0.014 * S,
        blimpLen: 0.36 * S,
        rBlimp: 0.056 * S
    });

    const matCarbon = makeMat('mat_carbon_pole', 'primary_surface', {
        color: pal.carbon, roughness: 0.34, metalness: 0.16,
        clearcoat: 0.35, clearcoatRoughness: 0.24, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_knurled_collar', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_anodized_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matFleece = makeMat('mat_windscreen_fleece', 'cloth_accent', {
        color: pal.fleece, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_recorder_glass', 'glass_clear', {
        color: '#9ED8F6', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matVuDecal = makeCanvasDecal('mat_recorder_vu_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3A4C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#92C7FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('CH1 BOOM · 48V', 28, 54, w - 56);
        ctx.fillStyle = '#FF4D5E';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('REC 00:14:28', 28, 92, w - 56);
        const segs = 14;
        for (let ch = 0; ch < 2; ch++) {
            const by = 122 + ch * 54;
            ctx.fillStyle = '#1B2532';
            ctx.fillRect(28, by, w - 56, 36);
            const active = ch === 0 ? 11 : 9;
            for (let i = 0; i < segs; i++) {
                const sx = 34 + i * ((w - 68) / segs);
                const sw = (w - 68) / segs - 5;
                if (i < active) {
                    ctx.fillStyle = i >= 11 ? '#FF3B4E' : (i >= 8 ? '#FFB830' : '#2BE38A');
                } else {
                    ctx.fillStyle = '#263241';
                }
                ctx.fillRect(sx, by + 5, sw, 26);
            }
        }
        ctx.fillStyle = '#7E93AC';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('-24   -12    -6    0 dB', 28, h - 22, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.04,
        emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38B6FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carbon_pole) matByName.mat_carbon_pole.color.set(p.carbon);
        if (matByName.mat_knurled_collar) matByName.mat_knurled_collar.color.set(p.metal);
        if (matByName.mat_anodized_accent) matByName.mat_anodized_accent.color.set(p.accent);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
        if (matByName.mat_windscreen_fleece) matByName.mat_windscreen_fleece.color.set(p.fleece);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(g);
            setDayEmissive(matByName.mat_status_led, g, 0.35);
            setNightEmissive(matByName.mat_status_led, g, 1.65);
        }
        if (matByName.mat_recorder_vu_screen) {
            setDayEmissive(matByName.mat_recorder_vu_screen, '#38B6FF', 0.25);
            setNightEmissive(matByName.mat_recorder_vu_screen, '#38B6FF', 0.95);
        }
    });

    // 1. Studio Tripod C-Stand Base & Mast
    const standGroup = makeGroup('studio_stand_group');
    animGroup.add(standGroup);

    const hubGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.058 * S, 0.025 * S],
        [0.044 * S, 0.095 * S], [0.032 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(14, 10));
    const standHub = markNamedPart(makeMesh('stand_base_hub', hubGeo, matMetal));
    standHub.position.set(0, L.hubY - 0.04 * S, 0);
    standGroup.add(standHub);
    hubGeo.dispose();

    const hubRingGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 10));
    const hubRing = makeMesh('stand_hub_accent_ring', hubRingGeo, matAccent);
    hubRing.position.set(0, L.hubY + 0.048 * S, 0);
    standGroup.add(hubRing);
    hubRingGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFootPad, 0], [L.rFootPad * 0.92, L.footPadH], [0, L.footPadH]
    ], lodSeg(12, 8));
    for (let i = 0; i < 3; i++) {
        const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
        const fx = Math.cos(ang) * L.standSpread;
        const fz = Math.sin(ang) * L.standSpread;
        const foot = makeMesh(`stand_foot_${i + 1}`, footPadGeo, matRubber);
        foot.position.set(fx, 0, fz);
        standGroup.add(foot);
        makeStrutBetween(`stand_leg_${i + 1}`, [0, L.hubY, 0], [fx, L.footPadH * 0.7, fz], [0.017 * S, 0.015 * S], matMetal, { parent: standGroup, embed: 0.016 * S });
        makeStrutBetween(`stand_brace_${i + 1}`, [0, 0.065 * S, 0], [fx * 0.56, L.hubY * 0.45, fz * 0.56], 0.009 * S, matBrass, { parent: standGroup, embed: 0.012 * S });
    }
    footPadGeo.dispose();

    const lowerHubGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    const lowerHub = makeMesh('stand_brace_hub', lowerHubGeo, matMetal);
    lowerHub.position.set(0, 0.04 * S, 0);
    standGroup.add(lowerHub);
    lowerHubGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMast, 0], [L.rMast, L.mastH * 0.52],
        [L.rMast * 0.84, L.mastH * 0.54], [L.rMast * 0.84, L.mastH], [0, L.mastH]
    ], lodSeg(14, 10));
    const standMast = markNamedPart(makeMesh('stand_vertical_mast', mastGeo, matCarbon));
    standMast.position.set(0, 0.05 * S, 0);
    standGroup.add(standMast);
    mastGeo.dispose();

    const mastLockGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.022 * S], [0.028 * S, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(14, 10));
    const mastLock = makeMesh('stand_height_collar', mastLockGeo, matMetal);
    mastLock.position.set(0, 0.62 * S, 0);
    standGroup.add(mastLock);
    mastLockGeo.dispose();

    const mastKnob = makeMesh('stand_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matAccent);
    mastKnob.position.set(-0.036 * S, 0.648 * S, 0);
    standGroup.add(mastKnob);

    // Rear cable-wrap hook on mast for back_34 visual richness
    const cableHook = makeMesh('stand_rear_cable_hook', makeTaperedTube([
        [0, 0.88 * S, -L.rMast * 0.7],
        [0, 0.88 * S, -0.068 * S],
        [0, 0.92 * S, -0.075 * S]
    ], 0.007 * S, 10, 8), matBrass);
    standGroup.add(cableHook);

    // 2. Clamp-On Studio Utility Tray & Field Audio Recorder (y = 0.75 * S)
    const trayBracket = makeMesh('studio_tray_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.052 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matMetal);
    trayBracket.position.set(0.018 * S, L.trayY - 0.022 * S, L.trayZ);
    standGroup.add(trayBracket);

    makeStrutBetween('studio_tray_arm', [0.02 * S, L.trayY - 0.022 * S, L.trayZ], [L.trayX, L.trayY - 0.016 * S, L.trayZ], 0.011 * S, matMetal, { parent: standGroup, embed: 0.012 * S });

    const utilityTray = markNamedPart(makeMesh('studio_utility_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matMetal));
    utilityTray.position.set(L.trayX, L.trayY - L.trayH * 0.5, L.trayZ);
    standGroup.add(utilityTray);

    const recorderW = 0.165 * S, recorderH = 0.076 * S, recorderD = 0.115 * S;
    const recorderBody = markNamedPart(makeMesh('field_recorder_body', bakeConvexEdgeHighlight(makeRoundedBox(recorderW, recorderH, recorderD, 0.010 * S, 2, L.smooth)), matMetal));
    recorderBody.position.set(L.trayX, L.trayY + recorderH * 0.5 - 0.008 * S, L.trayZ - 0.01 * S);
    standGroup.add(recorderBody);

    const recorderBumper = makeMesh('field_recorder_bumper', makeRoundedBox(recorderW + 0.012 * S, 0.018 * S, recorderD + 0.010 * S, 0.006 * S, 1, 2.5), matRubber);
    recorderBumper.position.set(L.trayX, L.trayY + 0.003 * S, L.trayZ - 0.01 * S);
    standGroup.add(recorderBumper);

    mountSurfaceDecal('field_recorder_vu_decal', recorderBody, matVuDecal, [recorderW * 0.64, recorderH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.018 * S, 0.002 * S], conformToSurface: 'auto', parent: standGroup
    });

    const screenGlass = makeMesh('field_recorder_glass', makeRoundedBox(recorderW * 0.66, recorderH * 0.58, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(L.trayX - 0.018 * S, L.trayY + recorderH * 0.5 - 0.006 * S, L.trayZ - 0.01 * S + recorderD * 0.5 + 0.006 * S);
    standGroup.add(screenGlass);

    const dialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.011 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (let k = 0; k < 2; k++) {
        const dial = makeMesh(`recorder_gain_dial_${k + 1}`, dialGeo, k === 0 ? matAccent : matBrass);
        dial.rotation.x = Math.PI * 0.5;
        dial.position.set(L.trayX + 0.056 * S, L.trayY + 0.016 * S + k * 0.030 * S, L.trayZ - 0.01 * S + recorderD * 0.5 - 0.002 * S);
        standGroup.add(dial);
    }
    dialGeo.dispose();

    const recLed = makeMesh('recorder_rec_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matLed, false);
    recLed.position.set(L.trayX + 0.056 * S, L.trayY + recorderH - 0.016 * S, L.trayZ - 0.01 * S + recorderD * 0.5 + 0.002 * S);
    standGroup.add(recLed);

    // Rear XLR input jacks on recorder back for back_34 polish
    const xlrPortGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const dx of [-0.038 * S, 0.038 * S]) {
        const port = makeMesh(`recorder_rear_xlr_${dx < 0 ? 'l' : 'r'}`, xlrPortGeo, matBrass);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(L.trayX + dx, L.trayY + 0.030 * S, L.trayZ - 0.01 * S - recorderD * 0.5 + 0.002 * S);
        standGroup.add(port);
    }
    xlrPortGeo.dispose();

    // 3. Boom Pole Cradle Yoke & Articulated Tilt Pivot (`lever_pivot`)
    const mastCapGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.042 * S], [0.022 * S, 0.058 * S], [0, 0.058 * S]
    ], lodSeg(14, 10));
    const mastCap = makeMesh('stand_top_yoke_base', mastCapGeo, matMetal);
    mastCap.position.set(0, L.mastH + 0.01 * S, 0);
    standGroup.add(mastCap);
    mastCapGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.cradleY, 0], {
        role: 'boom_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: 0
    }));
    const boomTiltOff = makeOffsetGroup(leverPivot, 'boom_tilt_offset', { rot: [L.boomPitchRad, 0, 0] });

    // Cradle clamp housing & locking lever
    const cradleBlock = markNamedPart(makeMesh('boom_cradle_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.115 * S, 0.072 * S, 0.014 * S, 2, L.smooth)), matMetal));
    boomTiltOff.add(cradleBlock);

    const cradleLever = makeMesh('boom_cradle_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matAccent);
    cradleLever.position.set(0.058 * S, -0.010 * S, 0);
    boomTiltOff.add(cradleLever);

    // 4. Primary Stage-1 Carbon Fiber Pole, Neoprene Grip & Machined XLR Tail Cap
    const rearCapY = -L.rearHandleLen;
    const sec1TopY = L.sec1Len;

    const sec1Geo = makeLatheProfile([
        [0, rearCapY + 0.02 * S], [L.rSec1, rearCapY + 0.02 * S],
        [L.rSec1, sec1TopY], [0, sec1TopY]
    ], lodSeg(16, 12));
    const sec1Mesh = markNamedPart(makeMesh('boom_carbon_section_1', sec1Geo, matCarbon));
    boomTiltOff.add(sec1Mesh);
    sec1Geo.dispose();

    // Ergonomic fluted rubber hand grip at rear handle
    const gripGeo = makeLatheProfile([
        [0, rearCapY + 0.05 * S], [L.rGrip * 0.92, rearCapY + 0.05 * S],
        [L.rGrip, rearCapY + 0.08 * S], [L.rGrip, rearCapY + 0.30 * S],
        [L.rGrip * 0.92, rearCapY + 0.33 * S], [0, rearCapY + 0.33 * S]
    ], lodSeg(16, 12));
    const gripMesh = markNamedPart(makeMesh('boom_foam_grip', gripGeo, matRubber));
    boomTiltOff.add(gripMesh);
    gripGeo.dispose();

    const gripRingGeo = makeLatheProfile([
        [0, 0], [L.rGrip + 0.003 * S, 0], [L.rGrip + 0.003 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(14, 10));
    const gripRingTop = makeMesh('boom_grip_trim_top', gripRingGeo, matAccent);
    gripRingTop.position.set(0, rearCapY + 0.325 * S, 0);
    const gripRingBot = makeMesh('boom_grip_trim_bot', gripRingGeo, matAccent);
    gripRingBot.position.set(0, rearCapY + 0.042 * S, 0);
    boomTiltOff.add(gripRingTop, gripRingBot);
    gripRingGeo.dispose();

    // Machined aluminum & brass bottom-exit XLR cap
    const xlrCapGeo = makeLatheProfile([
        [0, rearCapY - 0.042 * S], [0.018 * S, rearCapY - 0.042 * S],
        [0.024 * S, rearCapY - 0.016 * S], [L.rSec1 + 0.004 * S, rearCapY + 0.028 * S],
        [0, rearCapY + 0.028 * S]
    ], lodSeg(14, 10));
    const xlrCap = markNamedPart(makeMesh('boom_xlr_tail_cap', xlrCapGeo, matMetal));
    boomTiltOff.add(xlrCap);
    xlrCapGeo.dispose();

    const xlrPlugGeo = makeLatheProfile([
        [0, rearCapY - 0.082 * S], [0.012 * S, rearCapY - 0.082 * S],
        [0.015 * S, rearCapY - 0.040 * S], [0, rearCapY - 0.040 * S]
    ], lodSeg(12, 8));
    const xlrPlug = makeMesh('boom_xlr_connector', xlrPlugGeo, matBrass);
    boomTiltOff.add(xlrPlug);
    xlrPlugGeo.dispose();

    // Coiled XLR audio cable looping cleanly from tail XLR connector to cradle strain-relief clip
    const coilPts = [];
    const coilTurns = 5;
    const coilSteps = 32;
    for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const y = (rearCapY - 0.075 * S) + t * (0.04 * S - (rearCapY - 0.075 * S));
        const envelope = Math.sin(t * Math.PI);
        const ang = t * coilTurns * Math.PI * 2;
        const rLoop = (0.034 + 0.016 * envelope) * S;
        coilPts.push([
            Math.cos(ang) * rLoop * 0.55 - 0.028 * S * envelope,
            y,
            Math.sin(ang) * rLoop * 0.55 - 0.036 * S * envelope
        ]);
    }
    const coiledCable = markNamedPart(makeMesh('boom_coiled_xlr_cable', makeTaperedTube(coilPts, 0.0055 * S, lodSeg(34, 24), 7), matRubber));
    boomTiltOff.add(coiledCable);

    // Stage-1 Knurled Twist-Lock Collar
    const collar1Geo = makeLatheProfile([
        [0, 0], [L.rCollar1 * 0.92, 0], [L.rCollar1, 0.010 * S],
        [L.rCollar1, L.collarH - 0.010 * S], [L.rCollar1 * 0.90, L.collarH], [0, L.collarH]
    ], lodSeg(16, 10));
    const collar1 = markNamedPart(makeMesh('boom_twist_collar_1', collar1Geo, matMetal));
    collar1.position.set(0, sec1TopY - L.collarH * 0.5, 0);
    boomTiltOff.add(collar1);
    collar1Geo.dispose();

    const collarRing1Geo = makeLatheProfile([
        [0, 0], [L.rCollar1 + 0.002 * S, 0], [L.rCollar1 + 0.002 * S, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(16, 10));
    const collarRing1 = makeMesh('boom_collar_ring_1', collarRing1Geo, matAccent);
    collarRing1.position.set(0, sec1TopY - 0.005 * S, 0);
    boomTiltOff.add(collarRing1);
    collarRing1Geo.dispose();

    // 5. Telescoping Upper Carbon Stages (`drawer_boom_pivot` — `prismatic_slide`)
    const boomSlidePivot = markNamedPart(mountPivotAtLocal('drawer_boom_pivot', boomTiltOff, [0, sec1TopY, 0], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideStroke] }, defaultOpenRatio: extendAmount
    }));
    const boomSlideOff = makeOffsetGroup(boomSlidePivot, 'boom_slide_offset', { pos: [0, extendAmount * L.slideStroke, 0] });

    const sec2BotY = -L.slideStroke - 0.08 * S;
    const sec2TopY = L.sec2Len;
    const sec2Geo = makeLatheProfile([
        [0, sec2BotY], [L.rSec2, sec2BotY], [L.rSec2, sec2TopY], [0, sec2TopY]
    ], lodSeg(14, 10));
    const sec2Mesh = markNamedPart(makeMesh('boom_carbon_section_2', sec2Geo, matCarbon));
    boomSlideOff.add(sec2Mesh);
    sec2Geo.dispose();

    // Stage-2 Knurled Twist-Lock Collar
    const collar2Geo = makeLatheProfile([
        [0, 0], [L.rCollar2 * 0.92, 0], [L.rCollar2, 0.010 * S],
        [L.rCollar2, L.collarH * 0.90 - 0.010 * S], [L.rCollar2 * 0.90, L.collarH * 0.90], [0, L.collarH * 0.90]
    ], lodSeg(14, 10));
    const collar2 = markNamedPart(makeMesh('boom_twist_collar_2', collar2Geo, matMetal));
    collar2.position.set(0, sec2TopY - L.collarH * 0.45, 0);
    boomSlideOff.add(collar2);
    collar2Geo.dispose();

    const collarRing2Geo = makeLatheProfile([
        [0, 0], [L.rCollar2 + 0.002 * S, 0], [L.rCollar2 + 0.002 * S, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(14, 10));
    const collarRing2 = makeMesh('boom_collar_ring_2', collarRing2Geo, matAccent);
    collarRing2.position.set(0, sec2TopY - 0.004 * S, 0);
    boomSlideOff.add(collarRing2);
    collarRing2Geo.dispose();

    // Stage-3 Carbon Tip Section
    const sec3TopY = sec2TopY + L.sec3Len;
    const sec3Geo = makeLatheProfile([
        [0, sec2TopY - 0.04 * S], [L.rSec3, sec2TopY - 0.04 * S], [L.rSec3, sec3TopY], [0, sec3TopY]
    ], lodSeg(14, 10));
    const sec3Mesh = markNamedPart(makeMesh('boom_carbon_section_3', sec3Geo, matCarbon));
    boomSlideOff.add(sec3Mesh);
    sec3Geo.dispose();

    // Stage-3 Tip Collar & 3/8" Machined Brass Thread Adapter
    const tipCollarGeo = makeLatheProfile([
        [0, 0], [L.rCollar3 * 0.92, 0], [L.rCollar3, 0.012 * S],
        [L.rCollar3, 0.040 * S], [L.rSec3, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(14, 10));
    const tipCollar = makeMesh('boom_tip_collar', tipCollarGeo, matMetal);
    tipCollar.position.set(0, sec3TopY - 0.036 * S, 0);
    boomSlideOff.add(tipCollar);
    tipCollarGeo.dispose();

    const threadGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.012 * S, 0.024 * S], [0.009 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(12, 8));
    const brassThread = makeMesh('boom_brass_thread', threadGeo, matBrass);
    brassThread.position.set(0, sec3TopY + 0.006 * S, 0);
    boomSlideOff.add(brassThread);
    threadGeo.dispose();

    // 6. Articulated Shock Mount & Shotgun Microphone / Blimp Head (`mic_mount_pivot`)
    const micMountPivot = markNamedPart(mountPivotAtLocal('mic_mount_pivot', boomSlideOff, [0, sec3TopY + 0.038 * S, 0], {
        role: 'mic_pitch', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-90, 90] }, defaultOpenRatio: 0
    }));
    const micHeadOff = makeOffsetGroup(micMountPivot, 'mic_head_offset', { rot: [-L.boomPitchRad + 0.14, 0, 0] });

    const knuckle = makeMesh('shock_mount_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.040 * S, 0.009 * S, 2, 2.5)), matMetal);
    knuckle.position.set(0, 0.018 * S, 0);
    micHeadOff.add(knuckle);

    const thumbWheelGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0, 0.014 * S]], 10);
    const thumbWheel = makeMesh('shock_mount_thumbwheel', thumbWheelGeo, matAccent);
    thumbWheel.rotation.z = -Math.PI * 0.5;
    thumbWheel.position.set(0.018 * S, 0.022 * S, 0);
    micHeadOff.add(thumbWheel);
    thumbWheelGeo.dispose();

    // Shock mount spine bar & twin suspension hoops
    const micAxisY = L.shockH;
    const spineBar = makeMesh('shock_mount_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.155 * S, 0.005 * S, 2, 2.5)), matMetal);
    spineBar.position.set(0, 0.044 * S, 0.010 * S);
    micHeadOff.add(spineBar);

    for (const sz of [-0.055 * S, 0.068 * S]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const hoopPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            hoopPts.push([Math.cos(a) * 0.034 * S, micAxisY + Math.sin(a) * 0.034 * S, sz]);
        }
        const hoop = makeMesh(`shock_hoop_${tag}`, makeTaperedTube(hoopPts, 0.0055 * S, 16, 7, { closed: true }), matMetal);
        micHeadOff.add(hoop);
        makeStrutBetween(`shock_stem_${tag}`, [0, 0.044 * S, sz], [0, micAxisY - 0.032 * S, sz], 0.006 * S, matMetal, { parent: micHeadOff, embed: 0.006 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shock_band_${tag}_${sx > 0 ? 'l' : 'r'}`, [sx * 0.030 * S, micAxisY, sz], [sx * 0.012 * S, micAxisY, sz], 0.0032 * S, matRubber, { parent: micHeadOff, embed: 0.004 * S });
        }
    }

    // Active status LED ring on mic pre-amp / wireless module
    const micLed = makeMesh('mic_phantom_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matLed, false);
    micLed.position.set(0, 0.044 * S, -0.066 * S);
    micHeadOff.add(micLed);

    let micTipZ = 0.21 * S;
    if (hasBlimpWindscreen) {
        // Zeppelin Blimp Cage + Plush Deadcat Windscreen
        const blimpHalf = L.blimpLen * 0.5;
        const blimpGeo = makeLatheProfile([
            [0, -blimpHalf], [L.rBlimp * 0.55, -blimpHalf + 0.022 * S],
            [L.rBlimp * 0.94, -blimpHalf + 0.062 * S], [L.rBlimp, 0],
            [L.rBlimp * 0.94, blimpHalf - 0.062 * S], [L.rBlimp * 0.55, blimpHalf - 0.022 * S],
            [0, blimpHalf]
        ], lodSeg(18, 12));
        const blimpMesh = markNamedPart(makeMesh('blimp_windscreen_body', blimpGeo, matFleece));
        blimpMesh.rotation.x = Math.PI * 0.5;
        blimpMesh.position.set(0, micAxisY, 0.018 * S);
        micHeadOff.add(blimpMesh);
        blimpGeo.dispose();

        const capRingGeo = makeLatheProfile([
            [0, 0], [L.rBlimp * 0.88, 0], [L.rBlimp * 0.92, 0.014 * S], [L.rBlimp * 0.88, 0.026 * S], [0, 0.026 * S]
        ], lodSeg(16, 10));
        const capFront = makeMesh('blimp_ring_front', capRingGeo, matAccent);
        capFront.rotation.x = Math.PI * 0.5;
        capFront.position.set(0, micAxisY, 0.018 * S + blimpHalf - 0.072 * S);
        const capRear = makeMesh('blimp_ring_rear', capRingGeo, matMetal);
        capRear.rotation.x = Math.PI * 0.5;
        capRear.position.set(0, micAxisY, 0.018 * S - blimpHalf + 0.046 * S);
        micHeadOff.add(capFront, capRear);
        capRingGeo.dispose();

        micTipZ = 0.018 * S + blimpHalf;
    } else {
        // Exposed Pro Slotted Shotgun Condenser Microphone
        const micHalf = L.micLen * 0.5;
        const micGeo = makeLatheProfile([
            [0, -micHalf], [L.rMic, -micHalf], [L.rMic, micHalf - 0.016 * S],
            [L.rMic * 0.72, micHalf], [0, micHalf]
        ], lodSeg(14, 10));
        const micBody = markNamedPart(makeMesh('shotgun_mic_barrel', micGeo, matCarbon));
        micBody.rotation.x = Math.PI * 0.5;
        micBody.position.set(0, micAxisY, 0.025 * S);
        micHeadOff.add(micBody);
        micGeo.dispose();

        const micBandGeo = makeLatheProfile([
            [0, 0], [L.rMic + 0.002 * S, 0], [L.rMic + 0.002 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(12, 8));
        const micBand = makeMesh('shotgun_mic_accent_band', micBandGeo, matAccent);
        micBand.rotation.x = Math.PI * 0.5;
        micBand.position.set(0, micAxisY, -0.045 * S);
        micHeadOff.add(micBand);
        micBandGeo.dispose();

        // Acoustic interference tube grille slots
        for (let i = 0; i < 5; i++) {
            const slot = makeMesh(`shotgun_grille_slot_${i + 1}`, makeRoundedBox(L.rMic * 2.15, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.5), matBrass);
            slot.position.set(0, micAxisY, 0.032 * S + i * 0.026 * S);
            micHeadOff.add(slot);
        }

        const micTipCap = makeMesh('shotgun_mic_foam_tip', makeLatheProfile([
            [0, 0], [L.rMic * 1.18, 0], [L.rMic * 1.18, 0.042 * S], [L.rMic * 0.72, 0.056 * S], [0, 0.056 * S]
        ], lodSeg(12, 8)), matFleece);
        micTipCap.rotation.x = Math.PI * 0.5;
        micTipCap.position.set(0, micAxisY, 0.025 * S + micHalf - 0.032 * S);
        micHeadOff.add(micTipCap);

        micTipZ = 0.025 * S + micHalf + 0.024 * S;
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.trayX, L.trayY, L.trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cradleY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', micHeadOff, [0, micAxisY, micTipZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'], provides: 'tool' });

    addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boomTiltOff, { name: 'col_boom_pole', type: 'capsule', parentNode: boomTiltOff, axis: 'y', layer: 'equipment' });
    addAutoCollider(micHeadOff, { name: 'col_mic_head', type: 'capsule', parentNode: micHeadOff, axis: 'z', layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}