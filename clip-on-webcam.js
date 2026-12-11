// Asset: clip_on_webcam | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial 4K clip-on studio webcam with articulated monitor clamp, swivel/tilt yoke, multi-element lens, optional LED fill ring, and sliding privacy shutter.
export const meta = {
    id: 'clip_on_webcam',
    name: 'Clip-On 4K Studio Webcam',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'hinge_clip', 'privacy_shutter'],
    sceneTags: ['webcam', 'camera', 'clip_on', 'streaming', 'ecommerce', 'product', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_graphite', options: ['space_graphite', 'frost_silver', 'studio_champagne'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.18, step: 0.04 },
        hasRingLight: { type: 'boolean', group: 'structure', default: true },
        privacyShutter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Space Graphite 4K Pro', values: { colorway: 'space_graphite', accentColor: '', bodyWidth: 1.0, hasRingLight: true, privacyShutter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travel Cam', values: { colorway: 'frost_silver', accentColor: '', bodyWidth: 0.84, hasRingLight: false, privacyShutter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Champagne Wide Studio', values: { colorway: 'studio_champagne', accentColor: '', bodyWidth: 1.18, hasRingLight: true, privacyShutter: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Streamer Glow', values: { colorway: 'space_graphite', accentColor: '#00E5FF', bodyWidth: 1.04, hasRingLight: true, privacyShutter: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Privacy Edition', values: { colorway: 'frost_silver', accentColor: '#FF9E2C', bodyWidth: 0.92, hasRingLight: false, privacyShutter: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['usb_condenser_mic', 'wireless_studio_headphones', 'stream_control_deck', 'desk_ring_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_graphite', 'frost_silver', 'studio_champagne'], 'space_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.84, 1.18, 1.0);
    const hasRingLight = options.hasRingLight !== undefined ? Boolean(options.hasRingLight) : true;
    const privacyShutter = options.privacyShutter !== undefined ? Boolean(options.privacyShutter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasRingLight, privacyShutter, nightMode, scale: S });

    const PALETTES = {
        space_graphite: { body: '#3B424D', metal: '#B8C4D0', rubber: '#22262E', dark: '#181C22', sensor: '#1E4A7A', glow: '#00E5FF' },
        frost_silver: { body: '#DFE5EC', metal: '#8C99A8', rubber: '#2D333B', dark: '#20252D', sensor: '#24588F', glow: '#3FB950' },
        studio_champagne: { body: '#D9CBB8', metal: '#D4A24C', rubber: '#2C2623', dark: '#1E1A18', sensor: '#2D4B73', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.55,
        clipW: 0.44 * S,
        clipFrontZ: 0.24 * S,
        clipRearZ: -0.26 * S,
        clipBridgeY: 0.25 * S,
        clipHingeY: 0.21 * S,
        clipHingeZ: -0.08 * S,
        yokeBaseY: 0.28 * S,
        yokeH: 0.22 * S,
        headZ: 0.04 * S,
        headCenterY: 0.68 * S,
        bodyW: 1.02 * bodyWidth * S,
        bodyH: 0.40 * S,
        bodyD: 0.36 * S,
        rLensOuter: 0.145 * S,
        rLensInner: 0.102 * S,
        rHinge: 0.042 * S,
        rRing: 0.172 * S,
        rDimmer: 0.052 * S,
        hasRingLight,
        privacyShutter
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55
    });
    const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matDark = makeMat('mat_cam_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.74, metalness: 0.06, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_cam_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSensor = makeMat('mat_cam_sensor', 'metal_hardware', {
        color: pal.sensor, roughness: 0.10, metalness: 0.48, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRingGlow = makeMat('mat_cam_ring_diffuser', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.20, metalness: 0.02,
        emissive: nightMode ? '#FFF6E5' : '#E8F2FF', emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: '#E8F2FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matMicDecal = makeCanvasDecal('mat_cam_mic_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#525C6B';
        const cols = 10;
        const rows = 5;
        const padX = w * 0.12;
        const padY = h * 0.18;
        const stepX = (w - padX * 2) / (cols - 1);
        const stepY = (h - padY * 2) / (rows - 1);
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx2d.beginPath();
                ctx2d.arc(padX + c * stepX, padY + r * stepY, Math.min(stepX, stepY) * 0.28, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.25, transparent: false });

    const matRearSpecDecal = makeCanvasDecal('mat_cam_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6D7888';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('4K ULTRA HD  ·  60 FPS', w * 0.5, h * 0.44, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('OPTICAL GLASS  F/1.8  HDR', w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512, height: 160, roughness: 0.42, metalness: 0.15, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
        if (matByName.mat_cam_dark) matByName.mat_cam_dark.color.set(p.dark);
        if (matByName.mat_cam_sensor) matByName.mat_cam_sensor.color.set(p.sensor);
        if (matByName.mat_cam_glow) {
            matByName.mat_cam_glow.color.set(g);
            setDayEmissive(matByName.mat_cam_glow, g, 0.35);
            setNightEmissive(matByName.mat_cam_glow, g, 1.45);
        }
    });

    // ---- 1. Articulated Monitor Clip / Clamp Base ----
    const clipGroup = makeGroup('clip_base_group');
    animGroup.add(clipGroup);

    const frontFoot = markNamedPart(makeMesh('clip_front_foot', makeRoundedBox(L.clipW, 0.056 * S, 0.14 * S, 0.016 * S, 2, L.smooth), matRubber));
    frontFoot.position.set(0, 0.028 * S, L.clipFrontZ - 0.03 * S);
    const frontPad = makeMesh('clip_front_pad', makeRoundedBox(L.clipW * 0.86, 0.022 * S, 0.10 * S, 0.008 * S, 2, L.smooth), matDark);
    frontPad.position.set(0, 0.011 * S, L.clipFrontZ - 0.03 * S);

    const frontLipWall = makeMesh('clip_front_lip', makeRoundedBox(L.clipW, 0.22 * S, 0.068 * S, 0.018 * S, 2, L.smooth), matRubber);
    frontLipWall.position.set(0, 0.145 * S, L.clipFrontZ);

    const clipBridge = markNamedPart(makeMesh('clip_bridge_deck', makeRoundedBox(L.clipW, 0.072 * S, 0.36 * S, 0.020 * S, 3, L.smooth), matBody));
    clipBridge.position.set(0, L.clipBridgeY, 0.08 * S);

    const tripodInsertGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.018 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 12));
    const tripodInsert = makeMesh('clip_tripod_insert', tripodInsertGeo, matBrass);
    tripodInsert.position.set(0, L.clipBridgeY - 0.044 * S, 0.06 * S);

    for (const sx of [-1, 1]) {
        const sideRib = makeMesh(`clip_side_rib_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.052 * S, 0.28 * S, 0.008 * S, 2, L.smooth), matMetal);
        sideRib.position.set(sx * (L.clipW * 0.5 + 0.006 * S), L.clipBridgeY, 0.06 * S);
        clipGroup.add(sideRib);
    }
    clipGroup.add(frontFoot, frontPad, frontLipWall, clipBridge, tripodInsert);

    const clipHingePivot = markNamedPart(mountPivotAtLocal('clip_hinge_pivot', animGroup, [0, L.clipHingeY, L.clipHingeZ], {
        role: 'hinge_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
    }));
    const clipHingeOffset = makeOffsetGroup(clipHingePivot, 'clip_hinge_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const hingeBarrelGeo = makeLatheProfile([
        [0, -L.clipW * 0.52], [L.rHinge, -L.clipW * 0.52], [L.rHinge, L.clipW * 0.52], [0, L.clipW * 0.52]
    ], lodSeg(18, 12));
    const hingeBarrel = makeMesh('clip_hinge_barrel', hingeBarrelGeo, matMetal);
    hingeBarrel.rotation.z = Math.PI * 0.5;
    clipHingeOffset.add(hingeBarrel);

    const hingeCapGeo = makeLatheProfile([
        [0, 0], [L.rHinge * 0.84, 0], [L.rHinge * 0.84, 0.018 * S], [L.rHinge * 0.55, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`clip_hinge_cap_${sx > 0 ? 'l' : 'r'}`, hingeCapGeo, matBrass);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sx * (L.clipW * 0.52 - 0.004 * S), 0, 0);
        clipHingeOffset.add(cap);
    }
    hingeCapGeo.dispose();

    const rearFootLocalY = 0.032 * S - L.clipHingeY;
    const rearFootLocalZ = L.clipRearZ - L.clipHingeZ;
    const rearArmL = makeStrutBetween('clip_rear_arm_l', [L.clipW * 0.34, 0, 0], [L.clipW * 0.34, rearFootLocalY + 0.015 * S, rearFootLocalZ + 0.04 * S], [0.030 * S, 0.028 * S], matRubber, { embed: 0.02 * S, radialSeg: 10, parent: clipHingeOffset });
    const rearArmR = makeStrutBetween('clip_rear_arm_r', [-L.clipW * 0.34, 0, 0], [-L.clipW * 0.34, rearFootLocalY + 0.015 * S, rearFootLocalZ + 0.04 * S], [0.030 * S, 0.028 * S], matRubber, { embed: 0.02 * S, radialSeg: 10, parent: clipHingeOffset });
    const rearSpine = makeStrutBetween('clip_rear_spine', [0, 0, 0], [0, rearFootLocalY + 0.020 * S, rearFootLocalZ + 0.02 * S], [0.044 * S, 0.038 * S], matBody, { embed: 0.02 * S, radialSeg: 10, parent: clipHingeOffset });
    const rearFoot = markNamedPart(makeMesh('clip_rear_foot', makeRoundedBox(L.clipW * 0.96, 0.064 * S, 0.19 * S, 0.018 * S, 2, L.smooth), matRubber));
    rearFoot.position.set(0, rearFootLocalY, rearFootLocalZ);
    const rearGripPad = makeMesh('clip_rear_grip_pad', makeRoundedBox(L.clipW * 0.80, 0.018 * S, 0.14 * S, 0.006 * S, 2, L.smooth), matDark);
    rearGripPad.position.set(0, rearFootLocalY - 0.024 * S, rearFootLocalZ);
    clipHingeOffset.add(rearArmL, rearArmR, rearSpine, rearFoot, rearGripPad);

    // ---- 2. Swivel Collar & Tilt Yoke ----
    const headYawPivot = markNamedPart(mountPivotAtLocal('head_yaw_pivot', animGroup, [0, L.yokeBaseY, L.headZ], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const collarGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.120 * S, 0.032 * S], [0.095 * S, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(20, 14));
    const swivelCollar = makeMesh('neck_swivel_collar', collarGeo, matMetal);
    swivelCollar.position.set(0, -0.012 * S, 0);
    const yokeBase = makeMesh('yoke_base_bar', makeRoundedBox(0.28 * S, 0.056 * S, 0.13 * S, 0.016 * S, 2, L.smooth), matDark);
    yokeBase.position.set(0, 0.056 * S, 0);
    headYawPivot.add(swivelCollar, yokeBase);

    const screwGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`yoke_cheek_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, L.yokeH, 0.11 * S, 0.014 * S, 2, L.smooth), matMetal);
        cheek.position.set(sx * 0.115 * S, 0.056 * S + L.yokeH * 0.46, 0);
        const screw = makeMesh(`yoke_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
        screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        screw.position.set(sx * 0.135 * S, L.yokeH, 0);
        headYawPivot.add(cheek, screw);
    }
    screwGeo.dispose();

    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headYawPivot, [0, L.yokeH, 0], {
        role: 'gimbal_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 35] }
    }));
    const headLocalY = L.headCenterY - (L.yokeBaseY + L.yokeH);

    // ---- 3. Hero Webcam Chassis & Front Optical Array ----
    const neckMountHub = makeMesh('cam_under_hub', makeRoundedBox(0.18 * S, 0.095 * S, 0.16 * S, 0.020 * S, 2, L.smooth), matDark);
    neckMountHub.position.set(0, headLocalY - L.bodyH * 0.5 - 0.01 * S, 0);
    const camChassis = markNamedPart(makeMesh('cam_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.105 * S, 3, 2.6), matBody));
    camChassis.position.set(0, headLocalY, 0);

    const frontFaceplate = makeMesh('cam_front_faceplate', makeRecessedPanel(L.bodyW * 0.86, L.bodyH * 0.76, 0.046 * S, 0.028 * S, 0.024 * S, 0.008 * S), matDark);
    frontFaceplate.position.set(0, headLocalY, L.bodyD * 0.5 - 0.014 * S);
    headTiltPivot.add(neckMountHub, camChassis, frontFaceplate);

    // Dual stereo microphones on flanking front bays
    const micOffsetX = Math.max(L.bodyW * 0.30, L.rRing + 0.095 * S);
    for (const sx of [-1, 1]) {
        const micPod = makeMesh(`cam_mic_pod_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.145 * S, 0.088 * S, 0.028 * S, 0.012 * S, 2, L.smooth), matMetal);
        micPod.position.set(sx * micOffsetX, headLocalY - 0.015 * S, L.bodyD * 0.5 + 0.004 * S);
        headTiltPivot.add(micPod);
        mountSurfaceDecal(`cam_mic_grille_${sx > 0 ? 'l' : 'r'}`, micPod, matMicDecal, [0.118 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: headTiltPivot
        });
    }

    // Status LED pill (upper-left asymmetric focal accent)
    const statusBezel = makeMesh('cam_status_bezel', makeRoundedBox(0.086 * S, 0.030 * S, 0.024 * S, 0.009 * S, 2, L.smooth), matMetal);
    statusBezel.position.set(micOffsetX, headLocalY + 0.085 * S, L.bodyD * 0.5 + 0.006 * S);
    const statusLed = makeMesh('cam_status_led', makeRoundedBox(0.056 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, L.smooth), matGlow, false);
    statusLed.position.set(micOffsetX, headLocalY + 0.085 * S, L.bodyD * 0.5 + 0.014 * S);
    headTiltPivot.add(statusBezel, statusLed);

    // Multi-Element Central Optical Lens Barrel
    const lensBaseZ = L.bodyD * 0.5 - 0.010 * S;
    const lensOuterGeo = makeLatheProfile([
        [0, 0], [L.rLensOuter, 0], [L.rLensOuter, 0.052 * S],
        [L.rLensOuter * 0.90, 0.072 * S], [L.rLensInner * 1.04, 0.072 * S], [0, 0.056 * S]
    ], lodSeg(28, 18));
    const lensOuter = markNamedPart(makeMesh('cam_lens_outer_barrel', lensOuterGeo, matMetal));
    lensOuter.rotation.x = Math.PI * 0.5;
    lensOuter.position.set(0, headLocalY, lensBaseZ);

    const lensInnerGeo = makeLatheProfile([
        [0, 0], [L.rLensInner, 0], [L.rLensInner, 0.044 * S],
        [L.rLensInner * 0.86, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(24, 16));
    const lensInner = makeMesh('cam_lens_inner_barrel', lensInnerGeo, matDark);
    lensInner.rotation.x = Math.PI * 0.5;
    lensInner.position.set(0, headLocalY, lensBaseZ + 0.036 * S);

    const sensorGeo = makeLatheProfile([
        [0, 0], [L.rLensInner * 0.56, 0], [L.rLensInner * 0.52, 0.022 * S], [0, 0.026 * S]
    ], lodSeg(20, 14));
    const lensSensor = makeMesh('cam_lens_sensor', sensorGeo, matSensor);
    lensSensor.rotation.x = Math.PI * 0.5;
    lensSensor.position.set(0, headLocalY, lensBaseZ + 0.074 * S);

    const glassGeo = new THREE.SphereGeometry(L.rLensInner * 0.84, lodSeg(24, 16), lodSeg(14, 10), 0, Math.PI * 2, 0, Math.PI * 0.42);
    const lensGlass = markNamedPart(makeMesh('cam_lens_glass_dome', glassGeo, matGlass, false));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, headLocalY, lensBaseZ + 0.048 * S);
    headTiltPivot.add(lensOuter, lensInner, lensSensor, lensGlass);

    // Optical Autofocus Accent Ring on core_pivot (standard energy_core contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltPivot, [0, headLocalY, lensBaseZ + 0.074 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const focusRingGeo = new THREE.TorusGeometry(L.rLensInner * 0.72, 0.008 * S, 8, lodSeg(24, 16));
    const focusRing = makeMesh('cam_autofocus_ring', focusRingGeo, matGlow, false);
    corePivot.add(focusRing);
    focusRingGeo.dispose();

    // ---- 4. Top-Down Controls & Rear Cooling / USB-C Detail ----
    const topTrim = makeMesh('cam_top_trim', makeRoundedBox(L.bodyW * 0.62, 0.026 * S, 0.14 * S, 0.010 * S, 2, L.smooth), matMetal);
    topTrim.position.set(0, headLocalY + L.bodyH * 0.5 + 0.002 * S, -0.02 * S);
    const muteBtn = makeMesh('cam_top_btn_mute', makeRoundedBox(0.088 * S, 0.028 * S, 0.052 * S, 0.009 * S, 2, L.smooth), matRubber);
    muteBtn.position.set(-0.14 * S, headLocalY + L.bodyH * 0.5 + 0.012 * S, -0.02 * S);
    const afBtn = makeMesh('cam_top_btn_af', makeRoundedBox(0.088 * S, 0.028 * S, 0.052 * S, 0.009 * S, 2, L.smooth), matRubber);
    afBtn.position.set(0.14 * S, headLocalY + L.bodyH * 0.5 + 0.012 * S, -0.02 * S);
    headTiltPivot.add(topTrim, muteBtn, afBtn);

    const rearVent = makeMesh('cam_rear_heatsink_bay', makeRecessedPanel(L.bodyW * 0.56, L.bodyH * 0.42, 0.044 * S, 0.024 * S, 0.022 * S, 0.006 * S), matDark);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0.06 * S, headLocalY + 0.048 * S, -L.bodyD * 0.5 + 0.012 * S);
    headTiltPivot.add(rearVent);

    for (let i = 0; i < 4; i++) {
        const fy = headLocalY + 0.012 * S + i * 0.026 * S;
        const fin = makeMesh(`cam_heatsink_fin_${i}`, makeRoundedBox(L.bodyW * 0.46, 0.012 * S, 0.026 * S, 0.004 * S, 2, L.smooth), matMetal);
        fin.position.set(0.06 * S, fy, -L.bodyD * 0.5 - 0.002 * S);
        headTiltPivot.add(fin);
    }

    const rearSpecPlate = makeMesh('cam_rear_spec_plate', makeRoundedBox(L.bodyW * 0.48, 0.092 * S, 0.024 * S, 0.008 * S, 2, L.smooth), matMetal);
    rearSpecPlate.position.set(0.06 * S, headLocalY - 0.095 * S, -L.bodyD * 0.5 - 0.004 * S);
    headTiltPivot.add(rearSpecPlate);
    mountSurfaceDecal('cam_rear_spec_decal', rearSpecPlate, matRearSpecDecal, [L.bodyW * 0.43, 0.072 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: headTiltPivot
    });

    // Rear-Right USB-C Port & Sculpted Strain-Relief Boot (macro asymmetry)
    const usbX = -L.bodyW * 0.34;
    const usbHousing = makeMesh('cam_usbc_housing', makeRoundedBox(0.115 * S, 0.076 * S, 0.036 * S, 0.014 * S, 2, L.smooth), matMetal);
    usbHousing.position.set(usbX, headLocalY - 0.045 * S, -L.bodyD * 0.5 - 0.006 * S);
    const usbSlot = makeMesh('cam_usbc_slot', makeRoundedBox(0.064 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, L.smooth), matDark);
    usbSlot.position.set(usbX, headLocalY - 0.045 * S, -L.bodyD * 0.5 - 0.018 * S);
    const cableBootGeo = makeTaperedTube([
        [usbX, headLocalY - 0.045 * S, -L.bodyD * 0.5 - 0.012 * S],
        [usbX - 0.015 * S, headLocalY - 0.062 * S, -L.bodyD * 0.5 - 0.088 * S],
        [usbX - 0.055 * S, headLocalY - 0.135 * S, -L.bodyD * 0.5 - 0.135 * S]
    ], [0.028 * S, 0.022 * S, 0.016 * S], 12, 10, { capEnds: true });
    const cableBoot = makeMesh('cam_usbc_cable_boot', cableBootGeo, matRubber);
    headTiltPivot.add(usbHousing, usbSlot, cableBoot);

    // ---- 5. Structure Knob A: Snap-On LED Fill Ring Light ----
    if (L.hasRingLight) {
        const ringFrameGeo = new THREE.TorusGeometry(L.rRing, 0.024 * S, 10, lodSeg(28, 18));
        const ringFrame = markNamedPart(makeMesh('cam_ring_light_frame', ringFrameGeo, matMetal));
        ringFrame.position.set(0, headLocalY, lensBaseZ + 0.022 * S);

        const ringDiffuserGeo = new THREE.TorusGeometry(L.rRing, 0.015 * S, 10, lodSeg(28, 18));
        const ringDiffuser = makeMesh('cam_ring_light_diffuser', ringDiffuserGeo, matRingGlow, false);
        ringDiffuser.position.set(0, headLocalY, lensBaseZ + 0.036 * S);

        const dimmerGeo = makeLatheProfile([
            [0, 0], [L.rDimmer, 0], [L.rDimmer, 0.034 * S], [L.rDimmer * 0.82, 0.044 * S], [0, 0.044 * S]
        ], lodSeg(18, 12));
        const dimmerDial = makeMesh('cam_ring_dimmer_dial', dimmerGeo, matMetal);
        dimmerDial.rotation.z = -Math.PI * 0.5;
        dimmerDial.position.set(L.bodyW * 0.5 - 0.008 * S, headLocalY, 0.02 * S);

        headTiltPivot.add(ringFrame, ringDiffuser, dimmerDial);
        ringFrameGeo.dispose();
        ringDiffuserGeo.dispose();
    }

    // ---- 6. Structure Knob B: Sliding Magnetic Privacy Shutter ----
    if (L.privacyShutter) {
        const shutterRail = makeMesh('cam_shutter_rail', makeRoundedBox(0.46 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, L.smooth), matMetal);
        shutterRail.position.set(0.08 * S, headLocalY + L.bodyH * 0.42, L.bodyD * 0.5 + 0.018 * S);
        headTiltPivot.add(shutterRail);

        const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', headTiltPivot, [0.22 * S, headLocalY, L.bodyD * 0.5 + 0.082 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
            limitsMeters: { x: [-0.22 * S, 0] }, defaultOpenRatio: 0
        }));
        const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const shutterBlade = makeMesh('cam_shutter_blade', makeRoundedBox(0.11 * S, 0.24 * S, 0.022 * S, 0.010 * S, 2, L.smooth), matBody);
        const shutterTab = makeMesh('cam_shutter_tab', makeRoundedBox(0.062 * S, 0.056 * S, 0.042 * S, 0.012 * S, 2, L.smooth), matBrass);
        shutterTab.position.set(0, 0.145 * S, -0.024 * S);
        shutterOffset.add(shutterBlade, shutterTab);
    }

    addSocket('label_anchor', animGroup, [0, L.headCenterY + L.bodyH * 0.5 + 0.16 * S, L.headZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(clipGroup, { name: 'col_webcam_clip', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headTiltPivot, { name: 'col_webcam_head', type: 'box', parentNode: headTiltPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}