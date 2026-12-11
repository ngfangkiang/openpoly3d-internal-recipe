// Asset: tactical_earpiece_headset | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat/headband comms) | Rig: hinge_mechanism | Pivot: attach-point
// Articulated earcups, flip-up boom mic, optional single-ear dispatcher mode & tactical HUD monocle + whip antenna

export const meta = {
    id: 'tactical_earpiece_headset',
    name: 'Tactical Earpiece Headset',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'flip_boom_mic', 'tactical_comms'],
    sceneTags: ['tactical', 'headset', 'earpiece', 'comms', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops_matte', options: ['spec_ops_matte', 'ranger_olive', 'cyber_white'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasDualCup: { type: 'boolean', group: 'structure', default: true },
        hasHudMonocle: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Dual Comms',
            values: { colorway: 'spec_ops_matte', fitClearance: 1.0, openAmount: 0.0, hasDualCup: true, hasHudMonocle: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single-Ear Dispatcher',
            values: { colorway: 'spec_ops_matte', fitClearance: 0.95, openAmount: 0.6, hasDualCup: false, hasHudMonocle: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Recon HUD',
            values: { colorway: 'cyber_white', fitClearance: 1.15, openAmount: 0.0, hasDualCup: true, hasHudMonocle: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Active',
            values: { colorway: 'ranger_olive', fitClearance: 1.05, openAmount: 0.2, hasDualCup: true, hasHudMonocle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Scout Single-Ear HUD',
            values: { colorway: 'cyber_white', fitClearance: 1.0, openAmount: 0.8, hasDualCup: false, hasHudMonocle: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_flip_goggles', 'cyber_chest_rig_pack', 'tactical_handheld_radio'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops_matte', 'ranger_olive', 'cyber_white'], 'spec_ops_matte');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasDualCup = options.hasDualCup !== undefined ? Boolean(options.hasDualCup) : true;
    const hasHudMonocle = options.hasHudMonocle !== undefined ? Boolean(options.hasHudMonocle) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasDualCup, hasHudMonocle, nightMode, scale: S });

    const PALETTES = {
        spec_ops_matte: { shell: '#3A414A', cushion: '#252930', metal: '#9AA7B4', trim: '#525964', accent: '#00E5FF', glass: '#8FD3F4' },
        ranger_olive: { shell: '#4E5D46', cushion: '#2C2A26', metal: '#B59B62', trim: '#384035', accent: '#FF9E2C', glass: '#B5E48C' },
        cyber_white: { shell: '#E6ECF2', cushion: '#323842', metal: '#B8C4D0', trim: '#525964', accent: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops_matte;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('hat', {
        headH, fitClearance, buildWidth: roleProfile.hostBuildWidth, hairVolume: 1.0
    });

    const innerRx = Math.max(0.185 * S, (clr.innerRx || 0.19) * fitClearance);
    const innerRz = Math.max(0.185 * S, (clr.innerRz || 0.19) * fitClearance);
    const crownClear = Math.max(0.026 * S, (clr.crownClearY || 0.026) * fitClearance);
    const cupW = 0.115 * S;
    const cupH = 0.145 * S;
    const cupD = 0.056 * S;
    const cushT = 0.024 * S;
    const earInnerX = innerRx + 0.008 * S;
    const earCupCenterX = earInnerX + cushT + cupD * 0.5 - 0.008 * S;

    const L = strictLayout({
        S, headH, fitClearance, innerRx, innerRz,
        earInnerX, earCupCenterX,
        earY: -headH * 0.44,
        earZ: -0.012 * S,
        cupW, cupH, cupD, cushT,
        bandSideX: earCupCenterX + 0.010 * S,
        crownTopY: crownClear + 0.018 * S,
        sliderY: -headH * 0.16,
        hasDualCup, hasHudMonocle
    });

    const matShell = makeMat('mat_headset_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.68, metalness: 0.06, microKind: 'panel_lines'
    });
    const matCushion = makeMat('mat_headset_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_headset_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_headset_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_hud_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matEmissive = makeMat('mat_comms_led', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_comms_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 30, 0.82)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-04', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('462.5 MHz', w * 0.5, h * 0.68, w - 48);
    }, {
        width: 256, height: 256, roughness: 0.35, metalness: 0.08,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops_matte;
        if (matByName.mat_headset_shell) matByName.mat_headset_shell.color.set(p.shell);
        if (matByName.mat_headset_cushion) matByName.mat_headset_cushion.color.set(p.cushion);
        if (matByName.mat_headset_metal) matByName.mat_headset_metal.color.set(p.metal);
        if (matByName.mat_headset_trim) matByName.mat_headset_trim.color.set(p.trim);
        if (matByName.mat_hud_glass) matByName.mat_hud_glass.color.set(p.glass);
        if (matByName.mat_comms_led) {
            matByName.mat_comms_led.color.set(p.accent);
            setDayEmissive(matByName.mat_comms_led, p.accent, 0.28);
            setNightEmissive(matByName.mat_comms_led, p.accent, 1.45);
        }
    });

    // Primary single-root frame pivot
    const framePivot = markNamedPart(mountPivotAtLocal('headset_root_pivot', animGroup, [0, 0, 0], {
        role: 'headset_frame', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 5] }
    }));

    // Headband arch geometry conforming around skull clearance
    const archPts = [];
    const padPts = [];
    const cablePts = [];
    const archCenterY = L.earY + 0.02 * S;
    const archRy = L.crownTopY - archCenterY;
    for (let i = 0; i <= 14; i++) {
        const deg = 22 + (136 * i) / 14;
        const rad = (deg * Math.PI) / 180;
        const ax = Math.cos(rad) * L.bandSideX;
        const ay = archCenterY + Math.sin(rad) * archRy;
        archPts.push([ax, ay, L.earZ]);
        if (deg >= 42 && deg <= 138) {
            padPts.push([Math.cos(rad) * (L.bandSideX - 0.011 * S), archCenterY + Math.sin(rad) * (archRy - 0.011 * S), L.earZ]);
        }
        cablePts.push([Math.cos(rad) * (L.bandSideX + 0.008 * S), archCenterY + Math.sin(rad) * (archRy + 0.006 * S), L.earZ - 0.022 * S]);
    }

    const headbandSteel = markNamedPart(makeMesh('headband_arch_steel', makeTaperedTube(archPts, 0.016 * S, 24, 10, {
        profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1]
    }), matShell));
    const headbandPad = markNamedPart(makeMesh('headband_crown_pad', makeTaperedTube(padPts, 0.020 * S, 18, 10, {
        profile: 'strap', aspect: 0.48, normalHint: [0, 0, 1]
    }), matCushion));
    const headbandCable = makeMesh('headband_bridge_cable', makeTaperedTube(cablePts, 0.0055 * S, 20, 8), matTrim);
    framePivot.add(headbandSteel, headbandPad, headbandCable);

    // Crown tactical wrap collar & top cable clips (top-down detail)
    const crownWrap = makeMesh('headband_crown_wrap', makeRoundedBox(0.115 * S, 0.024 * S, 0.048 * S, 0.007 * S, 2, 2.4), matCushion);
    crownWrap.position.set(0, L.crownTopY - 0.002 * S, L.earZ);
    framePivot.add(crownWrap);

    for (const [idx, cx] of [-0.075 * S, 0.075 * S].entries()) {
        const clip = makeMesh(`headband_cable_clip_${idx + 1}`, makeRoundedBox(0.016 * S, 0.020 * S, 0.056 * S, 0.004 * S, 2, 2.4), matMetal);
        clip.position.set(cx, L.crownTopY - 0.012 * S, L.earZ - 0.005 * S);
        clip.rotation.z = cx > 0 ? -0.32 : 0.32;
        framePivot.add(clip);
    }

    // Left & Right height-adjustment slider housings at headband ends
    const endStart = archPts[0];
    const endEnd = archPts[archPts.length - 1];
    const sliderLPos = [endStart[0], endStart[1], L.earZ];
    const sliderRPos = [endEnd[0], endEnd[1], L.earZ];

    for (const [tag, sPos] of [['l', sliderLPos], ['r', sliderRPos]]) {
        const sgn = tag === 'l' ? 1 : -1;
        const sliderBlock = markNamedPart(makeMesh(`slider_block_${tag}`, makeRoundedBox(0.028 * S, 0.046 * S, 0.042 * S, 0.007 * S, 2, 2.4), matTrim));
        sliderBlock.position.set(sPos[0], sPos[1], sPos[2]);
        const detentPin = makeMesh(`slider_detent_pin_${tag}`, makeRoundedBox(0.012 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.2), matMetal);
        detentPin.position.set(sPos[0] + sgn * 0.014 * S, sPos[1], sPos[2]);
        framePivot.add(sliderBlock, detentPin);
    }

    // Shared plush ear cushion profile (donut revolved around +Y, flat back at y=0, cushion face at +y=cushT)
    const rCushInner = 0.032 * S;
    const rCushOuter = 0.056 * S;
    const cushionProfile = [
        [rCushInner, 0],
        [rCushOuter - 0.005 * S, 0],
        [rCushOuter, 0.006 * S],
        [rCushOuter, L.cushT - 0.007 * S],
        [rCushOuter - 0.008 * S, L.cushT],
        [rCushInner + 0.008 * S, L.cushT],
        [rCushInner, L.cushT - 0.006 * S],
        [rCushInner, 0]
    ];

    // Left Hero Tactical Earcup (+X)
    const earPivotL = markNamedPart(mountPivotAtLocal('earcup_l_pivot', framePivot, [L.earCupCenterX, L.earY + L.cupH * 0.36, L.earZ], {
        role: 'earcup_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 25] }
    }));

    // Twin metallic yoke fork struts connecting left slider to earcup pivot
    framePivot.add(
        makeStrutBetween('yoke_fork_l_front', [sliderLPos[0], sliderLPos[1] - 0.014 * S, sliderLPos[2] + 0.012 * S], [L.earCupCenterX + 0.014 * S, L.earY + L.cupH * 0.34, L.earZ + 0.026 * S], 0.006 * S, matMetal, { embed: 0.010 * S }),
        makeStrutBetween('yoke_fork_l_rear', [sliderLPos[0], sliderLPos[1] - 0.014 * S, sliderLPos[2] - 0.012 * S], [L.earCupCenterX + 0.014 * S, L.earY + L.cupH * 0.34, L.earZ - 0.026 * S], 0.006 * S, matMetal, { embed: 0.010 * S })
    );

    const cupLocalY = -L.cupH * 0.36;
    const cupHousingL = markNamedPart(makeMesh('earcup_l_housing', makeRoundedBox(L.cupD, L.cupH, L.cupW, 0.016 * S, 2, 2.5), matShell));
    cupHousingL.position.set(0, cupLocalY, 0);
    earPivotL.add(cupHousingL);

    const cupRecessL = makeMesh('earcup_l_recess', makeRecessedPanel(0.018 * S, L.cupH * 0.62, L.cupW * 0.62, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' }), matTrim);
    cupRecessL.position.set(L.cupD * 0.5 + 0.003 * S, cupLocalY, 0);
    earPivotL.add(cupRecessL);

    const cupBadgeL = makeMesh('earcup_l_badge_plate', makeRoundedBox(0.008 * S, L.cupH * 0.42, L.cupW * 0.46, 0.002 * S, 2, 2.2), matShell);
    cupBadgeL.position.set(L.cupD * 0.5 + 0.004 * S, cupLocalY, 0);
    earPivotL.add(cupBadgeL);
    mountSurfaceDecal('earcup_l_stencil_decal', cupBadgeL, decalMat, [L.cupW * 0.40, L.cupH * 0.36], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: earPivotL
    });

    const cushionL = markNamedPart(makeMesh('earcup_l_cushion', makeLatheProfile(cushionProfile, 20, [1.0, 1.0, 1.16]), matCushion));
    cushionL.rotation.z = Math.PI * 0.5;
    cushionL.position.set(-L.cupD * 0.5 + 0.008 * S, cupLocalY, 0);
    const baffleL = makeMesh('earcup_l_speaker_baffle', makeRoundedBox(0.012 * S, 0.072 * S, 0.062 * S, 0.004 * S, 2, 2.2), matTrim);
    baffleL.position.set(-L.cupD * 0.5 + 0.004 * S, cupLocalY, 0);
    earPivotL.add(cushionL, baffleL);

    // Tactical PTT button, knurled volume dial, and glowing comms status core
    const pttBtn = makeMesh('earcup_l_ptt_button', makeRoundedBox(0.016 * S, 0.032 * S, 0.022 * S, 0.005 * S, 2, 2.4), matTrim);
    pttBtn.position.set(L.cupD * 0.34, cupLocalY - L.cupH * 0.16, L.cupW * 0.44);
    const volDial = makeMesh('earcup_l_vol_dial', makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
    ], 12), matMetal);
    volDial.position.set(L.cupD * 0.14, cupLocalY + L.cupH * 0.46, -L.cupW * 0.18);
    const ledBezel = makeMesh('earcup_l_led_bezel', makeRoundedBox(0.014 * S, 0.020 * S, 0.020 * S, 0.004 * S, 2, 2.2), matMetal);
    ledBezel.position.set(L.cupD * 0.44, cupLocalY + L.cupH * 0.28, L.cupW * 0.24);
    earPivotL.add(pttBtn, volDial, ledBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', earPivotL, [L.cupD * 0.52, cupLocalY + L.cupH * 0.28, L.cupW * 0.24], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    corePivot.add(makeMesh('comms_status_core', makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)), matEmissive, false));

    // Articulated Flip-Up Boom Microphone on Left Earcup
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_mic_pivot', earPivotL, [L.cupD * 0.24, cupLocalY - L.cupH * 0.26, L.cupW * 0.36], {
        role: 'boom_mic_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 10] }, defaultOpenRatio: openAmount
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_mic_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const boomKnuckle = makeMesh('boom_trunnion_knuckle', makeRoundedBox(0.026 * S, 0.028 * S, 0.028 * S, 0.007 * S, 2, 2.4), matMetal);
    const boomCollar = makeMesh('boom_strain_collar', makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.008 * S, 0.024 * S], [0, 0.024 * S]
    ], 10), matTrim);
    boomCollar.rotation.x = Math.PI * 0.5;
    boomCollar.position.set(0, 0, 0.010 * S);

    const boomPts = [
        [0, 0, 0.016 * S],
        [0.004 * S, -0.008 * S, 0.075 * S],
        [-0.022 * S, -0.022 * S, 0.145 * S],
        [-0.076 * S, -0.032 * S, 0.195 * S],
        [-0.128 * S, -0.036 * S, 0.212 * S]
    ];
    const boomArm = markNamedPart(makeMesh('boom_gooseneck_arm', makeTaperedTube(boomPts, [0.0075 * S, 0.0065 * S, 0.006 * S, 0.0055 * S, 0.0055 * S], 18, 8), matTrim));
    const micTipPos = boomPts[boomPts.length - 1];
    const micCapsule = makeMesh('boom_mic_capsule', makeRoundedBox(0.028 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
    micCapsule.position.set(micTipPos[0] - 0.010 * S, micTipPos[1], micTipPos[2] + 0.002 * S);
    const micFoam = markNamedPart(makeMesh('boom_mic_windscreen', makeSmoothBlob(0.018 * S, { scaleX: 1.35, scaleY: 0.92, scaleZ: 0.96, amp: 0.04, freq: 3.0, seed: 17 }), matCushion));
    micFoam.position.set(micTipPos[0] - 0.028 * S, micTipPos[1], micTipPos[2] + 0.002 * S);
    const micTxRing = makeMesh('boom_mic_tx_ring', makeRoundedBox(0.006 * S, 0.022 * S, 0.024 * S, 0.002 * S, 2, 2.2), matEmissive, false);
    micTxRing.position.set(micTipPos[0] - 0.002 * S, micTipPos[1], micTipPos[2] + 0.002 * S);
    boomOffset.add(boomKnuckle, boomCollar, boomArm, micCapsule, micFoam, micTxRing);

    // Right Side: Full Dual Earcup OR Sleek Single-Ear Temple Pad
    const earPivotR = markNamedPart(mountPivotAtLocal('earcup_r_pivot', framePivot, [-L.earCupCenterX, L.earY + L.cupH * 0.36, L.earZ], {
        role: 'earcup_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-25, 15] }
    }));

    framePivot.add(
        makeStrutBetween('yoke_fork_r_front', [sliderRPos[0], sliderRPos[1] - 0.014 * S, sliderRPos[2] + 0.012 * S], [-L.earCupCenterX - 0.014 * S, L.earY + L.cupH * 0.34, L.earZ + 0.024 * S], 0.006 * S, matMetal, { embed: 0.010 * S }),
        makeStrutBetween('yoke_fork_r_rear', [sliderRPos[0], sliderRPos[1] - 0.014 * S, sliderRPos[2] - 0.012 * S], [-L.earCupCenterX - 0.014 * S, L.earY + L.cupH * 0.34, L.earZ - 0.024 * S], 0.006 * S, matMetal, { embed: 0.010 * S })
    );

    if (L.hasDualCup) {
        const cupHousingR = markNamedPart(makeMesh('earcup_r_housing', makeRoundedBox(L.cupD, L.cupH, L.cupW, 0.016 * S, 2, 2.5), matShell));
        cupHousingR.position.set(0, cupLocalY, 0);
        const cupRecessR = makeMesh('earcup_r_recess', makeRecessedPanel(0.018 * S, L.cupH * 0.62, L.cupW * 0.62, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' }), matTrim);
        cupRecessR.position.set(-(L.cupD * 0.5 + 0.003 * S), cupLocalY, 0);

        const cushionR = markNamedPart(makeMesh('earcup_r_cushion', makeLatheProfile(cushionProfile, 20, [1.0, 1.0, 1.16]), matCushion));
        cushionR.rotation.z = -Math.PI * 0.5;
        cushionR.position.set(L.cupD * 0.5 - 0.008 * S, cupLocalY, 0);
        const baffleR = makeMesh('earcup_r_speaker_baffle', makeRoundedBox(0.012 * S, 0.072 * S, 0.062 * S, 0.004 * S, 2, 2.2), matTrim);
        baffleR.position.set(L.cupD * 0.5 - 0.004 * S, cupLocalY, 0);

        // Ambient sound pickup dome (forward-facing) + battery cap thumbscrew (rear)
        const ambientMicR = makeMesh('earcup_r_ambient_mic', makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.016 * S], [0, 0.016 * S]
        ], 10), matMetal);
        ambientMicR.rotation.x = Math.PI * 0.5;
        ambientMicR.position.set(-L.cupD * 0.20, cupLocalY + L.cupH * 0.14, L.cupW * 0.45);
        const battCapR = makeMesh('earcup_r_battery_cap', makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.014 * S, 0.015 * S], [0, 0.015 * S]
        ], 12), matMetal);
        battCapR.rotation.z = Math.PI * 0.5;
        battCapR.position.set(-L.cupD * 0.46, cupLocalY - L.cupH * 0.12, -L.cupW * 0.14);

        earPivotR.add(cupHousingR, cupRecessR, cushionR, baffleR, ambientMicR, battCapR);
    } else {
        const templePlateR = markNamedPart(makeMesh('temple_pad_r_plate', makeRoundedBox(0.020 * S, 0.072 * S, 0.056 * S, 0.008 * S, 2, 2.4), matShell));
        templePlateR.position.set(0.012 * S, cupLocalY + 0.018 * S, 0);
        const templeCushR = makeMesh('temple_pad_r_cushion', makeRoundedBox(0.018 * S, 0.064 * S, 0.050 * S, 0.007 * S, 2, 2.4), matCushion);
        templeCushR.position.set(0.024 * S, cupLocalY + 0.018 * S, 0);
        const templeCapR = makeMesh('temple_pad_r_rivet', makeRoundedBox(0.010 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.2), matMetal);
        templeCapR.position.set(0.002 * S, cupLocalY + 0.018 * S, 0);
        earPivotR.add(templePlateR, templeCushR, templeCapR);
    }

    // Optional Tactical HUD Monocle & Rear Comms Whip Antenna Package
    if (L.hasHudMonocle) {
        const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', framePivot, [sliderLPos[0] + 0.006 * S, sliderLPos[1] - 0.008 * S, sliderLPos[2] + 0.022 * S], {
            role: 'hud_visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
        }));
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_flip_offset', { rot: [-openAmount * 1.25, 0, 0] });

        const hudBoss = makeMesh('hud_hinge_knuckle', makeRoundedBox(0.024 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal);
        const hudArmPts = [
            [0, 0, 0],
            [0.012 * S, -0.022 * S, 0.095 * S],
            [-0.015 * S, -0.048 * S, L.innerRz + 0.055 * S],
            [-0.095 * S, -0.058 * S, L.innerRz + 0.062 * S]
        ];
        const hudArm = makeMesh('hud_arm_boom', makeTaperedTube(hudArmPts, 0.0075 * S, 16, 8, { profile: 'rect' }), matMetal);
        const lensCenter = hudArmPts[hudArmPts.length - 1];
        const hudBezel = markNamedPart(makeMesh('hud_monocle_frame', makeRoundedBox(0.072 * S, 0.046 * S, 0.012 * S, 0.005 * S, 2, 2.4), matTrim));
        hudBezel.position.set(lensCenter[0] - 0.030 * S, lensCenter[1], lensCenter[2]);
        const hudLens = markNamedPart(makeMesh('hud_monocle_lens', makeRoundedBox(0.060 * S, 0.036 * S, 0.006 * S, 0.003 * S, 2, 2.2), matGlass, false));
        hudLens.position.set(lensCenter[0] - 0.030 * S, lensCenter[1], lensCenter[2] + 0.002 * S);
        const hudEmitter = makeMesh('hud_emitter_led', makeRoundedBox(0.010 * S, 0.016 * S, 0.014 * S, 0.003 * S, 2, 2.2), matEmissive, false);
        hudEmitter.position.set(lensCenter[0] + 0.008 * S, lensCenter[1], lensCenter[2] + 0.002 * S);
        visorOffset.add(hudBoss, hudArm, hudBezel, hudLens, hudEmitter);

        // Articulated rear tactical whip antenna on left earcup
        const antPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', earPivotL, [L.cupD * 0.24, cupLocalY + L.cupH * 0.42, -L.cupW * 0.30], {
            role: 'antenna_flex', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-25, 25] }
        }));
        const antBase = makeMesh('antenna_spring_base', makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.020 * S], [0.007 * S, 0.026 * S], [0, 0.026 * S]
        ], 10), matMetal);
        const antWhip = markNamedPart(makeMesh('antenna_whip_mast', makeTaperedTube([
            [0, 0.018 * S, 0], [0.006 * S, 0.115 * S, -0.020 * S], [0.012 * S, 0.215 * S, -0.044 * S]
        ], [0.0055 * S, 0.004 * S, 0.0028 * S], 14, 8), matTrim));
        const antTip = makeMesh('antenna_tip_beacon', makeSmoothBlob(0.007 * S, { scaleX: 1, scaleY: 1.3, scaleZ: 1, amp: 0.02 }), matEmissive, false);
        antTip.position.set(0.012 * S, 0.218 * S, -0.045 * S);
        antPivot.add(antBase, antWhip, antTip);
    }

    // Mandatory attach_root socket with hairOcclusion contract
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    // Analytical colliders parented to dynamic pivots
    addCollider({
        name: 'col_headband_arch', type: 'box', parentNode: framePivot,
        center: [0, (L.crownTopY + L.sliderY) * 0.5, L.earZ],
        halfExtents: [L.bandSideX + 0.02 * S, (L.crownTopY - L.sliderY) * 0.55, 0.045 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_earcup_l', type: 'box', parentNode: earPivotL,
        center: [0, cupLocalY, 0],
        halfExtents: [L.cupD * 0.65, L.cupH * 0.52, L.cupW * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_earcup_r', type: 'box', parentNode: earPivotR,
        center: [0, cupLocalY, 0],
        halfExtents: [L.hasDualCup ? L.cupD * 0.65 : 0.026 * S, L.hasDualCup ? L.cupH * 0.52 : 0.045 * S, L.hasDualCup ? L.cupW * 0.52 : 0.036 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_boom_mic', type: 'capsule', parentNode: boomPivot,
        center: [-0.055 * S, -0.020 * S, 0.115 * S],
        radius: 0.022 * S, height: 0.20 * S, axis: 'z',
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}