// Asset: zeppelin_windjammer_mic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial broadcast shotgun microphone inside acoustic zeppelin blimp with toggleable furry windjammer, lyre shockmount, pistol grip & studio plinth.
export const meta = {
    id: 'zeppelin_windjammer_mic',
    name: 'Zeppelin Windjammer Mic',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_capture', 'broadcast_equipment'],
    sceneTags: ['microphone', 'zeppelin', 'windjammer', 'blimp', 'audio', 'broadcast', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'broadcast_charcoal', options: ['broadcast_charcoal', 'arctic_silver_fur', 'field_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blimpLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.72, step: 0.06 },
        hasWindjammerFur: { type: 'boolean', group: 'structure', default: true },
        hasStudioPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Broadcast Windjammer Hero',
            values: { colorway: 'broadcast_charcoal', accentColor: '', blimpLength: 0.58, hasWindjammerFur: true, hasStudioPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Grip',
            values: { colorway: 'field_olive', accentColor: '', blimpLength: 0.44, hasWindjammerFur: true, hasStudioPlinth: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Long-Shotgun Arctic Blimp',
            values: { colorway: 'arctic_silver_fur', accentColor: '', blimpLength: 0.70, hasWindjammerFur: true, hasStudioPlinth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'On-Air Studio Night',
            values: { colorway: 'broadcast_charcoal', accentColor: '#FF3B6B', blimpLength: 0.60, hasWindjammerFur: true, hasStudioPlinth: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Exposed Acoustic Cage',
            values: { colorway: 'arctic_silver_fur', accentColor: '#00E5FF', blimpLength: 0.62, hasWindjammerFur: false, hasStudioPlinth: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['studio_boom_arm_mic', 'broadcast_field_recorder', 'studio_monitor_headphones', 'cinema_camera_matte_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['broadcast_charcoal', 'arctic_silver_fur', 'field_olive'], 'broadcast_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blimpLength = clamp(options.blimpLength, 0.44, 0.72, 0.58);
    const hasWindjammerFur = options.hasWindjammerFur !== undefined ? Boolean(options.hasWindjammerFur) : true;
    const hasStudioPlinth = options.hasStudioPlinth !== undefined ? Boolean(options.hasStudioPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, blimpLength, hasWindjammerFur, hasStudioPlinth, nightMode, scale: S });

    const PALETTES = {
        broadcast_charcoal: {
            body: '#323842', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22262E',
            plinth: '#262B34', furMain: '#6E7580', furTip: '#A5AEB8', tag: '#C93B4B', glow: '#FF3B6B'
        },
        arctic_silver_fur: {
            body: '#485260', metal: '#D4DCE4', brass: '#2F6FD6', rubber: '#2A303A',
            plinth: '#222832', furMain: '#B8C0C8', furTip: '#E6ECF2', tag: '#2F6FD6', glow: '#00E5FF'
        },
        field_olive: {
            body: '#465242', metal: '#9AA498', brass: '#D4A24C', rubber: '#252924',
            plinth: '#2C3028', furMain: '#8A806E', furTip: '#C4B89E', tag: '#FF9E2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.broadcast_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tiltRad = -0.14;
    const plinthH = hasStudioPlinth ? 0.14 * S : 0;
    const riserH = hasStudioPlinth ? 0.08 * S : 0;
    const gripBotY = hasStudioPlinth ? (plinthH + riserH) : (0.025 * S);
    const gripH = 0.28 * S;
    const yokeH = 0.085 * S;
    const tiltPivotY = gripBotY + gripH + yokeH;
    const rCage = 0.112 * S;
    const rFur = 0.138 * S;
    const rOuter = hasWindjammerFur ? rFur : rCage;
    const railY = 0.056 * S;
    const blimpCenterY = railY + rOuter + 0.040 * S;

    const L = strictLayout({
        S, tiltRad,
        plinthW: 0.56 * S, plinthH, plinthD: 0.44 * S, riserH,
        gripBotY, gripH, gripTopY: gripBotY + gripH, rGrip: 0.044 * S,
        yokeH, tiltPivotY,
        blimpLen: blimpLength * S, rCage, rFur, rOuter,
        railY, blimpCenterY,
        rMic: 0.028 * S, micLen: blimpLength * 0.72 * S
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_mic_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
    });
    const matFurMain = makeMat('mat_mic_fur_main', 'cloth_accent', {
        color: pal.furMain, roughness: 0.91, metalness: 0.0, microKind: 'cloth_fold', aoAxis: 'radial_y'
    });
    const matFurTip = makeMat('mat_mic_fur_tip', 'cloth_accent', {
        color: pal.furTip, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTag = makeMat('mat_mic_tag', 'cloth_accent', {
        color: pal.tag, roughness: 0.65, metalness: 0.02
    });
    const matAcousticMesh = makeMat('mat_mic_acoustic_mesh', 'glass_clear', {
        color: '#202630', roughness: 0.18, metalness: 0.16, transparent: true, opacity: 0.28,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.broadcast_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
        if (matByName.mat_mic_brass) matByName.mat_mic_brass.color.set(p.brass);
        if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
        if (matByName.mat_mic_plinth) matByName.mat_mic_plinth.color.set(p.plinth);
        if (matByName.mat_mic_fur_main) matByName.mat_mic_fur_main.color.set(p.furMain);
        if (matByName.mat_mic_fur_tip) matByName.mat_mic_fur_tip.color.set(p.furTip);
        if (matByName.mat_mic_tag) matByName.mat_mic_tag.color.set(p.tag);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.32);
            setNightEmissive(matByName.mat_mic_glow, g, 1.55);
        }
    });

    // 1. Optional Studio Showcase Plinth + Front Telemetry Plaque + Rear XLR Breakout
    if (hasStudioPlinth) {
        const plinth = markNamedPart(makeMesh('mic_studio_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`mic_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), 0.011 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrim = makeMesh('mic_plinth_top_trim', makeRoundedBox(L.plinthW * 0.88, 0.018 * S, L.plinthD * 0.86, 0.010 * S, 2, roleProfile.smoothness), matBody);
        plinthTrim.position.set(0, L.plinthH + 0.005 * S, 0);
        animGroup.add(plinthTrim);

        const plaqueHousing = markNamedPart(makeMesh('mic_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.55)), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mic_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F131A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(46, h * 0.36, 13, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F0F4F8';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('BLIMP MK-IV  48V', 74, h * 0.43, w - 94);
            ctx2d.fillStyle = '#8FA0B4';
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText('HYPER-CARDIOID  -18dB', 34, h * 0.78, w * 0.58);
            for (let i = 0; i < 8; i++) {
                ctx2d.fillStyle = i < 6 ? '#3FB950' : glowHex;
                ctx2d.fillRect(w * 0.68 + i * 16, h * 0.62, 10, 26);
            }
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('mic_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBreakout = makeMesh('mic_plinth_rear_bay', makeRecessedPanel(0.24 * S, 0.072 * S, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S), matBody);
        rearBreakout.rotation.y = Math.PI;
        rearBreakout.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearBreakout);

        const riserGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.098 * S, 0.022 * S], [0.068 * S, 0.040 * S],
            [0.062 * S, L.riserH + 0.02 * S], [0, L.riserH + 0.02 * S]
        ], lodSeg(16, 12));
        const riser = markNamedPart(makeMesh('mic_plinth_riser', riserGeo, matMetal));
        riser.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(riser);
        riserGeo.dispose();

        const riserRingGeo = makeLatheProfile([
            [0, 0], [0.074 * S, 0], [0.074 * S, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(16, 12));
        const riserRing = makeMesh('mic_plinth_riser_collar', riserRingGeo, matBrass);
        riserRing.position.set(0, L.plinthH + L.riserH - 0.012 * S, 0);
        animGroup.add(riserRing);
        riserRingGeo.dispose();
    }

    // 2. Sculpted Ergonomic Pistol Grip + XLR Base + Controls
    const baseCapGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.12, 0], [L.rGrip * 1.16, 0.016 * S],
        [L.rGrip * 1.02, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(14, 10));
    const baseCap = markNamedPart(makeMesh('mic_grip_base_cap', baseCapGeo, matMetal));
    baseCap.position.set(0, L.gripBotY - 0.016 * S, 0);
    animGroup.add(baseCap);
    baseCapGeo.dispose();

    const gripCore = markNamedPart(makeMesh('mic_pistol_grip', makeRoundedBox(L.rGrip * 1.85, L.gripH, L.rGrip * 2.05, 0.022 * S, 3, 2.35), matBody));
    gripCore.position.set(0, L.gripBotY + L.gripH * 0.5, 0);
    animGroup.add(gripCore);

    const gripSleeve = makeMesh('mic_grip_rubber_sleeve', makeRoundedBox(L.rGrip * 1.98, L.gripH * 0.66, L.rGrip * 2.16, 0.022 * S, 2, 2.3), matRubber);
    gripSleeve.position.set(0, L.gripBotY + L.gripH * 0.46, 0);
    animGroup.add(gripSleeve);

    const fingerRibGeo = makeRoundedBox(L.rGrip * 1.65, 0.014 * S, 0.020 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`mic_grip_finger_rib_${i + 1}`, fingerRibGeo, matBody);
        rib.position.set(0, L.gripBotY + (0.085 + i * 0.048) * S, L.rGrip * 1.04);
        animGroup.add(rib);
    }
    fingerRibGeo.dispose();

    const matGripOled = makeCanvasDecal('mat_mic_grip_oled', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B0E14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3C4656';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HPF 80Hz', 22, h * 0.42, w - 44);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(24, h * 0.60, w * 0.68, 22);
    }, {
        width: 256, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('mic_grip_oled_screen', gripCore, matGripOled, [0.056 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.075 * S], parent: animGroup
    });

    const swGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (const [idx, sy] of [0.068 * S, 0.036 * S].entries()) {
        const sw = makeMesh(`mic_grip_switch_${idx + 1}`, swGeo, idx === 0 ? matBrass : matMetal);
        sw.position.set(-L.rGrip * 0.96, L.gripBotY + L.gripH * 0.5 + sy, 0.008 * S);
        animGroup.add(sw);
    }
    swGeo.dispose();

    const xlrPortGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.034 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    const gripXlrPort = markNamedPart(makeMesh('mic_grip_xlr_port', xlrPortGeo, matMetal));
    gripXlrPort.rotation.x = -Math.PI * 0.5;
    gripXlrPort.position.set(0, L.gripBotY + 0.045 * S, -L.rGrip * 0.85);
    animGroup.add(gripXlrPort);
    xlrPortGeo.dispose();

    const gripTopCollar = makeMesh('mic_grip_top_collar', makeRoundedBox(L.rGrip * 2.1, 0.032 * S, L.rGrip * 2.1, 0.010 * S, 2, 2.5), matMetal);
    gripTopCollar.position.set(0, L.gripTopY, 0);
    animGroup.add(gripTopCollar);

    const tallyLedRingGeo = new THREE.TorusGeometry(L.rGrip * 0.96, 0.006 * S, 8, lodSeg(20, 14));
    const tallyLedRing = makeMesh('mic_grip_tally_led', tallyLedRingGeo, matGlow, false);
    tallyLedRing.rotation.x = Math.PI * 0.5;
    tallyLedRing.position.set(0, L.gripTopY - 0.018 * S, 0);
    animGroup.add(tallyLedRing);
    tallyLedRingGeo.dispose();

    // Yoke cheeks flanking the swivel knuckle
    const cheekGeo = makeRoundedBox(0.020 * S, L.yokeH + 0.032 * S, 0.058 * S, 0.008 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`mic_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
        cheek.position.set(sgn * 0.034 * S, L.gripTopY + L.yokeH * 0.55, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Asymmetric tension wing-nut (+X) and lock hex bolt (-X)
    const wingHubGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(12, 8));
    const wingHub = markNamedPart(makeMesh('mic_tension_knob_hub', wingHubGeo, matBrass));
    wingHub.rotation.z = -Math.PI * 0.5;
    wingHub.position.set(0.042 * S, L.tiltPivotY, 0);
    animGroup.add(wingHub);
    wingHubGeo.dispose();

    const wingEarGeo = makeRoundedBox(0.014 * S, 0.054 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const wingEar = makeMesh('mic_tension_knob_wing', wingEarGeo, matBrass);
    wingEar.position.set(0.068 * S, L.tiltPivotY, 0);
    wingEar.rotation.x = 0.35;
    animGroup.add(wingEar);
    wingEarGeo.dispose();

    const hexBoltGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);
    const hexBolt = makeMesh('mic_tension_lock_bolt', hexBoltGeo, matMetal);
    hexBolt.rotation.z = Math.PI * 0.5;
    hexBolt.position.set(-0.042 * S, L.tiltPivotY, 0);
    animGroup.add(hexBolt);
    hexBoltGeo.dispose();

    // 3. Articulated Blimp Tilt Pivot (Zeroed Rest Pose -> Preview Tilt in Offset Group)
    const blimpTiltPivot = markNamedPart(mountPivotAtLocal('blimp_tilt_pivot', animGroup, [0, L.tiltPivotY, 0], {
        role: 'boom_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 45] }
    }));
    const blimpTiltOff = makeOffsetGroup(blimpTiltPivot, 'blimp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const knuckleGeo = makeLatheProfile([
        [0, -0.026 * S], [0.028 * S, -0.026 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(14, 10));
    const knuckle = makeMesh('mic_swivel_knuckle', knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    blimpTiltOff.add(knuckle);
    knuckleGeo.dispose();

    makeStrutBetween('mic_knuckle_neck', [0, 0, 0], [0, L.railY, 0], 0.018 * S, matMetal, {
        parent: blimpTiltOff, embed: 0.012 * S
    });

    // Lower Suspension Spine Rail + Twin Cradle Mounts
    const spineLen = L.blimpLen * 0.56;
    const spineRail = markNamedPart(makeMesh('mic_suspension_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, spineLen, 0.008 * S, 2, 2.5)), matBody));
    spineRail.position.set(0, L.railY, 0);
    blimpTiltOff.add(spineRail);

    const cradleTopY = L.blimpCenterY - L.rCage + 0.022 * S;
    for (const [idx, cz] of [-spineLen * 0.34, spineLen * 0.34].entries()) {
        const tag = idx === 0 ? 'rear' : 'front';
        makeStrutBetween(`mic_cradle_stem_${tag}`, [0, L.railY, cz], [0, cradleTopY, cz], 0.013 * S, matMetal, {
            parent: blimpTiltOff, embed: 0.015 * S
        });
        const clampCollar = makeMesh(`mic_cradle_clamp_${tag}`, makeRoundedBox(0.056 * S, 0.026 * S, 0.040 * S, 0.008 * S, 2, 2.4), matRubber);
        clampCollar.position.set(0, L.railY + 0.008 * S, cz);
        blimpTiltOff.add(clampCollar);

        // Twin Rycote-style shockmount lyre arcs cradling the inner shotgun mic
        for (const sgn of [-1, 1]) {
            const lyrePts = [
                [sgn * 0.010 * S, cradleTopY - 0.008 * S, cz],
                [sgn * 0.054 * S, cradleTopY + 0.030 * S, cz],
                [sgn * 0.048 * S, L.blimpCenterY - 0.018 * S, cz],
                [sgn * 0.018 * S, L.blimpCenterY - L.rMic * 0.85, cz]
            ];
            const lyreGeo = makeTaperedTube(lyrePts, 0.0065 * S, lodSeg(12, 8), 6, { profile: 'strap', widthHint: [0, 0, 1] });
            const lyre = makeMesh(`mic_lyre_${tag}_${sgn > 0 ? 'l' : 'r'}`, lyreGeo, matRubber);
            blimpTiltOff.add(lyre);
            lyreGeo.dispose();
        }
    }

    // 4. Inner Shotgun Condenser Microphone (Visible inside exposed cage & structurally complete inside fur)
    const micGeo = makeLatheProfile([
        [0, -L.micLen * 0.5], [L.rMic * 0.92, -L.micLen * 0.5],
        [L.rMic, -L.micLen * 0.44], [L.rMic, L.micLen * 0.42],
        [L.rMic * 0.96, L.micLen * 0.48], [L.rMic * 0.72, L.micLen * 0.5], [0, L.micLen * 0.5]
    ], lodSeg(14, 10));
    const shotgunBody = markNamedPart(makeMesh('mic_shotgun_barrel', micGeo, matMetal));
    shotgunBody.rotation.x = Math.PI * 0.5;
    shotgunBody.position.set(0, L.blimpCenterY, 0);
    blimpTiltOff.add(shotgunBody);
    micGeo.dispose();

    const goldRingGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rMic * 1.12, -0.010 * S], [L.rMic * 1.12, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(14, 10));
    const goldRing = makeMesh('mic_capsule_gold_ring', goldRingGeo, matBrass);
    goldRing.rotation.x = Math.PI * 0.5;
    goldRing.position.set(0, L.blimpCenterY, L.micLen * 0.28);
    blimpTiltOff.add(goldRing);
    goldRingGeo.dispose();

    const slotGeo = makeRoundedBox(0.006 * S, 0.008 * S, L.micLen * 0.46, 0.002 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const slot = makeMesh(`mic_interference_slot_${sgn > 0 ? 'l' : 'r'}`, slotGeo, matRubber);
        slot.position.set(sgn * (L.rMic * 0.96), L.blimpCenterY, L.micLen * 0.04);
        blimpTiltOff.add(slot);
    }
    slotGeo.dispose();

    // 5. Zeppelin Acoustic Blimp Basket (Nose Dome, Tail Dome, Bayonet Rings & Ribs)
    const halfLen = L.blimpLen * 0.5;
    const domeLen = L.rCage * 1.12;
    const midHalfZ = Math.max(0.06 * S, halfLen - domeLen);

    const noseDomeGeo = makeLatheProfile([
        [0, 0], [L.rCage, 0], [L.rCage * 0.98, domeLen * 0.24],
        [L.rCage * 0.86, domeLen * 0.54], [L.rCage * 0.60, domeLen * 0.80],
        [L.rCage * 0.28, domeLen * 0.95], [0, domeLen]
    ], lodSeg(18, 12));
    const noseDome = markNamedPart(makeMesh('mic_blimp_nose_dome', noseDomeGeo, matBody));
    noseDome.rotation.x = Math.PI * 0.5;
    noseDome.position.set(0, L.blimpCenterY, midHalfZ);
    blimpTiltOff.add(noseDome);

    const tailDome = markNamedPart(makeMesh('mic_blimp_tail_dome', noseDomeGeo, matBody));
    tailDome.rotation.x = -Math.PI * 0.5;
    tailDome.position.set(0, L.blimpCenterY, -midHalfZ);
    blimpTiltOff.add(tailDome);
    noseDomeGeo.dispose();

    const bayonetGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCage * 1.07, -0.016 * S], [L.rCage * 1.10, -0.008 * S],
        [L.rCage * 1.10, 0.008 * S], [L.rCage * 1.07, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(18, 12));
    for (const [idx, bz] of [-midHalfZ, midHalfZ].entries()) {
        const ring = markNamedPart(makeMesh(`mic_bayonet_ring_${idx === 0 ? 'rear' : 'front'}`, bayonetGeo, matMetal));
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.blimpCenterY, bz);
        blimpTiltOff.add(ring);
    }
    bayonetGeo.dispose();

    // Rear tail XLR socket boot embedded into the tail dome
    const tailBootGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.022 * S, 0.036 * S], [0.015 * S, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(12, 8));
    const tailBoot = markNamedPart(makeMesh('mic_tail_xlr_boot', tailBootGeo, matRubber));
    tailBoot.rotation.x = -Math.PI * 0.5;
    tailBoot.position.set(0, L.blimpCenterY - 0.018 * S, -halfLen + 0.016 * S);
    blimpTiltOff.add(tailBoot);
    tailBootGeo.dispose();

    // Core Pivot at front acoustic nose emblem ring (supports subtle idleMotion + night tally pulse)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', blimpTiltOff, [0, L.blimpCenterY, midHalfZ + domeLen * 0.92], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const noseRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, lodSeg(16, 10));
    corePivot.add(makeMesh('mic_nose_tally_ring', noseRingGeo, matGlow, false));
    noseRingGeo.dispose();

    // 6 Longitudinal Acoustic Cage Ribs + Center Baffle Ring + Inner Translucent Acoustic Mesh
    const ribCount = 6;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 6;
        const rx = Math.cos(ang) * (L.rCage * 0.98);
        const ry = Math.sin(ang) * (L.rCage * 0.98);
        const ribPts = [
            [rx, L.blimpCenterY + ry, -midHalfZ - 0.010 * S],
            [rx * 1.03, L.blimpCenterY + ry * 1.03, 0],
            [rx, L.blimpCenterY + ry, midHalfZ + 0.010 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 8, 6);
        blimpTiltOff.add(makeMesh(`mic_cage_rib_${i + 1}`, ribGeo, matBody));
        ribGeo.dispose();
    }

    const baffleRingGeo = new THREE.TorusGeometry(L.rCage * 0.99, 0.008 * S, 8, lodSeg(20, 14));
    const baffleRing = makeMesh('mic_cage_center_ring', baffleRingGeo, matBrass);
    baffleRing.position.set(0, L.blimpCenterY, 0);
    blimpTiltOff.add(baffleRing);
    baffleRingGeo.dispose();

    if (!hasWindjammerFur) {
        const meshSleeveGeo = makeLatheProfile([
            [0, -midHalfZ], [L.rCage * 0.95, -midHalfZ],
            [L.rCage * 0.97, 0], [L.rCage * 0.95, midHalfZ], [0, midHalfZ]
        ], lodSeg(18, 12));
        const meshSleeve = markNamedPart(makeMesh('mic_acoustic_mesh_sleeve', meshSleeveGeo, matAcousticMesh, false));
        meshSleeve.rotation.x = Math.PI * 0.5;
        meshSleeve.position.set(0, L.blimpCenterY, 0);
        blimpTiltOff.add(meshSleeve);
        meshSleeveGeo.dispose();
    }

    // 6. Toggleable Plush Furry Windjammer / Deadcat Jacket + Sculpted Fur Tufts + Drawstring Cinch
    if (hasWindjammerFur) {
        const fHalf = halfLen * 1.04;
        const furShellGeo = makeLatheProfile([
            [0, -fHalf], [L.rFur * 0.44, -fHalf * 0.96], [L.rFur * 0.86, -fHalf * 0.82],
            [L.rFur * 0.99, -fHalf * 0.52], [L.rFur * 1.02, 0],
            [L.rFur * 0.99, fHalf * 0.52], [L.rFur * 0.84, fHalf * 0.82],
            [L.rFur * 0.48, fHalf * 0.96], [0, fHalf * 1.02]
        ], lodSeg(20, 14));
        const furShell = markNamedPart(makeMesh('mic_windjammer_fur_shell', furShellGeo, matFurMain));
        furShell.rotation.x = Math.PI * 0.5;
        furShell.position.set(0, L.blimpCenterY, 0);
        blimpTiltOff.add(furShell);
        furShellGeo.dispose();

        // Sculpted vinyl-stylized fur tufts layered along 4 staggered rings for unmistakable deadcat silhouette
        const tuftGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.008 * S], [0.025 * S, 0.024 * S],
            [0.016 * S, 0.044 * S], [0.006 * S, 0.058 * S], [0, 0.064 * S]
        ], 6);
        const zRings = [-fHalf * 0.58, -fHalf * 0.18, fHalf * 0.22, fHalf * 0.58];
        let tuftIdx = 0;
        for (const [rIdx, zPos] of zRings.entries()) {
            const count = rIdx === 0 || rIdx === 3 ? 7 : 8;
            const ringR = (rIdx === 0 || rIdx === 3) ? L.rFur * 0.88 : L.rFur * 0.94;
            for (let j = 0; j < count; j++) {
                tuftIdx++;
                const ang = ((j + (rIdx % 2) * 0.5) / count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
                const tx = Math.cos(ang) * ringR;
                const ty = Math.sin(ang) * ringR;
                const tuftMat = (tuftIdx % 3 === 0) ? matFurTip : matFurMain;
                const tuft = makeMesh(`mic_fur_tuft_${tuftIdx}`, tuftGeo, tuftMat);
                tuft.position.set(tx, L.blimpCenterY + ty, zPos + (rand() - 0.5) * 0.014 * S);
                tuft.rotation.set(-0.55 + (rand() - 0.5) * 0.18, 0, ang - Math.PI * 0.5);
                const sc = 0.88 + rand() * 0.28;
                tuft.scale.set(sc, sc, sc);
                blimpTiltOff.add(tuft);
            }
        }

        // Front nose crown fluff tufts
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + 0.4;
            const noseTuft = makeMesh(`mic_fur_nose_tuft_${k + 1}`, tuftGeo, k % 2 === 0 ? matFurTip : matFurMain);
            noseTuft.position.set(Math.cos(ang) * (L.rFur * 0.42), L.blimpCenterY + Math.sin(ang) * (L.rFur * 0.42), fHalf * 0.84);
            noseTuft.rotation.set(0.75, 0, ang - Math.PI * 0.5);
            blimpTiltOff.add(noseTuft);
        }
        tuftGeo.dispose();

        // Rear drawstring cinch collar + cord-lock toggle + hanging loop
        const cinchCollarGeo = makeLatheProfile([
            [0, 0], [L.rFur * 0.52, 0], [L.rFur * 0.55, 0.022 * S],
            [L.rFur * 0.46, 0.036 * S], [0, 0.036 * S]
        ], lodSeg(14, 10));
        const cinchCollar = markNamedPart(makeMesh('mic_windjammer_cinch_collar', cinchCollarGeo, matRubber));
        cinchCollar.rotation.x = -Math.PI * 0.5;
        cinchCollar.position.set(0, L.blimpCenterY, -fHalf + 0.018 * S);
        blimpTiltOff.add(cinchCollar);
        cinchCollarGeo.dispose();

        const cordPts = [
            [0.012 * S, L.blimpCenterY - L.rFur * 0.44, -fHalf + 0.008 * S],
            [0.036 * S, L.blimpCenterY - L.rFur * 0.68, -fHalf - 0.024 * S],
            [0.018 * S, L.blimpCenterY - L.rFur * 0.88, -fHalf - 0.016 * S],
            [-0.006 * S, L.blimpCenterY - L.rFur * 0.50, -fHalf + 0.006 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 12, 6);
        blimpTiltOff.add(makeMesh('mic_windjammer_drawstring', cordGeo, matRubber));
        cordGeo.dispose();

        const cordToggle = makeMesh('mic_windjammer_cord_lock', makeRoundedBox(0.024 * S, 0.020 * S, 0.020 * S, 0.006 * S, 2, 2.4), matBrass);
        cordToggle.position.set(0.024 * S, L.blimpCenterY - L.rFur * 0.68, -fHalf - 0.016 * S);
        blimpTiltOff.add(cordToggle);

        // Stitched studio brand tag along lower-left flank seam
        const brandTag = makeMesh('mic_windjammer_brand_tag', makeRoundedBox(0.014 * S, 0.026 * S, 0.056 * S, 0.004 * S, 1, 2.4), matTag);
        brandTag.position.set(L.rFur * 0.94, L.blimpCenterY - 0.024 * S, -0.06 * S);
        brandTag.rotation.z = -0.25;
        blimpTiltOff.add(brandTag);
    }

    // 7. Coiled XLR Jumper Cable (Analytically bridged from Grip Rear XLR Port to Tilted Tail Boot)
    const startPt = [0, L.gripBotY + 0.045 * S, -L.rGrip * 1.15];
    const localTailY = L.blimpCenterY - 0.018 * S;
    const localTailZ = -halfLen - 0.018 * S;
    const endY = L.tiltPivotY + localTailY * Math.cos(L.tiltRad) - localTailZ * Math.sin(L.tiltRad);
    const endZ = localTailY * Math.sin(L.tiltRad) + localTailZ * Math.cos(L.tiltRad);
    const cablePts = [];
    const cableSteps = 22;
    for (let i = 0; i <= cableSteps; i++) {
        const t = i / cableSteps;
        const arcOut = Math.sin(t * Math.PI) * 0.11 * S;
        const coilEnv = Math.sin(t * Math.PI) * Math.sin(t * Math.PI);
        const coilAng = t * Math.PI * 10;
        const cx = Math.cos(coilAng) * 0.018 * S * coilEnv;
        const cy = startPt[1] + (endY - startPt[1]) * t + Math.sin(coilAng) * 0.010 * S * coilEnv;
        const cz = startPt[2] + (endZ - startPt[2]) * t - arcOut;
        cablePts.push([cx, cy, cz]);
    }
    const cableGeo = makeTaperedTube(cablePts, 0.0085 * S, lodSeg(34, 24), 7);
    const xlrCable = markNamedPart(makeMesh('mic_xlr_coiled_cable', cableGeo, matRubber));
    animGroup.add(xlrCable);
    cableGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    const topAnchorY = L.tiltPivotY + L.blimpCenterY + L.rOuter + 0.12 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.gripBotY + L.gripH * 0.5, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(animGroup, { name: 'col_zeppelin_mic_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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