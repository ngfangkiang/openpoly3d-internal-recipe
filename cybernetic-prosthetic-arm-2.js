// Asset: cybernetic_prosthetic_arm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated bionic right arm with shoulder gimbal, tiered pauldron, telescoping elbow piston, OLED forearm, optional blade bay & 5-finger articulated hand.
// Rig: hinge_mechanism (shoulder_pivot -> pauldron_pivot / forearm_pivot -> blade_bay_pivot / wrist_r_pivot + fingers) | Align: locked (attach-point)

export const meta = {
    id: 'cybernetic_prosthetic_arm',
    name: 'Cybernetic Prosthetic Arm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_arm', 'articulated_elbow', 'hydraulic_piston', 'articulated_hand'],
    sceneTags: ['cybernetic', 'prosthetic', 'arm', 'scifi', 'wearable', 'cyberpunk', 'bionic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arasaka_carbon', options: ['arasaka_carbon', 'militech_titanium', 'medic_ceramic'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        armBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasForearmBladeBay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arasaka Carbon Hero', values: { colorway: 'arasaka_carbon', pauldronsTier: 2, armBulk: 1.0, foldAmount: 0.35, hasForearmBladeBay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Medic Compact', values: { colorway: 'medic_ceramic', pauldronsTier: 1, armBulk: 0.85, foldAmount: 0.1, hasForearmBladeBay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Militech Heavy', values: { colorway: 'militech_titanium', pauldronsTier: 3, armBulk: 1.25, foldAmount: 0.55, hasForearmBladeBay: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Combat Flex', values: { colorway: 'arasaka_carbon', pauldronsTier: 2, armBulk: 1.1, foldAmount: 0.75, hasForearmBladeBay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Stripped', values: { colorway: 'militech_titanium', pauldronsTier: 1, armBulk: 0.95, foldAmount: 0.2, hasForearmBladeBay: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_tactical_visor', 'neural_spine_rig', 'monowire_katana', 'medbay_cyber_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        buildTelescopingPiston, buildArticulatedHand,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arasaka_carbon', 'militech_titanium', 'medic_ceramic'], 'arasaka_carbon');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const armBulk = clamp(options.armBulk, 0.85, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const hasForearmBladeBay = options.hasForearmBladeBay !== undefined ? Boolean(options.hasForearmBladeBay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, armBulk, foldAmount, hasForearmBladeBay, nightMode, scale: S });

    const PALETTES = {
        arasaka_carbon: { armor: '#2D323A', frame: '#454D59', chrome: '#C4CFD9', rubber: '#1F2329', accent: '#FF3B5C', oledBg: '#0C1118' },
        militech_titanium: { armor: '#7C8794', frame: '#3A414A', chrome: '#D4A24C', rubber: '#262B32', accent: '#FF9E2C', oledBg: '#121418' },
        medic_ceramic: { armor: '#E9EEF4', frame: '#4E5A68', chrome: '#B8C4D0', rubber: '#2C333B', accent: '#00E5FF', oledBg: '#09161E' }
    };
    const pal = PALETTES[colorway] || PALETTES.arasaka_carbon;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        pauldronsTier,
        armBulk,
        foldRad: foldAmount * 1.65,
        hasForearmBladeBay,
        upperLen: 0.285 * S,
        lowerLen: 0.265 * S,
        rCollar: 0.056 * S * (0.94 + pauldronsTier * 0.05),
        rUpper: 0.054 * S * armBulk,
        rElbow: 0.044 * S * armBulk,
        rForearm: 0.046 * S * armBulk,
        rWrist: 0.032 * S * armBulk,
        pauldronScale: (0.86 + pauldronsTier * 0.14) * S,
        pauldronLiftY: Math.max(0.028 * S, (clr.shoulderArchLiftY || 0.03) * 0.55 * S)
    });

    const matArmor = makeMat('mat_arm_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.18,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_arm_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85,
        microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_arm_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_arm_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_arm_glass', 'glass_clear', {
        color: '#9ADCF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matCore = makeMat('mat_arm_core', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.3,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_shoulder_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(36, 36, 68, 22);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('CYB-09', 36, 132, w - 72);
        ctx.font = 'bold 28px monospace';
        ctx.fillStyle = '#D0D8E2';
        ctx.fillText('NEURAL ACTUATOR // MK-IV', 36, 192, w - 72);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05, alphaTest: 0.35, transparent: true });

    const decalOled = makeCanvasDecal('decal_wrist_oled', (ctx, w, h) => {
        ctx.fillStyle = pal.oledBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.moveTo(30, 140);
        ctx.lineTo(110, 140);
        ctx.lineTo(145, 70);
        ctx.lineTo(185, 185);
        ctx.lineTo(225, 115);
        ctx.lineTo(280, 140);
        ctx.lineTo(470, 140);
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SYNC 99.4%', 30, 62, w - 60);
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(34 + i * 32, 198, 22, 26);
        }
        ctx.fillStyle = '#CFE8F5';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('PWR 100%', 256, 220, w - 280);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arasaka_carbon;
        if (matByName.mat_arm_armor) matByName.mat_arm_armor.color.set(p.armor);
        if (matByName.mat_arm_frame) matByName.mat_arm_frame.color.set(p.frame);
        if (matByName.mat_arm_chrome) matByName.mat_arm_chrome.color.set(p.chrome);
        if (matByName.mat_arm_rubber) matByName.mat_arm_rubber.color.set(p.rubber);
        if (matByName.mat_arm_core) {
            matByName.mat_arm_core.color.set(p.accent);
            setDayEmissive(matByName.mat_arm_core, p.accent, 0.3);
            setNightEmissive(matByName.mat_arm_core, p.accent, 1.5);
        }
        if (matByName.decal_wrist_oled) {
            setDayEmissive(matByName.decal_wrist_oled, p.accent, 0.25);
            setNightEmissive(matByName.decal_wrist_oled, p.accent, 1.15);
        }
    });

    // 1. Shoulder Docking Collar (Stationary mount interface on animGroup)
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rCollar * 0.96, -0.022 * S],
        [L.rCollar * 1.04, -0.010 * S],
        [L.rCollar * 1.04, 0.012 * S],
        [L.rCollar * 0.88, 0.024 * S],
        [0, 0.024 * S]
    ], 18);
    const mountCollar = markNamedPart(makeMesh('shoulder_mount_collar', collarGeo, matFrame));
    mountCollar.rotation.z = -Math.PI * 0.5;
    mountCollar.position.set(0.026 * S, 0, 0);
    animGroup.add(mountCollar);

    const neuralPlug = makeMesh('shoulder_neural_plug', makeLatheProfile([
        [0, 0], [L.rCollar * 0.56, 0], [L.rCollar * 0.62, 0.014 * S], [L.rCollar * 0.45, 0.026 * S], [0, 0.026 * S]
    ], 14), matChrome);
    neuralPlug.rotation.z = -Math.PI * 0.5;
    neuralPlug.position.set(0.036 * S, 0, 0);
    animGroup.add(neuralPlug);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bolt = makeMesh(`collar_bolt_${i}`, makeFaceted(new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.014 * S, 6)), matChrome);
        bolt.rotation.z = -Math.PI * 0.5;
        bolt.position.set(0.032 * S, Math.cos(ang) * L.rCollar * 0.82, Math.sin(ang) * L.rCollar * 0.82);
        animGroup.add(bolt);
    }

    // 2. Main Shoulder Pivot & Upper Arm
    const shoulderPivot = markNamedPart(mountPivotAtLocal('shoulder_pivot', animGroup, [0, 0, 0], {
        role: 'shoulder_ball', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-150, 55], y: [-60, 75], z: [-110, 20] }
    }));
    const shoulderOffset = makeOffsetGroup(shoulderPivot, 'shoulder_offset', { rot: [0, 0, -0.09], pos: [0, 0, 0] });

    const gimbalCore = markNamedPart(makeMesh('shoulder_gimbal_core', makeSmoothBlob(L.rUpper * 0.86, { wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.0 }), matRubber));
    const gimbalRing = makeMesh('shoulder_gimbal_ring', makeRoundedBox(L.rUpper * 1.55, L.rUpper * 0.65, L.rUpper * 1.45, 0.012 * S, 2, 2.3), matFrame);
    gimbalRing.position.set(-0.006 * S, -0.018 * S, 0);
    shoulderOffset.add(gimbalCore, gimbalRing);

    // 3. Tiered Articulated Pauldron
    const pauldronPivot = markNamedPart(mountPivotAtLocal('pauldron_pivot', shoulderOffset, [0.008 * S, L.pauldronLiftY, 0], {
        role: 'shoulder_armor', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-45, 10] }
    }));
    const pauldronOffset = makeOffsetGroup(pauldronPivot, 'pauldron_offset', { rot: [0, 0, -0.14], pos: [0, 0, 0] });

    const pauldronMain = markNamedPart(makeMesh(
        'pauldron_main_carapace',
        makeCurvedPatch(0.145 * L.pauldronScale, 0.135 * L.pauldronScale, 0.018 * S, 4.8, 2.2, { segX: 12, segY: 10, oval: 0.35 }),
        matArmor
    ));
    pauldronMain.rotation.y = -Math.PI * 0.5;
    pauldronMain.position.set(-L.rUpper * 0.92, -0.022 * S, 0);
    pauldronOffset.add(pauldronMain);

    const pauldronTrim = makeMesh(
        'pauldron_upper_ridge',
        makeRoundedBox(0.055 * L.pauldronScale, 0.024 * S, 0.115 * L.pauldronScale, 0.008 * S, 2, 2.4),
        matFrame
    );
    pauldronTrim.position.set(-L.rUpper * 0.65, 0.036 * L.pauldronScale, 0);
    pauldronOffset.add(pauldronTrim);

    const pauldronVent = makeMesh(
        'pauldron_side_vent',
        makeRecessedPanel(0.018 * S, 0.036 * S, 0.064 * S, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '-x' }),
        matFrame
    );
    pauldronVent.position.set(-L.rUpper * 1.12, -0.015 * S, 0);
    pauldronOffset.add(pauldronVent);

    const pauldronDecalPlate = makeMesh(
        'pauldron_decal_plate',
        makeRoundedBox(0.012 * S, 0.044 * S, 0.088 * S, 0.004 * S, 2, 2.3),
        matArmor
    );
    pauldronDecalPlate.position.set(-L.rUpper * 1.06, -0.052 * S, 0);
    pauldronOffset.add(pauldronDecalPlate);
    mountSurfaceDecal('decal_pauldron_id', pauldronDecalPlate, decalStencil, [0.074 * S, 0.034 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pauldronOffset
    });

    if (L.pauldronsTier >= 2) {
        const collarFin = makeMesh('pauldron_collar_fin', makeRoundedBox(0.068 * S, 0.022 * S, 0.095 * S, 0.007 * S, 2, 2.3), matArmor);
        collarFin.position.set(-0.016 * S, 0.052 * L.pauldronScale, -0.012 * S);
        collarFin.rotation.z = 0.28;
        const rearFin = makeMesh('pauldron_rear_fin', makeRoundedBox(0.056 * S, 0.076 * S, 0.022 * S, 0.007 * S, 2, 2.3), matFrame);
        rearFin.position.set(-L.rUpper * 0.72, 0.005 * S, -0.068 * L.pauldronScale);
        rearFin.rotation.y = 0.25;
        pauldronOffset.add(collarFin, rearFin);
    }
    if (L.pauldronsTier >= 3) {
        const heavyCheek = makeMesh('pauldron_heavy_plate', makeCurvedPatch(0.115 * L.pauldronScale, 0.075 * L.pauldronScale, 0.016 * S, 3.6, 1.5, { segX: 10, segY: 8 }), matChrome);
        heavyCheek.rotation.y = -Math.PI * 0.5;
        heavyCheek.position.set(-L.rUpper * 1.16, 0.018 * S, 0);
        const microAnt = makeMesh('pauldron_antenna', makeTaperedTube([[0, 0, 0], [-0.012 * S, 0.078 * S, -0.016 * S]], [0.005 * S, 0.002 * S], 6, 6), matChrome);
        microAnt.position.set(-L.rUpper * 0.55, 0.045 * L.pauldronScale, -0.048 * L.pauldronScale);
        pauldronOffset.add(heavyCheek, microAnt);
    }

    // 4. Upper Arm Endoskeleton, Bicep/Tricep Armor, Synthetic Myomer Cables & Energy Core
    const humerusShaft = markNamedPart(makeMesh('humerus_endo_shaft', makeLatheProfile([
        [0, -L.upperLen + 0.01 * S],
        [L.rElbow * 0.78, -L.upperLen + 0.01 * S],
        [L.rUpper * 0.62, -L.upperLen * 0.62],
        [L.rUpper * 0.68, -L.upperLen * 0.25],
        [L.rUpper * 0.74, -0.01 * S],
        [0, -0.01 * S]
    ], 16), matFrame));
    shoulderOffset.add(humerusShaft);

    const bicepShell = markNamedPart(makeMesh('bicep_front_shell', makeLoftSurface([
        [0, -0.055 * S, L.rUpper * 0.42],
        [0, -L.upperLen * 0.48, L.rUpper * 0.68],
        [0, -L.upperLen * 0.84, L.rElbow * 0.52]
    ], [
        { t: 0, profile: 'd_trim', scaleX: L.rUpper * 0.96, scaleY: L.rUpper * 0.64 },
        { t: 0.5, profile: 'd_trim', scaleX: L.rUpper * 1.12, scaleY: L.rUpper * 0.76 },
        { t: 1, profile: 'd_trim', scaleX: L.rElbow * 0.86, scaleY: L.rElbow * 0.54 }
    ], { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), matArmor));
    shoulderOffset.add(bicepShell);

    const tricepShell = markNamedPart(makeMesh('tricep_back_shell', makeLoftSurface([
        [0, -0.055 * S, -L.rUpper * 0.42],
        [0, -L.upperLen * 0.46, -L.rUpper * 0.66],
        [0, -L.upperLen * 0.84, -L.rElbow * 0.50]
    ], [
        { t: 0, profile: 'd_trim', scaleX: L.rUpper * 0.92, scaleY: L.rUpper * 0.60 },
        { t: 0.5, profile: 'd_trim', scaleX: L.rUpper * 1.06, scaleY: L.rUpper * 0.70 },
        { t: 1, profile: 'd_trim', scaleX: L.rElbow * 0.84, scaleY: L.rElbow * 0.52 }
    ], { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, -1] }), matArmor));
    shoulderOffset.add(tricepShell);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`tricep_louver_${i}`, makeRoundedBox(L.rUpper * 0.92, 0.011 * S, 0.016 * S, 0.003 * S, 2, 2.2), matChrome);
        louver.position.set(0, -L.upperLen * (0.34 + i * 0.13), -L.rUpper * 0.96);
        louver.rotation.x = 0.25;
        shoulderOffset.add(louver);
    }

    const cableDefs = [
        { name: 'bicep_myomer_l', pts: [[L.rUpper * 0.68, -0.04 * S, 0.016 * S], [L.rUpper * 0.82, -L.upperLen * 0.5, 0.022 * S], [L.rElbow * 0.72, -L.upperLen + 0.02 * S, 0.012 * S]] },
        { name: 'bicep_myomer_r', pts: [[-L.rUpper * 0.68, -0.04 * S, 0.016 * S], [-L.rUpper * 0.82, -L.upperLen * 0.5, 0.022 * S], [-L.rElbow * 0.72, -L.upperLen + 0.02 * S, 0.012 * S]] },
        { name: 'tricep_myomer_rear', pts: [[0.018 * S, -0.04 * S, -L.rUpper * 0.65], [0.022 * S, -L.upperLen * 0.52, -L.rUpper * 0.76], [0.015 * S, -L.upperLen + 0.02 * S, -L.rElbow * 0.65]] }
    ];
    for (const cd of cableDefs) {
        shoulderOffset.add(makeMesh(cd.name, makeTaperedTube(cd.pts, [0.009 * S, 0.011 * S, 0.008 * S], 10, 8), matRubber));
    }

    const coreBezel = makeMesh(
        'bicep_core_bezel',
        makeRecessedPanel(0.018 * S, 0.056 * S, 0.042 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' }),
        matFrame
    );
    coreBezel.position.set(-L.rUpper * 0.84, -L.upperLen * 0.52, 0);
    shoulderOffset.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shoulderOffset, [-L.rUpper * 0.90, -L.upperLen * 0.52, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('bicep_core_cell', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false));
    const coreCover = makeMesh('bicep_core_glass', makeRoundedBox(0.008 * S, 0.044 * S, 0.032 * S, 0.003 * S, 2, 2.2), matGlass, false);
    coreCover.position.set(-L.rUpper * 0.96, -L.upperLen * 0.52, 0);
    shoulderOffset.add(coreCover);

    // 5. Articulated Elbow Joint & Forearm Assembly
    const forearmPivot = markNamedPart(mountPivotAtLocal('forearm_pivot', shoulderOffset, [0, -L.upperLen, 0], {
        role: 'elbow_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-130, 0] }
    }));
    const forearmOffset = makeOffsetGroup(forearmPivot, 'forearm_offset', { rot: [-L.foldRad, 0, 0], pos: [0, 0, 0] });

    const elbowDrum = markNamedPart(makeMesh('elbow_drum_core', makeLatheProfile([
        [0, -L.rElbow * 1.12],
        [L.rElbow * 0.88, -L.rElbow * 1.12],
        [L.rElbow * 0.96, -L.rElbow * 0.85],
        [L.rElbow * 0.96, L.rElbow * 0.85],
        [L.rElbow * 0.88, L.rElbow * 1.12],
        [0, L.rElbow * 1.12]
    ], 16), matFrame));
    elbowDrum.rotation.z = -Math.PI * 0.5;
    forearmOffset.add(elbowDrum);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`elbow_bearing_cap_${tag}`, makeLatheProfile([
            [0, 0], [L.rElbow * 0.62, 0], [L.rElbow * 0.56, 0.012 * S], [0, 0.012 * S]
        ], 12), matChrome);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * L.rElbow * 1.08, 0, 0);
        forearmOffset.add(cap);
    }

    const elbowGuard = makeMesh('elbow_rear_guard', makeCurvedPatch(L.rElbow * 1.65, 0.068 * S, 0.014 * S, 4.2, 2.6, { segX: 10, segY: 8 }), matArmor);
    elbowGuard.rotation.y = Math.PI;
    elbowGuard.position.set(0, -0.014 * S, -L.rElbow * 0.95);
    forearmOffset.add(elbowGuard);

    // Coupled Hydraulic Bicep-to-Forearm Piston
    buildTelescopingPiston(
        'elbow_actuator',
        shoulderOffset, [0, -L.upperLen * 0.36, L.rUpper * 0.76],
        forearmOffset, [0, -L.lowerLen * 0.24, L.rForearm * 0.72],
        [0.012 * S, 0.007 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.012 * S, maxStrokeRatio: 1.85 }
    );

    // Forearm Inner Chassis & Layered Armor
    const forearmCore = markNamedPart(makeMesh('forearm_endo_core', makeLatheProfile([
        [0, -L.lowerLen + 0.008 * S],
        [L.rWrist * 0.88, -L.lowerLen + 0.008 * S],
        [L.rForearm * 0.72, -L.lowerLen * 0.55],
        [L.rElbow * 0.82, -0.012 * S],
        [0, -0.012 * S]
    ], 16), matFrame));
    forearmOffset.add(forearmCore);

    const forearmOuter = markNamedPart(makeMesh(
        'forearm_dorsal_carapace',
        makeRoundedBox(L.rForearm * 1.92, L.lowerLen * 0.78, L.rForearm * 1.25, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 1.18 }),
        matArmor
    ));
    forearmOuter.position.set(0, -L.lowerLen * 0.48, -L.rForearm * 0.32);
    forearmOffset.add(forearmOuter);

    const forearmInner = makeMesh(
        'forearm_volar_shell',
        makeRoundedBox(L.rForearm * 1.56, L.lowerLen * 0.74, L.rForearm * 0.92, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 1.16 }),
        matRubber
    );
    forearmInner.position.set(0, -L.lowerLen * 0.48, L.rForearm * 0.34);
    forearmOffset.add(forearmInner);

    // Recessed Wrist OLED Telemetry Screen on Dorsal Forearm
    const oledBezel = markNamedPart(makeMesh(
        'forearm_oled_bezel',
        makeRecessedPanel(L.rForearm * 1.18, 0.072 * S, 0.016 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }),
        matFrame
    ));
    oledBezel.position.set(0, -L.lowerLen * 0.62, -L.rForearm * 0.94);
    forearmOffset.add(oledBezel);
    mountSurfaceDecal('decal_forearm_oled', oledBezel, decalOled, [L.rForearm * 0.96, 0.054 * S], {
        face: '-z', surfaceOffset: 0.003, insideRecess: true, recessDepth: 0.006 * S, parent: forearmOffset
    });

    // Conditional Articulated Forearm Blade / Tool Bay (Structure Knob)
    if (L.hasForearmBladeBay) {
        const bayHousing = markNamedPart(makeMesh(
            'forearm_bay_housing',
            makeRecessedPanel(0.018 * S, L.lowerLen * 0.62, 0.036 * S, 0.005 * S, 0.009 * S, 0.003 * S, { upAxis: '-x' }),
            matFrame
        ));
        bayHousing.position.set(-L.rForearm * 0.96, -L.lowerLen * 0.48, -0.006 * S);
        forearmOffset.add(bayHousing);

        const emitterStrip = makeMesh('forearm_emitter_strip', makeRoundedBox(0.008 * S, L.lowerLen * 0.48, 0.012 * S, 0.002 * S, 2, 2.2), matCore, false);
        emitterStrip.position.set(-L.rForearm * 1.00, -L.lowerLen * 0.48, -0.006 * S);
        forearmOffset.add(emitterStrip);

        const bayPivot = markNamedPart(mountPivotAtLocal('blade_bay_pivot', forearmOffset, [-L.rForearm * 1.04, -L.lowerLen * 0.22, -0.006 * S], {
            role: 'forearm_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-75, 0] }
        }));
        const bayOpenRad = (nightMode || foldAmount > 0.5) ? -0.38 : -0.08;
        const bayOffset = makeOffsetGroup(bayPivot, 'blade_bay_offset', { rot: [0, 0, bayOpenRad], pos: [0, 0, 0] });

        const bayHatch = makeMesh('forearm_bay_hatch', makeRoundedBox(0.014 * S, L.lowerLen * 0.56, 0.032 * S, 0.004 * S, 2, 2.3), matArmor);
        bayHatch.position.set(-0.006 * S, -L.lowerLen * 0.28, 0);
        const bayLatch = makeMesh('forearm_bay_latch', makeRoundedBox(0.016 * S, 0.022 * S, 0.018 * S, 0.003 * S, 2, 2.2), matChrome);
        bayLatch.position.set(-0.010 * S, -L.lowerLen * 0.50, 0);
        bayOffset.add(bayHatch, bayLatch);
    }

    // Wrist Gimbal Collar & Status LEDs
    const wristCollar = markNamedPart(makeMesh('wrist_collar_ring', makeLatheProfile([
        [0, -L.lowerLen - 0.006 * S],
        [L.rWrist * 1.18, -L.lowerLen - 0.006 * S],
        [L.rWrist * 1.24, -L.lowerLen + 0.012 * S],
        [L.rWrist * 1.12, -L.lowerLen + 0.026 * S],
        [0, -L.lowerLen + 0.026 * S]
    ], 16), matChrome));
    forearmOffset.add(wristCollar);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const led = makeMesh(`wrist_status_led_${i}`, makeRoundedBox(0.006 * S, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.1), matCore, false);
        led.position.set(Math.cos(ang) * L.rWrist * 1.22, -L.lowerLen + 0.010 * S, Math.sin(ang) * L.rWrist * 1.22);
        forearmOffset.add(led);
    }

    // 6. Articulated 5-Finger Cybernetic Hand
    const handPose = foldAmount > 0.6 ? 'melee_fist' : (foldAmount > 0.25 ? 'relaxed' : 'open_inspect');
    const handRes = buildArticulatedHand('r', forearmOffset, {
        glove: matFrame,
        primary: matArmor,
        armor: matChrome,
        pad: matRubber
    }, {
        handScale: 1.04 * S * Math.sqrt(L.armBulk),
        chibiThickScale: 1.0,
        pose: handPose,
        origin: [0, -L.lowerLen, 0]
    });

    const dorsalLed = makeMesh('hand_dorsal_led', makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.1), matCore, false);
    dorsalLed.position.set(0, -0.042 * S, -0.016 * S);
    handRes.wristPivot.add(dorsalLed);

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('hand_r', handRes.wristPivot, handRes.gripLocalPos, handRes.gripMeleeRot, {
        accepts: ['weapon_melee', 'weapon_ranged', 'tool', 'pickup'],
        tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0], shield: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('wrist_fx', forearmOffset, [-L.rForearm * 1.06, -L.lowerLen * 0.5, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['vfx_status', 'vfx_muzzle']
    });

    addCollider({
        name: 'col_upper_arm', type: 'capsule', parentNode: shoulderOffset,
        center: [0, -L.upperLen * 0.5, 0], radius: L.rUpper * 1.15, height: L.upperLen * 0.85,
        axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_forearm', type: 'capsule', parentNode: forearmOffset,
        center: [0, -L.lowerLen * 0.5, 0], radius: L.rForearm * 1.12, height: L.lowerLen * 0.82,
        axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_hand', type: 'box', parentNode: handRes.wristPivot,
        center: [0, -0.055 * S, 0.012 * S], halfExtents: [0.045 * S, 0.068 * S, 0.032 * S],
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
        rigMetrics: {
            upperArmLength: Number(L.upperLen.toFixed(4)),
            lowerArmLength: Number(L.lowerLen.toFixed(4))
        }
    });
}