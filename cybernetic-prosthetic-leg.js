// Asset: cybernetic_prosthetic_leg | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Articulated cybernetic prosthetic leg with polycentric knee, coupled hydraulic actuator, carbon leaf-spring, and clinical display plinth.

export const meta = {
    id: 'cybernetic_prosthetic_leg',
    name: 'Cybernetic Prosthetic Leg',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'articulated_prosthetic'],
    sceneTags: ['cybernetic', 'prosthetic', 'leg', 'bionic', 'scifi', 'medical', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_titanium', options: ['clinical_titanium', 'stealth_carbon', 'cyber_gold'] },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        kneeFlex: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.6, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Titanium MK-IV', values: { colorway: 'clinical_titanium', armorBulk: 1.0, hasPedestal: true, hasArmorShroud: true, kneeFlex: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Endoskeleton', values: { colorway: 'stealth_carbon', armorBulk: 0.85, hasPedestal: false, hasArmorShroud: false, kneeFlex: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Cyber Gold', values: { colorway: 'cyber_gold', armorBulk: 1.2, hasPedestal: true, hasArmorShroud: true, kneeFlex: 0.0, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Stealth Flex', values: { colorway: 'stealth_carbon', armorBulk: 1.05, hasPedestal: true, hasArmorShroud: true, kneeFlex: 0.3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Frame Flex', values: { colorway: 'clinical_titanium', armorBulk: 0.95, hasPedestal: true, hasArmorShroud: false, kneeFlex: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cybernetic_prosthetic_arm', 'bionic_diagnostics_console', 'exoskeleton_spine_rig', 'neural_interface_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeFaceted,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_titanium', 'stealth_carbon', 'cyber_gold'], 'clinical_titanium');
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const kneeFlex = clamp(options.kneeFlex, 0.0, 0.6, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, armorBulk, hasPedestal, hasArmorShroud, kneeFlex, nightMode, scale: S });

    const PALETTES = {
        clinical_titanium: { shell: '#E4EAF0', frame: '#3A414A', chrome: '#C6D2DE', carbon: '#2B313B', plinth: '#252B34', glow: '#00E5FF' },
        stealth_carbon: { shell: '#363C46', frame: '#232830', chrome: '#9AA6B4', carbon: '#1F242C', plinth: '#1E222A', glow: '#FF3B6B' },
        cyber_gold: { shell: '#D4A24C', frame: '#323740', chrome: '#E2C98A', carbon: '#292D36', plinth: '#262320', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_titanium;

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });
    const kneeRad = kneeFlex * 0.72;
    const plinthH = hasPedestal ? 0.125 * S : 0;
    const footH = 0.095 * S;
    const shinLen = 0.41 * S;
    const thighLen = 0.38 * S;
    const kneeY = plinthH + footH + shinLen * Math.cos(kneeRad);
    const ankleZ = -shinLen * Math.sin(kneeRad);

    const L = strictLayout({
        S,
        armorBulk,
        kneeRad,
        plinthW: 0.46 * S,
        plinthH,
        plinthD: 0.48 * S,
        footH,
        footW: 0.106 * S,
        footLen: 0.265 * S,
        shinLen,
        thighLen,
        kneeY,
        ankleZ,
        rKnee: 0.056 * S,
        rPylon: 0.024 * S,
        rThighTop: 0.088 * S * armorBulk,
        rThighBot: 0.064 * S * armorBulk,
        rAnkle: 0.036 * S
    });

    const matShell = makeMat('mat_leg_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.58, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_leg_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matChrome = makeMat('mat_leg_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCarbon = makeMat('mat_leg_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.54, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_leg_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_leg_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.82, metalness: 0.05, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_leg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_leg_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_titanium;
        if (matByName.mat_leg_shell) matByName.mat_leg_shell.color.set(p.shell);
        if (matByName.mat_leg_frame) matByName.mat_leg_frame.color.set(p.frame);
        if (matByName.mat_leg_chrome) matByName.mat_leg_chrome.color.set(p.chrome);
        if (matByName.mat_leg_carbon) matByName.mat_leg_carbon.color.set(p.carbon);
        if (matByName.mat_leg_plinth) matByName.mat_leg_plinth.color.set(p.plinth);
        if (matByName.mat_leg_glow) {
            matByName.mat_leg_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_leg_glow, p.glow, 0.32);
            setNightEmissive(matByName.mat_leg_glow, p.glow, 1.45);
        }
    });

    // 1. Display Plinth (Optional Structure)
    const plinthCenterZ = L.ankleZ + 0.042 * S;
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('prosthetic_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, plinthCenterZ);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.075 * S, 0.022 * S, 0.075 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
                pad.position.set(sx * (L.plinthW * 0.39), 0.011 * S, plinthCenterZ + sz * (L.plinthD * 0.39));
                animGroup.add(pad);
            }
        }
        footGeo.dispose();

        const dockPad = makeMesh('plinth_dock_pad', makeRecessedPanel(L.plinthW * 0.72, 0.024 * S, L.plinthD * 0.72, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
        dockPad.position.set(0, L.plinthH - 0.004 * S, plinthCenterZ);
        animGroup.add(dockPad);

        const glowRing = makeMesh('plinth_charge_ring', makeRoundedBox(L.plinthW * 0.58, 0.008 * S, L.plinthD * 0.58, 0.003 * S, 2, 2.5), matGlow, false);
        glowRing.position.set(0, L.plinthH + 0.002 * S, plinthCenterZ);
        animGroup.add(glowRing);

        const rearPort = makeMesh('plinth_rear_charge_bay', makeRecessedPanel(0.16 * S, 0.056 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
        rearPort.position.set(0, L.plinthH * 0.52, plinthCenterZ - L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearPort);

        const plaqueBezel = markNamedPart(makeMesh('plinth_plaque_bezel', makeRoundedBox(0.26 * S, 0.072 * S, 0.032 * S, 0.010 * S, 2, 2.6), matFrame));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_leg_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glow;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('BIONIC-LEG MK.IV', 28, 68, w - 56);
            ctx2d.fillStyle = pal.glow;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('NEURAL ACTUATOR // 48V', 28, 122, w - 56);
        }, { width: 512, height: 160, transparent: false, dayEmissive: pal.glow, dayEmissiveIntensity: 0.25, nightEmissive: pal.glow, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('plinth_plaque_screen', plaqueBezel, matPlaque, [0.22 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        addCollider({ name: 'col_plinth', type: 'box', parentNode: animGroup, center: [0, L.plinthH * 0.5, plinthCenterZ], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'prop' });
    }

    // 2. Thigh Residual-Limb Socket & Femoral Endoskeleton (on animGroup above kneeY)
    const thighSocketGeo = makeLatheProfile([
        [0, 0],
        [L.rThighBot * 0.72, 0],
        [L.rThighBot * 0.94, 0.025 * S],
        [L.rThighBot * 1.02, 0.08 * S],
        [L.rThighTop * 0.96, 0.16 * S],
        [L.rThighTop * 1.05, 0.21 * S],
        [L.rThighTop * 0.95, 0.225 * S],
        [0, 0.225 * S]
    ], 24, [0.96, 1.0, 1.04]);
    const thighSocket = markNamedPart(makeMesh('thigh_socket_cup', thighSocketGeo, matCarbon));
    thighSocket.position.set(0, L.kneeY + L.thighLen - 0.225 * S, 0);
    animGroup.add(thighSocket);

    const thighLinerGeo = makeLatheProfile([
        [0, 0],
        [L.rThighTop * 0.88, 0],
        [L.rThighTop * 0.96, 0.026 * S],
        [L.rThighTop * 0.82, 0.036 * S],
        [0, 0.032 * S]
    ], 22, [0.96, 1.0, 1.04]);
    const thighLiner = makeMesh('thigh_socket_liner', thighLinerGeo, matRubber);
    thighLiner.position.set(0, L.kneeY + L.thighLen - 0.014 * S, 0);
    animGroup.add(thighLiner);

    const thighRimCollar = makeMesh('thigh_rim_collar', makeRoundedBox(L.rThighTop * 2.08, 0.026 * S, L.rThighTop * 2.16, 0.012 * S, 2, 2.5), matFrame);
    thighRimCollar.position.set(0, L.kneeY + L.thighLen - 0.032 * S, 0);
    animGroup.add(thighRimCollar);

    const thighPylonGeo = makeLatheProfile([
        [0, 0],
        [L.rPylon * 1.25, 0],
        [L.rPylon * 1.05, 0.03 * S],
        [L.rPylon * 0.95, 0.16 * S],
        [L.rPylon * 1.35, 0.21 * S],
        [0, 0.21 * S]
    ], 16);
    const thighPylon = markNamedPart(makeMesh('femoral_pylon_core', thighPylonGeo, matFrame));
    thighPylon.position.set(0, L.kneeY + 0.01 * S, 0);
    animGroup.add(thighPylon);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`femoral_strut_${tag}`, [sx * 0.048 * S, L.kneeY + 0.02 * S, 0.012 * S], [sx * 0.056 * S, L.kneeY + 0.19 * S, 0.018 * S], [0.011 * S, 0.012 * S], matChrome, { embed: 0.015 * S, parent: animGroup });
        const kneeCheek = makeMesh(`knee_upper_clevis_${tag}`, makeRoundedBox(0.024 * S, 0.105 * S, 0.092 * S, 0.008 * S, 2, 2.5), matFrame);
        kneeCheek.position.set(sx * 0.052 * S, L.kneeY + 0.022 * S, 0);
        animGroup.add(kneeCheek);
    }

    const thighTelemetryBay = makeMesh('thigh_neural_bay', makeRecessedPanel(0.072 * S, 0.115 * S, 0.026 * S, 0.012 * S, 0.012 * S, 0.004 * S), matFrame);
    thighTelemetryBay.position.set(0, L.kneeY + 0.24 * S, L.rThighBot * 1.04 + 0.004 * S);
    const thighStatusBar = makeMesh('thigh_neural_led', makeRoundedBox(0.036 * S, 0.068 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlow, false);
    thighStatusBar.position.set(0, L.kneeY + 0.24 * S, L.rThighBot * 1.04 + 0.013 * S);
    animGroup.add(thighTelemetryBay, thighStatusBar);

    const thighRearVent = makeMesh('thigh_rear_vent', makeRecessedPanel(0.068 * S, 0.10 * S, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
    thighRearVent.position.set(0, L.kneeY + 0.23 * S, -(L.rThighBot * 1.04 + 0.004 * S));
    animGroup.add(thighRearVent);

    // Asymmetric Outer-Thigh Diagnostics Pod (+X) & Magnetic Clasp
    const diagPod = markNamedPart(makeMesh('thigh_diag_pod', makeRoundedBox(0.036 * S, 0.115 * S, 0.076 * S, 0.010 * S, 2, 2.5), matShell));
    diagPod.position.set(L.rThighTop * 0.96 + 0.012 * S, L.kneeY + 0.26 * S, -0.008 * S);
    const diagLed = makeMesh('thigh_diag_led', makeRoundedBox(0.010 * S, 0.044 * S, 0.014 * S, 0.003 * S, 2, 2.4), matGlow, false);
    diagLed.position.set(L.rThighTop * 0.96 + 0.028 * S, L.kneeY + 0.26 * S, 0.016 * S);
    animGroup.add(diagPod, diagLed);

    if (hasArmorShroud) {
        const thighFrontArmor = markNamedPart(makeMesh('thigh_armor_front', makeRoundedBox(L.rThighTop * 1.56, 0.185 * S, 0.046 * S, 0.016 * S, 2, 2.5, 1.12), matShell));
        thighFrontArmor.position.set(0, L.kneeY + 0.175 * S, L.rThighBot * 0.88);
        const thighBackArmor = makeMesh('thigh_armor_back', makeRoundedBox(L.rThighTop * 1.44, 0.165 * S, 0.042 * S, 0.015 * S, 2, 2.5, 1.10), matShell);
        thighBackArmor.position.set(0, L.kneeY + 0.185 * S, -L.rThighBot * 0.84);
        animGroup.add(thighFrontArmor, thighBackArmor);
    }

    // 3. Polycentric Knee Pivot & Spinning Actuator Core
    const kneePivot = markNamedPart(mountPivotAtLocal('knee_pivot', animGroup, [0, L.kneeY, 0], {
        role: 'knee_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 125] }
    }));

    const kneeDrumGeo = makeLatheProfile([
        [0, -0.072 * S],
        [L.rKnee * 0.82, -0.072 * S],
        [L.rKnee * 1.02, -0.056 * S],
        [L.rKnee * 1.02, 0.056 * S],
        [L.rKnee * 0.82, 0.072 * S],
        [0, 0.072 * S]
    ], 22);
    const kneeDrum = markNamedPart(makeMesh('knee_servo_drum', kneeDrumGeo, matFrame));
    kneeDrum.rotation.z = -Math.PI * 0.5;
    kneePivot.add(kneeDrum);

    const kneeRingGeo = new THREE.TorusGeometry(L.rKnee * 0.94, 0.008 * S, 8, 22);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`knee_bearing_ring_${sx > 0 ? 'l' : 'r'}`, kneeRingGeo, matChrome);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sx * 0.068 * S, 0, 0);
        kneePivot.add(ring);
    }
    kneeRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', kneePivot, [0.074 * S, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'], idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRotor = makeMesh('knee_core_rotor', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGlow, false);
    coreRotor.scale.set(0.55, 1.0, 1.0);
    corePivot.add(coreRotor);

    const kneeLensGeo = new THREE.CylinderGeometry(L.rKnee * 0.72, L.rKnee * 0.72, 0.012 * S, 20);
    const kneeLens = makeMesh('knee_core_glass', kneeLensGeo, matGlass, false);
    kneeLens.rotation.z = -Math.PI * 0.5;
    kneeLens.position.set(0.080 * S, 0, 0);
    kneePivot.add(kneeLens);

    const dialCapGeo = new THREE.CylinderGeometry(L.rKnee * 0.74, L.rKnee * 0.78, 0.016 * S, 20);
    const dialCap = makeMesh('knee_encoder_cap', dialCapGeo, matFrame);
    dialCap.rotation.z = Math.PI * 0.5;
    dialCap.position.set(-0.074 * S, 0, 0);
    kneePivot.add(dialCap);

    const matKneeDial = makeCanvasDecal('mat_knee_encoder_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.glow;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C6D2DE';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('125°', w * 0.5, h * 0.55, w * 0.45);
    }, { size: 256, clipCircle: true, dayEmissive: pal.glow, dayEmissiveIntensity: 0.22, nightEmissive: pal.glow, nightEmissiveIntensity: 1.10, nightUseAccent: true });
    mountSurfaceDecal('knee_encoder_dial', dialCap, matKneeDial, [L.rKnee * 1.32, L.rKnee * 1.32], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: kneePivot });

    // 4. Shin Assembly (inside knee_flex_offset so knee_pivot stays zeroed)
    const kneeFlexOffset = makeOffsetGroup(kneePivot, 'knee_flex_offset', { rot: [L.kneeRad, 0, 0] });

    const patellaGuard = markNamedPart(makeMesh('knee_patella_guard', makeRoundedBox(0.088 * S * armorBulk, 0.098 * S, 0.038 * S, 0.015 * S, 2, 2.5, 0.88), matShell));
    patellaGuard.position.set(0, 0.008 * S, L.rKnee + 0.016 * S);
    const patellaPad = makeMesh('knee_patella_bumper', makeRoundedBox(0.056 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.4), matRubber);
    patellaPad.position.set(0, 0.008 * S, L.rKnee + 0.036 * S);
    kneeFlexOffset.add(patellaGuard, patellaPad);

    const shinPylonGeo = makeLatheProfile([
        [0, -L.shinLen + 0.01 * S],
        [L.rPylon * 1.10, -L.shinLen + 0.01 * S],
        [L.rPylon * 0.85, -L.shinLen + 0.06 * S],
        [L.rPylon * 0.92, -0.14 * S],
        [L.rPylon * 1.25, -0.04 * S],
        [0, -0.04 * S]
    ], 16);
    const shinPylon = markNamedPart(makeMesh('tibial_pylon_core', shinPylonGeo, matFrame));
    kneeFlexOffset.add(shinPylon);

    // Dual Anterior Tibial Truss Struts & Lateral Micro-Dampers
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`tibial_front_strut_${tag}`, [sx * 0.044 * S, -0.03 * S, 0.022 * S], [sx * 0.032 * S, -L.shinLen + 0.025 * S, 0.018 * S], [0.010 * S, 0.009 * S], matChrome, { embed: 0.015 * S, parent: kneeFlexOffset });
        makeStrutBetween(`ankle_side_damper_${tag}`, [sx * 0.046 * S, -0.22 * S, -0.012 * S], [sx * 0.038 * S, -L.shinLen + 0.018 * S, -0.008 * S], [0.009 * S, 0.007 * S], matChrome, { embed: 0.012 * S, parent: kneeFlexOffset });
    }

    // Carbon-Fiber Posterior Calf Leaf-Spring
    const calfSpringGeo = makeTaperedTube([
        [0, -0.055 * S, -0.032 * S],
        [0, -0.14 * S, -0.082 * S],
        [0, -0.26 * S, -0.076 * S],
        [0, -L.shinLen + 0.025 * S, -0.026 * S]
    ], [0.026 * S, 0.032 * S, 0.028 * S, 0.022 * S], 18, 10, { profile: 'strap', aspect: 0.36, widthHint: [1, 0, 0] });
    const calfSpring = markNamedPart(makeMesh('calf_carbon_spring', calfSpringGeo, matCarbon));
    kneeFlexOffset.add(calfSpring);

    const shinCollar = makeMesh('shin_mid_collar', makeRoundedBox(0.098 * S * armorBulk, 0.046 * S, 0.118 * S, 0.014 * S, 2, 2.5), matFrame);
    shinCollar.position.set(0, -0.19 * S, -0.010 * S);
    const shinRearFin = makeMesh('shin_rear_cooler', makeRecessedPanel(0.054 * S, 0.088 * S, 0.024 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
    shinRearFin.position.set(0, -0.19 * S, -0.068 * S);
    kneeFlexOffset.add(shinCollar, shinRearFin);

    if (hasArmorShroud) {
        const shinGreave = markNamedPart(makeMesh('shin_armor_greave', makeRoundedBox(0.094 * S * armorBulk, 0.255 * S, 0.042 * S, 0.015 * S, 2, 2.5, 1.18), matShell));
        shinGreave.position.set(0, -0.205 * S, 0.042 * S);
        const shinAccentStrip = makeMesh('shin_accent_led', makeRoundedBox(0.014 * S, 0.145 * S, 0.008 * S, 0.003 * S, 2, 2.4), matGlow, false);
        shinAccentStrip.position.set(0, -0.205 * S, 0.064 * S);
        kneeFlexOffset.add(shinGreave, shinAccentStrip);

        for (const sx of [-1, 1]) {
            const sideShell = makeMesh(`calf_fairing_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S * armorBulk, 0.21 * S, 0.086 * S, 0.010 * S, 2, 2.5, 1.12), matShell);
            sideShell.position.set(sx * (0.052 * S * armorBulk), -0.185 * S, -0.014 * S);
            kneeFlexOffset.add(sideShell);
        }
    }

    // Coupled Rear Hydraulic Actuator spanning animGroup (thigh) -> kneeFlexOffset (shin)
    const thighPistonAnchor = makeMesh('thigh_piston_bracket', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.4), matFrame);
    thighPistonAnchor.position.set(0, L.kneeY + 0.18 * S, -0.062 * S);
    animGroup.add(thighPistonAnchor);

    const shinPistonAnchor = makeMesh('shin_piston_bracket', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.4), matFrame);
    shinPistonAnchor.position.set(0, -0.175 * S, -0.066 * S);
    kneeFlexOffset.add(shinPistonAnchor);

    buildTelescopingPiston('knee_hydraulic_piston', animGroup, [0, L.kneeY + 0.18 * S, -0.068 * S], kneeFlexOffset, [0, -0.175 * S, -0.072 * S], [0.014 * S, 0.008 * S], { cylinder: matFrame, rod: matChrome }, { embed: 0.012 * S, maxStrokeRatio: 1.5 });

    // 5. Articulated Ankle Pivot & Split-Toe Prosthetic Foot
    const anklePivot = markNamedPart(mountPivotAtLocal('ankle_pivot', kneeFlexOffset, [0, -L.shinLen, 0], {
        role: 'ankle_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
    }));
    const ankleLevelOffset = makeOffsetGroup(anklePivot, 'ankle_level_offset', { rot: [-L.kneeRad, 0, 0] });

    const ankleDrumGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rAnkle * 0.82, -0.048 * S],
        [L.rAnkle, -0.036 * S],
        [L.rAnkle, 0.036 * S],
        [L.rAnkle * 0.82, 0.048 * S],
        [0, 0.048 * S]
    ], 18);
    const ankleDrum = markNamedPart(makeMesh('ankle_joint_drum', ankleDrumGeo, matFrame));
    ankleDrum.rotation.z = -Math.PI * 0.5;
    ankleLevelOffset.add(ankleDrum);

    const footKeelGeo = makeTaperedTube([
        [0, -0.012 * S, -0.042 * S],
        [0, -0.048 * S, 0.010 * S],
        [0, -0.072 * S, 0.088 * S],
        [0, -0.074 * S, 0.172 * S]
    ], [0.030 * S, 0.034 * S, 0.038 * S, 0.032 * S], 16, 10, { profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0] });
    const footKeel = markNamedPart(makeMesh('foot_carbon_keel', footKeelGeo, matCarbon));
    ankleLevelOffset.add(footKeel);

    const footInstep = makeMesh('foot_instep_bridge', makeRoundedBox(L.footW * 0.84, 0.048 * S, 0.115 * S, 0.014 * S, 2, 2.5, 0.88), matShell);
    footInstep.position.set(0, -0.044 * S, 0.042 * S);
    const heelDamper = makeMesh('foot_heel_damper', makeRoundedBox(L.footW * 0.78, 0.056 * S, 0.082 * S, 0.014 * S, 2, 2.5), matRubber);
    heelDamper.position.set(0, -L.footH + 0.028 * S, -0.032 * S);
    const heelCoil = makeMesh('foot_heel_coil', makeRoundedBox(0.032 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.4), matChrome);
    heelCoil.position.set(0, -0.036 * S, -0.038 * S);
    ankleLevelOffset.add(footInstep, heelDamper, heelCoil);

    const forefootShell = markNamedPart(makeMesh('foot_forefoot_shell', makeRoundedBox(L.footW, 0.038 * S, 0.125 * S, 0.014 * S, 2, 2.5, 0.86), matShell));
    forefootShell.position.set(0, -L.footH + 0.034 * S, 0.115 * S);
    const footSole = makeMesh('foot_rubber_outsole', makeRoundedBox(L.footW * 0.96, 0.020 * S, L.footLen, 0.008 * S, 2, 2.4), matRubber);
    footSole.position.set(0, -L.footH + 0.010 * S, 0.056 * S);
    ankleLevelOffset.add(forefootShell, footSole);

    for (const sx of [-1, 1]) {
        const toePad = makeMesh(`foot_toe_pad_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.footW * 0.44, 0.026 * S, 0.052 * S, 0.009 * S, 2, 2.5), matFrame);
        toePad.position.set(sx * L.footW * 0.25, -L.footH + 0.024 * S, 0.168 * S);
        ankleLevelOffset.add(toePad);
    }

    // 6. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.kneeY + L.thighLen + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('thigh_attach', animGroup, [0, L.kneeY + L.thighLen, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({ name: 'col_leg_thigh', type: 'capsule', parentNode: animGroup, center: [0, L.kneeY + L.thighLen * 0.5, 0], radius: L.rThighTop * 1.05, height: L.thighLen, axis: 'y', layer: 'equipment' });
    addCollider({ name: 'col_leg_shin', type: 'capsule', parentNode: kneeFlexOffset, center: [0, -L.shinLen * 0.5, -0.01 * S], radius: L.rKnee * 1.15, height: L.shinLen, axis: 'y', layer: 'equipment' });
    addCollider({ name: 'col_leg_foot', type: 'box', parentNode: ankleLevelOffset, center: [0, -L.footH * 0.5, 0.056 * S], halfExtents: [L.footW * 0.52, L.footH * 0.5, L.footLen * 0.52], layer: 'equipment' });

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