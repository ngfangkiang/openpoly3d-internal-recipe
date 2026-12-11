// Asset: cybernetic_arm_display | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated bionic prosthetic arm mounted on a clinical telemetry pedestal with optional vitrine dome & scan ring.

export const meta = {
    id: 'cybernetic_arm_display',
    name: 'Cybernetic Arm Display',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'diagnostic_display', 'articulated_arm'],
    sceneTags: ['cybernetic', 'prosthetic', 'bionic', 'arm', 'display', 'sci-fi', 'lab', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_chrome', options: ['clinical_chrome', 'cyber_obsidian', 'prototype_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armPoseDeg: { type: 'number', group: 'proportion', default: 28, min: 10, max: 50, step: 5 },
        hasGlassDome: { type: 'boolean', group: 'structure', default: true },
        hasScanRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Chrome Vitrine', values: { colorway: 'clinical_chrome', accentColor: '', armPoseDeg: 28, hasGlassDome: true, hasScanRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Bench Prototype', values: { colorway: 'clinical_chrome', accentColor: '', armPoseDeg: 15, hasGlassDome: false, hasScanRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Prototype Amber', values: { colorway: 'prototype_amber', accentColor: '', armPoseDeg: 40, hasGlassDome: true, hasScanRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Telemetry Scan', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', armPoseDeg: 35, hasGlassDome: true, hasScanRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshielded Stealth Arm', values: { colorway: 'cyber_obsidian', accentColor: '#FF3B6B', armPoseDeg: 45, hasGlassDome: false, hasScanRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['neural_visor_stand', 'bionic_spine_case', 'holo_anatomy_console', 'cryo_implant_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_chrome', 'cyber_obsidian', 'prototype_amber'], 'clinical_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armPoseDeg = clamp(options.armPoseDeg, 10, 50, 28);
    const hasGlassDome = options.hasGlassDome !== undefined ? Boolean(options.hasGlassDome) : true;
    const hasScanRing = options.hasScanRing !== undefined ? Boolean(options.hasScanRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armPoseDeg, hasGlassDome, hasScanRing, nightMode, scale: S });

    const PALETTES = {
        clinical_chrome: { armor: '#E4EAF0', chassis: '#303742', plinth: '#232830', metal: '#B8C4D0', accentMetal: '#4C82D8', glow: '#00E5FF' },
        cyber_obsidian: { armor: '#2E3440', chassis: '#1C2028', plinth: '#181B22', metal: '#8F9AA8', accentMetal: '#C93B4B', glow: '#FF3B6B' },
        prototype_amber: { armor: '#D8CFC2', chassis: '#332E2A', plinth: '#24211E', metal: '#B4BCC4', accentMetal: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.024 * S,
        plinthW: 0.68 * S,
        plinthH: 0.19 * S,
        plinthD: 0.62 * S,
        deckW: 0.58 * S,
        deckH: 0.044 * S,
        deckD: 0.54 * S,
        deckTopY: 0.246 * S,
        mountY: 0.345 * S,
        mountZ: 0.015 * S,
        upperLen: 0.255 * S,
        forearmLen: 0.275 * S,
        palmH: 0.095 * S,
        rElbow: 0.044 * S,
        rWrist: 0.032 * S,
        rDome: 0.285 * S,
        domeH: 0.93 * S,
        rScan: 0.345 * S,
        scanY: 0.72 * S,
        upperTiltRad: -0.22,
        elbowFlexRad: (armPoseDeg * Math.PI) / 180
    });

    const matArmor = makeMat('mat_cyber_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matChassis = makeMat('mat_cyber_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.56, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matPlinth = makeMat('mat_cyber_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cyber_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccentMetal = makeMat('mat_cyber_accent_metal', 'metal_hardware', {
        color: pal.accentMetal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_cyber_glass', 'glass_clear', {
        color: '#9EDAF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cyber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cyber_armor) matByName.mat_cyber_armor.color.set(p.armor);
        if (matByName.mat_cyber_chassis) matByName.mat_cyber_chassis.color.set(p.chassis);
        if (matByName.mat_cyber_plinth) matByName.mat_cyber_plinth.color.set(p.plinth);
        if (matByName.mat_cyber_metal) matByName.mat_cyber_metal.color.set(p.metal);
        if (matByName.mat_cyber_accent_metal) matByName.mat_cyber_accent_metal.color.set(p.accentMetal);
        if (matByName.mat_cyber_glow) {
            matByName.mat_cyber_glow.color.set(g);
            setDayEmissive(matByName.mat_cyber_glow, g, 0.38);
            setNightEmissive(matByName.mat_cyber_glow, g, 1.55);
        }
    });

    // ---- 1. Pedestal Plinth, Feet, Telemetry Console (+Z) & Rear Service Bay (-Z) ----
    const plinthY = L.footH + L.plinthH * 0.5 - 0.008 * S;
    const plinth = markNamedPart(makeMesh(
        'display_plinth_body',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, plinthY, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`display_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.38), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const deck = markNamedPart(makeMesh(
        'display_plinth_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, roleProfile.smoothness),
        matChassis
    ));
    deck.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
    animGroup.add(deck);

    const consoleBezel = markNamedPart(makeMesh(
        'display_console_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.115 * S, 0.048 * S, 0.012 * S, 2, 2.55)),
        matMetal
    ));
    mountOnBounds(consoleBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matScreen = makeCanvasDecal('mat_cyber_console_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F2FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MK-IV BIONIC UNIT', 28, 56, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '24px monospace';
        ctx2d.fillText(`SYNC 99.4%  FLEX ${Math.round(armPoseDeg)}DEG`, 28, 96, w - 56);
        for (let i = 0; i < 8; i++) {
            const barH = 18 + ((i * 17) % 34);
            ctx2d.fillStyle = i < 6 ? glowHex : '#4C82D8';
            ctx2d.fillRect(28 + i * 56, h - 22 - barH, 42, barH);
        }
    }, {
        width: 512, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('display_console_screen', consoleBezel, matScreen, [0.27 * S, 0.082 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = markNamedPart(makeMesh(
        'display_rear_vent_panel',
        makeRecessedPanel(0.36 * S, 0.11 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matChassis
    ));
    rearVent.position.set(0, plinthY, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearVent);

    const portGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.028 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]], 10);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`display_rear_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(sx * 0.23 * S, plinthY, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(port);

        const cablePts = [
            [sx * 0.23 * S, plinthY, -L.plinthD * 0.5 - 0.012 * S],
            [sx * 0.25 * S, plinthY + 0.06 * S, -L.plinthD * 0.5 - 0.035 * S],
            [sx * 0.20 * S, L.deckTopY - 0.012 * S, -L.deckD * 0.44]
        ];
        animGroup.add(makeMesh(`display_rear_cable_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(cablePts, 0.011 * S, 10, 8), matChassis));
    }
    portGeo.dispose();

    // ---- 2. Deck Emitter Ring & Arm Mounting Pedestal ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deckTopY + 0.008 * S, L.mountZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterGeo = new THREE.TorusGeometry(0.195 * S, 0.010 * S, 8, 28);
    const emitterMesh = makeMesh('display_emitter_ring', emitterGeo, matGlow, false);
    emitterMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(emitterMesh);
    emitterGeo.dispose();

    const dockCollar = markNamedPart(makeMesh(
        'display_mount_collar',
        makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.125 * S, 0.032 * S],
            [0.095 * S, 0.062 * S], [0.088 * S, 0.112 * S], [0, 0.112 * S]
        ], 16),
        matMetal
    ));
    dockCollar.position.set(0, L.deckTopY - 0.012 * S, L.mountZ);
    animGroup.add(dockCollar);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.085 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const clampMesh = makeMesh(`display_dock_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matAccentMetal);
        clampMesh.position.set(sx * 0.092 * S, L.deckTopY + 0.068 * S, L.mountZ);
        clampMesh.rotation.z = sx * 0.14;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // ---- 3. Articulated Cybernetic Arm Chain (Shoulder -> Bicep -> Elbow -> Forearm -> Wrist -> Hand) ----
    const shoulderPivot = markNamedPart(mountPivotAtLocal('shoulder_pivot', animGroup, [0, L.mountY, L.mountZ], {
        role: 'arm_shoulder', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    }));
    const shoulderOffset = makeOffsetGroup(shoulderPivot, 'shoulder_offset', { rot: [L.upperTiltRad, 0, 0], pos: [0, 0, 0] });

    const shoulderHub = makeMesh(
        'arm_shoulder_hub',
        makeLatheProfile([
            [0, -0.025 * S], [0.068 * S, -0.025 * S], [0.072 * S, 0.015 * S],
            [0.056 * S, 0.048 * S], [0, 0.048 * S]
        ], 14),
        matChassis
    );
    shoulderOffset.add(shoulderHub);

    const bicepChassis = makeMesh(
        'arm_bicep_chassis',
        makeLatheProfile([
            [0, 0.02 * S], [0.044 * S, 0.02 * S], [0.048 * S, L.upperLen * 0.5],
            [0.040 * S, L.upperLen - 0.015 * S], [0, L.upperLen - 0.015 * S]
        ], 12),
        matChassis
    );
    shoulderOffset.add(bicepChassis);

    const bicepFront = markNamedPart(makeMesh(
        'arm_bicep_armor_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.upperLen * 0.68, 0.044 * S, 0.014 * S, 2, 2.45, 0.92)),
        matArmor
    ));
    bicepFront.position.set(0, L.upperLen * 0.48, 0.034 * S);

    const bicepRear = makeMesh(
        'arm_bicep_armor_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.upperLen * 0.64, 0.040 * S, 0.013 * S, 2, 2.45, 0.90)),
        matArmor
    );
    bicepRear.position.set(0, L.upperLen * 0.48, -0.032 * S);
    shoulderOffset.add(bicepFront, bicepRear);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `arm_bicep_piston_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.048 * S, 0.035 * S, 0],
            [sx * 0.044 * S, L.upperLen - 0.018 * S, 0],
            [0.011 * S, 0.008 * S],
            matMetal,
            { embed: 0.012 * S, radialSeg: 8, parent: shoulderOffset }
        );
    }

    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', shoulderOffset, [0, L.upperLen, 0], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 65] }
    }));

    const elbowDrum = makeMesh(
        'arm_elbow_drum',
        makeLatheProfile([
            [0, -0.052 * S], [L.rElbow, -0.052 * S], [L.rElbow * 1.04, 0],
            [L.rElbow, 0.052 * S], [0, 0.052 * S]
        ], 14),
        matMetal
    );
    elbowDrum.rotation.z = Math.PI * 0.5;
    elbowPivot.add(elbowDrum);

    const elbowCapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.016 * S], [0, 0.016 * S]], 12);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`arm_elbow_cap_${sx > 0 ? 'l' : 'r'}`, elbowCapGeo, matAccentMetal);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sx * 0.048 * S, 0, 0);
        elbowPivot.add(cap);
    }
    elbowCapGeo.dispose();

    const elbowRingGeo = new THREE.TorusGeometry(L.rElbow * 0.72, 0.005 * S, 6, 18);
    for (const sx of [-1, 1]) {
        const eRing = makeMesh(`arm_elbow_glow_${sx > 0 ? 'l' : 'r'}`, elbowRingGeo, matGlow, false);
        eRing.rotation.y = Math.PI * 0.5;
        eRing.position.set(sx * 0.056 * S, 0, 0);
        elbowPivot.add(eRing);
    }
    elbowRingGeo.dispose();

    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [L.elbowFlexRad, 0, 0], pos: [0, 0, 0] });

    const forearmChassis = makeMesh(
        'arm_forearm_chassis',
        makeLatheProfile([
            [0, 0.01 * S], [0.042 * S, 0.01 * S], [0.040 * S, L.forearmLen * 0.45],
            [0.030 * S, L.forearmLen - 0.01 * S], [0, L.forearmLen - 0.01 * S]
        ], 12),
        matChassis
    );
    elbowOffset.add(forearmChassis);

    const forearmFront = markNamedPart(makeMesh(
        'arm_forearm_armor_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.forearmLen * 0.72, 0.038 * S, 0.012 * S, 2, 2.5, 0.78)),
        matArmor
    ));
    forearmFront.position.set(0, L.forearmLen * 0.48, 0.029 * S);

    const forearmRear = makeMesh(
        'arm_forearm_armor_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.forearmLen * 0.74, 0.036 * S, 0.012 * S, 2, 2.5, 0.76)),
        matArmor
    );
    forearmRear.position.set(0, L.forearmLen * 0.48, -0.028 * S);
    elbowOffset.add(forearmFront, forearmRear);

    const ledGeo = makeRoundedBox(0.008 * S, L.forearmLen * 0.46, 0.012 * S, 0.002 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const conduitPts = [
            [sx * 0.044 * S, 0.025 * S, 0],
            [sx * 0.046 * S, L.forearmLen * 0.45, 0.008 * S],
            [sx * 0.033 * S, L.forearmLen - 0.02 * S, 0]
        ];
        elbowOffset.add(makeMesh(`arm_forearm_conduit_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(conduitPts, 0.007 * S, 8, 6), matMetal));

        const led = makeMesh(`arm_forearm_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * 0.038 * S, L.forearmLen * 0.48, 0.014 * S);
        elbowOffset.add(led);
    }
    ledGeo.dispose();

    // ---- 4. Wrist & Articulated Bionic Hand ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'arm_wrist', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-45, 45], y: [-75, 75], z: [-25, 25] }
    }));

    const wristCollar = makeMesh(
        'arm_wrist_collar',
        makeLatheProfile([
            [0, -0.015 * S], [L.rWrist, -0.015 * S], [L.rWrist * 1.06, 0.006 * S],
            [L.rWrist * 0.94, 0.026 * S], [0, 0.026 * S]
        ], 12),
        matMetal
    );
    wristPivot.add(wristCollar);

    const palm = markNamedPart(makeMesh(
        'arm_palm_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.palmH, 0.034 * S, 0.010 * S, 2, 2.45, 1.08)),
        matChassis
    ));
    palm.position.set(0, 0.020 * S + L.palmH * 0.5, 0);

    const palmArmor = makeMesh(
        'arm_palm_armor_back',
        bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.palmH * 0.78, 0.018 * S, 0.006 * S, 2, 2.5)),
        matArmor
    );
    palmArmor.position.set(0, 0.022 * S + L.palmH * 0.5, -0.015 * S);

    const palmCore = makeMesh(
        'arm_palm_core_emissive',
        makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.008 * S], [0, 0.008 * S]], 12),
        matGlow,
        false
    );
    palmCore.rotation.x = Math.PI * 0.5;
    palmCore.position.set(0, 0.024 * S + L.palmH * 0.5, 0.014 * S);
    wristPivot.add(palm, palmArmor, palmCore);

    const fingerSpecs = [
        { name: 'index', x: 0.031 * S, len1: 0.038 * S, len2: 0.032 * S, splayZ: -0.10, curl1: 0.20, curl2: 0.34 },
        { name: 'middle', x: 0.010 * S, len1: 0.043 * S, len2: 0.035 * S, splayZ: -0.02, curl1: 0.24, curl2: 0.38 },
        { name: 'ring', x: -0.011 * S, len1: 0.040 * S, len2: 0.033 * S, splayZ: 0.05, curl1: 0.28, curl2: 0.42 },
        { name: 'pinky', x: -0.031 * S, len1: 0.033 * S, len2: 0.027 * S, splayZ: 0.13, curl1: 0.32, curl2: 0.46 }
    ];
    const knuckleBaseY = 0.020 * S + L.palmH - 0.004 * S;
    for (const f of fingerSpecs) {
        const fBase = new THREE.Group();
        fBase.name = `arm_finger_${f.name}_base`;
        fBase.position.set(f.x, knuckleBaseY, 0);
        fBase.rotation.set(f.curl1, 0, f.splayZ);
        wristPivot.add(fBase);

        const seg1 = makeMesh(`arm_finger_${f.name}_prox`, makeRoundedBox(0.015 * S, f.len1, 0.016 * S, 0.004 * S, 1, 2.4), matArmor);
        seg1.position.set(0, f.len1 * 0.5, 0);
        fBase.add(seg1);

        const fTip = new THREE.Group();
        fTip.name = `arm_finger_${f.name}_tip_grp`;
        fTip.position.set(0, f.len1 - 0.003 * S, 0);
        fTip.rotation.set(f.curl2, 0, 0);
        fBase.add(fTip);

        const seg2 = makeMesh(`arm_finger_${f.name}_dist`, makeRoundedBox(0.013 * S, f.len2, 0.014 * S, 0.004 * S, 1, 2.4, 0.85), matMetal);
        seg2.position.set(0, f.len2 * 0.5, 0);
        fTip.add(seg2);
    }

    const thumbBase = new THREE.Group();
    thumbBase.name = 'arm_thumb_base';
    thumbBase.position.set(0.042 * S, 0.052 * S, 0.008 * S);
    thumbBase.rotation.set(0.28, -0.35, -0.58);
    wristPivot.add(thumbBase);

    const thumbProx = makeMesh('arm_thumb_prox', makeRoundedBox(0.017 * S, 0.036 * S, 0.017 * S, 0.005 * S, 1, 2.4), matArmor);
    thumbProx.position.set(0, 0.018 * S, 0);
    thumbBase.add(thumbProx);

    const thumbTip = new THREE.Group();
    thumbTip.name = 'arm_thumb_tip_grp';
    thumbTip.position.set(0, 0.033 * S, 0);
    thumbTip.rotation.set(0.32, 0, 0.12);
    thumbBase.add(thumbTip);

    const thumbDist = makeMesh('arm_thumb_dist', makeRoundedBox(0.015 * S, 0.030 * S, 0.015 * S, 0.004 * S, 1, 2.4, 0.84), matMetal);
    thumbDist.position.set(0, 0.015 * S, 0);
    thumbTip.add(thumbDist);

    // ---- 5. Optional Protective Glass Vitrine Dome (`hasGlassDome`) ----
    if (hasGlassDome) {
        const domeBaseRing = markNamedPart(makeMesh(
            'display_vitrine_base_ring',
            makeLatheProfile([
                [0, 0], [L.rDome + 0.018 * S, 0], [L.rDome + 0.016 * S, 0.026 * S],
                [L.rDome - 0.012 * S, 0.026 * S], [L.rDome - 0.014 * S, 0.010 * S], [0, 0.010 * S]
            ], 24),
            matMetal
        ));
        domeBaseRing.position.set(0, L.deckTopY - 0.006 * S, L.mountZ);
        animGroup.add(domeBaseRing);

        const domeProfile = [[0, 0], [L.rDome, 0], [L.rDome, L.domeH * 0.72]];
        const domeSteps = 8;
        for (let i = 1; i <= domeSteps; i++) {
            const a = (i / domeSteps) * (Math.PI * 0.5);
            domeProfile.push([Math.cos(a) * L.rDome, L.domeH * 0.72 + Math.sin(a) * (L.domeH * 0.28)]);
        }
        domeProfile.push([0, L.domeH]);
        const domeMesh = markNamedPart(makeMesh('display_vitrine_glass', makeLatheProfile(domeProfile, 24), matGlass, false));
        domeMesh.position.set(0, L.deckTopY + 0.006 * S, L.mountZ);
        animGroup.add(domeMesh);

        const crownCap = makeMesh(
            'display_vitrine_crown_cap',
            makeLatheProfile([
                [0, -0.012 * S], [0.095 * S, -0.012 * S], [0.082 * S, 0.018 * S],
                [0.056 * S, 0.028 * S], [0, 0.028 * S]
            ], 16),
            matMetal
        );
        crownCap.position.set(0, L.deckTopY + L.domeH, L.mountZ);
        animGroup.add(crownCap);

        const crownGlowGeo = new THREE.TorusGeometry(0.068 * S, 0.006 * S, 6, 18);
        const crownGlow = makeMesh('display_vitrine_crown_glow', crownGlowGeo, matGlow, false);
        crownGlow.rotation.x = Math.PI * 0.5;
        crownGlow.position.set(0, L.deckTopY + L.domeH + 0.014 * S, L.mountZ);
        animGroup.add(crownGlow);
        crownGlowGeo.dispose();

        for (const sx of [-1, 1]) {
            const ribPts = [
                [sx * (L.rDome + 0.014 * S), L.deckTopY + 0.012 * S, L.mountZ],
                [sx * (L.rDome + 0.018 * S), L.deckTopY + L.domeH * 0.42, L.mountZ],
                [sx * (L.rDome * 0.94), L.deckTopY + L.domeH * 0.76, L.mountZ],
                [sx * 0.072 * S, L.deckTopY + L.domeH + 0.006 * S, L.mountZ]
            ];
            animGroup.add(makeMesh(
                `display_vitrine_rib_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube(ribPts, 0.011 * S, 14, 8, { profile: 'strap', widthHint: [0, 0, 1] }),
                matAccentMetal
            ));
        }
    }

    // ---- 6. Optional Orbiting Diagnostic Scan Ring (`hasScanRing`) ----
    if (hasScanRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.scanY, L.mountZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
        }));
        const scanGroup = makeOffsetGroup(ringPivot, 'scan_ring_tilt_offset', { rot: [0.22, 0, 0.14], pos: [0, 0, 0] });

        const ringGeo = new THREE.TorusGeometry(L.rScan, 0.012 * S, 8, 28);
        const ringMesh = makeMesh('display_scan_ring', ringGeo, matMetal);
        ringMesh.rotation.x = Math.PI * 0.5;
        scanGroup.add(ringMesh);
        ringGeo.dispose();

        const innerGlowGeo = new THREE.TorusGeometry(L.rScan - 0.014 * S, 0.0045 * S, 6, 28);
        const innerGlow = makeMesh('display_scan_beam_arc', innerGlowGeo, matGlow, false);
        innerGlow.rotation.x = Math.PI * 0.5;
        scanGroup.add(innerGlow);
        innerGlowGeo.dispose();

        const podGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const pod = makeMesh(`display_scan_node_${sx > 0 ? 'l' : 'r'}`, podGeo, matAccentMetal);
            pod.position.set(sx * L.rScan, 0, 0);
            scanGroup.add(pod);
        }
        podGeo.dispose();
    }

    // ---- 7. Sockets, Colliders & Finalize ----
    const topAnchorY = hasGlassDome ? L.deckTopY + L.domeH + 0.12 * S : L.deckTopY + 0.92 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, L.mountZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cybernetic_arm_display', type: 'box', parentNode: animGroup, layer: 'prop' });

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