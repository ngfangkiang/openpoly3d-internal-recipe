// Asset: ocular_targeting_hud | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Ocular Targeting HUD (Face-Wear Monocle/Dual Visor, Flip-Up Articulation & Foldable Temples)
// Rig: hinge_mechanism | Pivot: attach-point (nose-bridge origin, locked)

export const meta = {
    id: 'ocular_targeting_hud',
    name: 'Ocular Targeting HUD',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y', hairOcclusion: 'none' },
    affordances: ['equippable_face', 'flip_up_visor', 'foldable_temples'],
    sceneTags: ['hud', 'visor', 'scouter', 'tactical', 'scifi', 'wearable', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'cyber_cobalt', 'crimson_recon'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasDualVisor: { type: 'boolean', group: 'structure', default: false },
        hasRangefinderPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Monocle', values: { colorway: 'tactical_slate', fitClearance: 1.0, openAmount: 0.0, hasDualVisor: false, hasRangefinderPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Compact', values: { colorway: 'tactical_slate', fitClearance: 0.9, openAmount: 0.8, hasDualVisor: false, hasRangefinderPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Dual Recon', values: { colorway: 'cyber_cobalt', fitClearance: 1.15, openAmount: 0.0, hasDualVisor: true, hasRangefinderPod: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Lock-On', values: { colorway: 'crimson_recon', fitClearance: 1.05, openAmount: 0.2, hasDualVisor: true, hasRangefinderPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Dual Visor', values: { colorway: 'cyber_cobalt', fitClearance: 1.0, openAmount: 0.0, hasDualVisor: true, hasRangefinderPod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_comms_helmet', 'cyber_recon_backpack', 'holo_target_reticle_vfx', 'smart_pulse_carbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'cyber_cobalt', 'crimson_recon'], 'tactical_slate');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasDualVisor = options.hasDualVisor !== undefined ? Boolean(options.hasDualVisor) : false;
    const hasRangefinderPod = options.hasRangefinderPod !== undefined ? Boolean(options.hasRangefinderPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasDualVisor, hasRangefinderPod, nightMode, scale: S });

    const PALETTES = {
        tactical_slate: { body: '#3A414A', trim: '#525964', metal: '#B8C4D0', rubber: '#262B32', glass: '#8FD3F4', core: '#00E5FF' },
        cyber_cobalt: { body: '#2F6FD6', trim: '#1E3A68', metal: '#C6D4E2', rubber: '#222831', glass: '#7CE8FF', core: '#00E5FF' },
        crimson_recon: { body: '#9E2B38', trim: '#3D262B', metal: '#D4A24C', rubber: '#242024', glass: '#FF9E66', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        templeHalfW: Math.max(0.185, (clr.templeHalfW || 0.205)) * S,
        templeLen: Math.max(0.21, (clr.templeLen || 0.235)) * S,
        bridgeZ: Math.max(0.018, (clr.bridgeZ || 0.022)) * S,
        browY: 0.044 * S,
        browThickY: 0.028 * S,
        browDepthZ: 0.026 * S,
        visorW: 0.135 * S,
        visorH: 0.088 * S,
        visorThick: 0.012 * S,
        visorOffsetX: 0.072 * S,
        visorCenterY: -0.042 * S,
        visorOffsetZ: 0.022 * S,
        podW: 0.056 * S,
        podH: 0.074 * S,
        podLen: 0.118 * S,
        rHinge: 0.013 * S,
        rDial: 0.018 * S,
        rBarrel: 0.015 * S,
        openAngleRad: -openAmount * (84 * Math.PI / 180)
    });

    const matBody = makeMat('mat_hud_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hud_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.12, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_hud_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_hud_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hud_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38,
        depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_hud_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matReticle = makeCanvasDecal('mat_hud_reticle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.core;
        ctx.fillStyle = pal.core;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.24, -0.35 * Math.PI, 0.35 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.24, 0.65 * Math.PI, 1.35 * Math.PI);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.13);
        ctx.lineTo(cx + w * 0.11, cy);
        ctx.lineTo(cx, cy + h * 0.13);
        ctx.lineTo(cx - w * 0.11, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 5;
        const pad = w * 0.08;
        const corner = w * 0.11;
        for (const sx of [1, -1]) {
            for (const sy of [1, -1]) {
                const bx = sx > 0 ? pad : w - pad;
                const by = sy > 0 ? pad : h - pad;
                ctx.beginPath();
                ctx.moveTo(bx + sx * corner, by);
                ctx.lineTo(bx, by);
                ctx.lineTo(bx, by + sy * corner);
                ctx.stroke();
            }
        }
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LOCK 042M', pad + 12, pad + 34, w * 0.44);
        ctx.textAlign = 'right';
        ctx.fillText('HUD-V4', w - pad - 12, h - pad - 14, w * 0.36);
        for (let i = 0; i < 5; i++) {
            const ty = cy - h * 0.18 + i * (h * 0.09);
            ctx.fillRect(w - pad - 24, ty - 2, i === 2 ? 22 : 12, 4);
        }
    }, {
        width: 512, height: 512, transparent: true, alphaTest: 0.08, roughness: 0.18, metalness: 0.05,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        if (matByName.mat_hud_body) matByName.mat_hud_body.color.set(p.body);
        if (matByName.mat_hud_trim) matByName.mat_hud_trim.color.set(p.trim);
        if (matByName.mat_hud_metal) matByName.mat_hud_metal.color.set(p.metal);
        if (matByName.mat_hud_rubber) matByName.mat_hud_rubber.color.set(p.rubber);
        if (matByName.mat_hud_glass) matByName.mat_hud_glass.color.set(p.glass);
        if (matByName.mat_hud_core) {
            matByName.mat_hud_core.color.set(p.core);
            setDayEmissive(matByName.mat_hud_core, p.core, 0.35);
            setNightEmissive(matByName.mat_hud_core, p.core, 1.55);
        }
        if (matByName.mat_hud_reticle) {
            setDayEmissive(matByName.mat_hud_reticle, p.core, 0.45);
            setNightEmissive(matByName.mat_hud_reticle, p.core, 1.45);
        }
    });

    const browArchPts = [
        [-L.templeHalfW, L.browY, L.bridgeZ - 0.020 * S],
        [-L.templeHalfW * 0.56, L.browY + 0.008 * S, L.bridgeZ + 0.008 * S],
        [0, L.browY + 0.012 * S, L.bridgeZ + 0.016 * S],
        [L.templeHalfW * 0.56, L.browY + 0.008 * S, L.bridgeZ + 0.008 * S],
        [L.templeHalfW, L.browY, L.bridgeZ - 0.020 * S]
    ];
    const browArch = markNamedPart(makeMesh('hud_brow_arch', makeTaperedTube(browArchPts, [0.015 * S, 0.018 * S, 0.019 * S, 0.018 * S, 0.015 * S], 20, 10, {
        profile: 'rect', aspect: 0.92, normalHint: [0, 1, 0]
    }), matBody));
    animGroup.add(browArch);

    const browCrest = markNamedPart(makeMesh('hud_brow_crest', makeRoundedBox(0.115 * S, 0.032 * S, 0.030 * S, 0.008 * S, 2, 2.4), matTrim));
    browCrest.position.set(0, L.browY + 0.014 * S, L.bridgeZ + 0.015 * S);
    animGroup.add(browCrest);

    const foreheadPad = makeMesh('hud_forehead_pad', makeRoundedBox(0.155 * S, 0.024 * S, 0.018 * S, 0.007 * S, 2, 2.4), matRubber);
    foreheadPad.position.set(0, L.browY + 0.006 * S, L.bridgeZ - 0.002 * S);
    animGroup.add(foreheadPad);

    const noseBridge = makeMesh('hud_nose_bridge_strut', makeRoundedBox(0.034 * S, 0.046 * S, 0.022 * S, 0.007 * S, 2, 2.4), matMetal);
    noseBridge.position.set(0, L.browY - 0.020 * S, L.bridgeZ + 0.006 * S);
    animGroup.add(noseBridge);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pad = makeMesh(`hud_nose_pad_${tag}`, makeRoundedBox(0.016 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.5), matRubber);
        pad.position.set(sgn * 0.020 * S, L.browY - 0.044 * S, L.bridgeZ - 0.004 * S);
        pad.rotation.z = sgn * 0.24;
        animGroup.add(pad);

        const templeKnuckle = makeMesh(`hud_hinge_knuckle_${tag}`, makeRoundedBox(0.028 * S, 0.034 * S, 0.032 * S, 0.007 * S, 2, 2.3), matMetal);
        templeKnuckle.position.set(sgn * L.templeHalfW, L.browY, L.bridgeZ - 0.022 * S);
        animGroup.add(templeKnuckle);

        const visorKnuckle = makeMesh(`hud_visor_trunnion_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal);
        visorKnuckle.position.set(sgn * 0.044 * S, L.browY + 0.004 * S, L.bridgeZ + 0.022 * S);
        animGroup.add(visorKnuckle);
    }

    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browY + 0.004 * S, L.bridgeZ + 0.024 * S], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [L.openAngleRad, 0, 0] });

    const flipCarrier = makeMesh('hud_visor_carrier', makeRoundedBox(0.165 * S, 0.018 * S, 0.020 * S, 0.005 * S, 2, 2.4), matMetal);
    flipCarrier.position.set(hasDualVisor ? 0 : L.visorOffsetX * 0.45, 0, 0.008 * S);
    frameFlipOffset.add(flipCarrier);

    const monocleArm = makeStrutBetween('hud_monocle_arm', [0.038 * S, 0, 0.008 * S], [L.visorOffsetX + 0.036 * S, L.visorCenterY + 0.024 * S, L.visorOffsetZ], [0.009 * S, 0.008 * S], matBody, { embed: 0.010 * S, parent: frameFlipOffset });
    monocleArm.castShadow = true;

    const monocleBezelPts = [
        [-L.visorW * 0.50, L.visorH * 0.50],
        [L.visorW * 0.44, L.visorH * 0.50],
        [L.visorW * 0.56, L.visorH * 0.24],
        [L.visorW * 0.56, -L.visorH * 0.26],
        [L.visorW * 0.34, -L.visorH * 0.50],
        [-L.visorW * 0.42, -L.visorH * 0.50],
        [-L.visorW * 0.54, -L.visorH * 0.18],
        [-L.visorW * 0.54, L.visorH * 0.34]
    ];
    const monocleLens = markNamedPart(makeMesh('hud_monocle_lens', makeBeveledExtrude(monocleBezelPts, L.visorThick, 0.003 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), matGlass, false));
    monocleLens.position.set(L.visorOffsetX, L.visorCenterY, L.visorOffsetZ);
    frameFlipOffset.add(monocleLens);

    mountSurfaceDecal('hud_reticle_decal', monocleLens, matReticle, [L.visorW * 0.86, L.visorH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: frameFlipOffset
    });

    const bezelTop = makeMesh('hud_monocle_bezel_top', makeRoundedBox(L.visorW * 0.96, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4), matBody);
    bezelTop.position.set(L.visorOffsetX, L.visorCenterY + L.visorH * 0.50, L.visorOffsetZ);
    const bezelSide = makeMesh('hud_monocle_bezel_side', makeRoundedBox(0.018 * S, L.visorH * 0.92, 0.024 * S, 0.005 * S, 2, 2.4), matTrim);
    bezelSide.position.set(L.visorOffsetX + L.visorW * 0.52, L.visorCenterY, L.visorOffsetZ);
    const bezelBotTab = makeMesh('hud_monocle_bezel_bot', makeRoundedBox(L.visorW * 0.48, 0.013 * S, 0.020 * S, 0.004 * S, 2, 2.4), matMetal);
    bezelBotTab.position.set(L.visorOffsetX + L.visorW * 0.14, L.visorCenterY - L.visorH * 0.48, L.visorOffsetZ);
    frameFlipOffset.add(bezelTop, bezelSide, bezelBotTab);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [L.visorOffsetX + L.visorW * 0.54, L.visorCenterY + 0.010 * S, L.visorOffsetZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterGeo = makeLatheProfile([[0, -0.008 * S], [0.011 * S, -0.008 * S], [0.013 * S, 0.004 * S], [0.008 * S, 0.010 * S], [0, 0.010 * S]], 12);
    emitterGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('hud_projector_emitter', emitterGeo, matCore, false));

    if (hasDualVisor) {
        const secLens = markNamedPart(makeMesh('hud_secondary_lens', makeBeveledExtrude(monocleBezelPts, L.visorThick, 0.003 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
        }), matGlass, false));
        secLens.scale.set(-1, 1, 1);
        secLens.position.set(-L.visorOffsetX, L.visorCenterY, L.visorOffsetZ);
        frameFlipOffset.add(secLens);

        const secBezelTop = makeMesh('hud_secondary_bezel_top', makeRoundedBox(L.visorW * 0.94, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4), matBody);
        secBezelTop.position.set(-L.visorOffsetX, L.visorCenterY + L.visorH * 0.50, L.visorOffsetZ);
        const secBezelSide = makeMesh('hud_secondary_bezel_side', makeRoundedBox(0.018 * S, L.visorH * 0.86, 0.022 * S, 0.005 * S, 2, 2.4), matTrim);
        secBezelSide.position.set(-L.visorOffsetX - L.visorW * 0.52, L.visorCenterY, L.visorOffsetZ);
        const bridgeLink = makeMesh('hud_dual_bridge_link', makeRoundedBox(0.044 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
        bridgeLink.position.set(0, L.visorCenterY + L.visorH * 0.34, L.visorOffsetZ);
        frameFlipOffset.add(secBezelTop, secBezelSide, bridgeLink);
    }

    const templeLPivot = markNamedPart(mountPivotAtLocal('temple_l_pivot', animGroup, [L.templeHalfW, L.browY, L.bridgeZ - 0.022 * S], {
        role: 'temple_fold_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 90] }
    }));
    const templeLOffset = makeOffsetGroup(templeLPivot, 'temple_l_offset', { rot: [0, 0, 0] });

    const templeRPivot = markNamedPart(mountPivotAtLocal('temple_r_pivot', animGroup, [-L.templeHalfW, L.browY, L.bridgeZ - 0.022 * S], {
        role: 'temple_fold_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 0] }
    }));
    const templeROffset = makeOffsetGroup(templeRPivot, 'temple_r_offset', { rot: [0, 0, 0] });

    for (const [idx, host] of [templeLOffset, templeROffset].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const tag = idx === 0 ? 'l' : 'r';
        const armPts = [
            [0, 0, 0.006 * S],
            [sgn * 0.008 * S, 0.002 * S, -L.templeLen * 0.38],
            [sgn * 0.005 * S, -0.004 * S, -L.templeLen * 0.78],
            [-sgn * 0.012 * S, -0.044 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(`hud_temple_arm_${tag}`, makeTaperedTube(armPts, [0.014 * S, 0.015 * S, 0.012 * S, 0.010 * S], 18, 8, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0]
        }), matBody));
        const earTip = makeMesh(`hud_ear_hook_${tag}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.042 * S, 0.007 * S, 2, 2.5), matRubber);
        earTip.position.set(-sgn * 0.012 * S, -0.046 * S, -L.templeLen - 0.004 * S);
        earTip.rotation.x = 0.42;
        host.add(armMesh, earTip);
    }

    const transceiverPod = markNamedPart(makeMesh('hud_transceiver_pod', makeRoundedBox(L.podW, L.podH, L.podLen, 0.012 * S, 2, 2.35), matBody));
    transceiverPod.position.set(0.026 * S, 0.002 * S, -0.068 * S);
    const transceiverVent = makeMesh('hud_transceiver_vent', makeRecessedPanel(0.014 * S, L.podH * 0.56, L.podLen * 0.56, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' }), matTrim);
    transceiverVent.position.set(0.026 * S + L.podW * 0.5 + 0.002 * S, 0.002 * S, -0.068 * S);

    const dialGeo = makeLatheProfile([[0, -0.009 * S], [L.rDial, -0.009 * S], [L.rDial * 0.94, 0.009 * S], [0, 0.009 * S]], 16);
    dialGeo.rotateZ(-Math.PI * 0.5);
    const focusDial = markNamedPart(makeMesh('hud_focus_dial', dialGeo, matMetal));
    focusDial.position.set(0.026 * S + L.podW * 0.5 + 0.008 * S, -0.014 * S, -0.030 * S);

    const statusLed = makeMesh('hud_status_led', makeRoundedBox(0.010 * S, 0.010 * S, 0.026 * S, 0.003 * S, 2, 2.4), matCore, false);
    statusLed.position.set(0.026 * S + L.podW * 0.5 + 0.004 * S, 0.024 * S, -0.046 * S);

    const rearPlug = makeMesh('hud_rear_telemetry_cap', makeRoundedBox(L.podW * 0.78, L.podH * 0.68, 0.020 * S, 0.006 * S, 2, 2.4), matMetal);
    rearPlug.position.set(0.026 * S, 0.002 * S, -0.068 * S - L.podLen * 0.5 - 0.004 * S);
    templeLOffset.add(transceiverPod, transceiverVent, focusDial, statusLed, rearPlug);

    const batteryPack = markNamedPart(makeMesh('hud_battery_pack_r', makeRoundedBox(0.032 * S, 0.044 * S, 0.088 * S, 0.009 * S, 2, 2.4), matTrim));
    batteryPack.position.set(-0.018 * S, 0.0, -0.082 * S);
    const batteryClasp = makeMesh('hud_battery_clasp_r', makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.4), matMetal);
    batteryClasp.position.set(-0.018 * S, 0.018 * S, -0.082 * S);
    templeROffset.add(batteryPack, batteryClasp);

    if (hasRangefinderPod) {
        const rfHousing = markNamedPart(makeMesh('hud_rangefinder_housing', makeRoundedBox(0.038 * S, 0.036 * S, 0.072 * S, 0.009 * S, 2, 2.3), matTrim));
        rfHousing.position.set(0.034 * S, 0.046 * S, -0.048 * S);

        const barrelGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rBarrel, -0.024 * S], [L.rBarrel, 0.018 * S],
            [L.rBarrel * 0.82, 0.022 * S], [L.rBarrel * 0.82, 0.028 * S], [0, 0.028 * S]
        ], 14);
        barrelGeo.rotateX(Math.PI * 0.5);
        const rfBarrel = makeMesh('hud_rangefinder_barrel', barrelGeo, matMetal);
        rfBarrel.position.set(0.034 * S, 0.046 * S, 0.002 * S);

        const rfOptic = makeMesh('hud_rangefinder_lens', makeRoundedBox(0.016 * S, 0.016 * S, 0.008 * S, 0.004 * S, 2, 2.5), matCore, false);
        rfOptic.position.set(0.034 * S, 0.046 * S, 0.030 * S);

        const antennaPts = [
            [0.032 * S, 0.056 * S, -0.072 * S],
            [0.038 * S, 0.118 * S, -0.086 * S],
            [0.042 * S, 0.175 * S, -0.098 * S]
        ];
        const commsAntenna = markNamedPart(makeMesh('hud_comms_antenna', makeTaperedTube(antennaPts, [0.007 * S, 0.005 * S, 0.003 * S], 12, 8), matMetal));
        const antennaTip = makeMesh('hud_antenna_tip', makeRoundedBox(0.010 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.5), matCore, false);
        antennaTip.position.set(0.042 * S, 0.176 * S, -0.098 * S);

        templeLOffset.add(rfHousing, rfBarrel, rfOptic, commsAntenna, antennaTip);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('optic_rail', templeLOffset, [0.034 * S, 0.068 * S, -0.048 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_hud_brow', type: 'box', parentNode: animGroup, center: [0, L.browY, L.bridgeZ], halfExtents: [L.templeHalfW + 0.02 * S, 0.035 * S, 0.035 * S], layer: 'equipment' });
    addCollider({ name: 'col_hud_visor', type: 'box', parentNode: frameFlipOffset, center: [hasDualVisor ? 0 : L.visorOffsetX, L.visorCenterY, L.visorOffsetZ], halfExtents: [hasDualVisor ? (L.visorOffsetX + L.visorW * 0.55) : (L.visorW * 0.58), L.visorH * 0.56, 0.024 * S], layer: 'equipment' });
    addCollider({ name: 'col_hud_temple_l', type: 'box', parentNode: templeLOffset, center: [0.022 * S, 0.010 * S, -L.templeLen * 0.5], halfExtents: [0.048 * S, 0.056 * S, L.templeLen * 0.54], layer: 'equipment' });
    addCollider({ name: 'col_hud_temple_r', type: 'box', parentNode: templeROffset, center: [-0.014 * S, -0.008 * S, -L.templeLen * 0.5], halfExtents: [0.032 * S, 0.040 * S, L.templeLen * 0.54], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}