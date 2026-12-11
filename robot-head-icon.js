// Asset: robot_head_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'robot_head_icon',
    name: '3D Robot Head Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'ai_mascot_emblem'],
    sceneTags: ['ui', 'icon', 'robot', 'ai', 'assistant', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'cobalt_ai', 'midnight_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headDepth: { type: 'number', group: 'proportion', default: 0.58, min: 0.50, max: 0.72, step: 0.02 },
        antennaStyle: { type: 'select', group: 'structure', default: 'dual_pods', options: ['dual_pods', 'single_fin', 'halo_crown'] },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ceramic AI Mascot', values: { colorway: 'ceramic_white', accentColor: '', headDepth: 0.58, antennaStyle: 'dual_pods', hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cobalt Fin', values: { colorway: 'cobalt_ai', accentColor: '', headDepth: 0.50, antennaStyle: 'single_fin', hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gold Halo Bot', values: { colorway: 'midnight_gold', accentColor: '', headDepth: 0.72, antennaStyle: 'halo_crown', hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Bot', values: { colorway: 'cobalt_ai', accentColor: '#00E5FF', headDepth: 0.62, antennaStyle: 'dual_pods', hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Crown Emblem', values: { colorway: 'midnight_gold', accentColor: '#FF9E2C', headDepth: 0.66, antennaStyle: 'halo_crown', hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chat_bubble_3d_icon', 'neural_chip_badge', 'cloud_shield_icon', 'voice_wave_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'cobalt_ai', 'midnight_gold'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headDepth = clamp(options.headDepth, 0.50, 0.72, 0.58);
    const antennaStyle = pick(options.antennaStyle, ['dual_pods', 'single_fin', 'halo_crown'], 'dual_pods');
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headDepth, antennaStyle, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        ceramic_white: { shell: '#EEF3F8', metal: '#3B78E7', plinth: '#232832', visor: '#121824', glow: '#00E5FF' },
        cobalt_ai: { shell: '#2F6FD6', metal: '#C6D2E0', plinth: '#1E2430', visor: '#0E1522', glow: '#00E5FF' },
        midnight_gold: { shell: '#2D3442', metal: '#D4A24C', plinth: '#1E1C1A', visor: '#121318', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        neckH: 0.17 * S,
        headW: 0.78 * S,
        headH: 0.62 * S,
        headD: headDepth * S,
        headY: 0.14 * S + 0.16 * S + 0.31 * S,
        rEar: 0.125 * S,
        rOrbit: 0.56 * S
    });

    const matShell = makeMat('mat_robot_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_robot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_robot_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matVisorBg = makeMat('mat_robot_visor_bg', 'secondary_trim', {
        color: pal.visor, roughness: 0.42, metalness: 0.14
    });
    const matGlass = makeMat('mat_robot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_robot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_robot_shell) matByName.mat_robot_shell.color.set(p.shell);
        if (matByName.mat_robot_metal) matByName.mat_robot_metal.color.set(p.metal);
        if (matByName.mat_robot_plinth) matByName.mat_robot_plinth.color.set(p.plinth);
        if (matByName.mat_robot_visor_bg) matByName.mat_robot_visor_bg.color.set(p.visor);
        if (matByName.mat_robot_glow) {
            matByName.mat_robot_glow.color.set(g);
            setDayEmissive(matByName.mat_robot_glow, g, 0.55);
            setNightEmissive(matByName.mat_robot_glow, g, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh('robot_dock_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dockTrimRing = makeMesh('robot_dock_trim_ring', makeRoundedBox(L.plinthW * 0.84, 0.022 * S, L.plinthD * 0.80, 0.010 * S, 2, 2.6), matMetal);
    dockTrimRing.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(dockTrimRing);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`robot_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('robot_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaqueDecal = makeCanvasDecal('mat_robot_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(54, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AI CORE v1.0', 96, h * 0.42, w - 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(96, h * 0.68, w * 0.48, 12);
    }, { width: 512, height: 144, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('robot_plaque_screen', plaqueHousing, matPlaqueDecal, [0.29 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const neckProfile = [
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.025 * S], [0.082 * S, 0.045 * S],
        [0.072 * S, L.neckH * 0.55], [0.095 * S, L.neckH - 0.02 * S], [0.095 * S, L.neckH + 0.02 * S], [0, L.neckH + 0.02 * S]
    ];
    const neckStem = markNamedPart(makeMesh('robot_neck_stem', makeLatheProfile(neckProfile, 20), matPlinth));
    neckStem.position.set(0, L.plinthH - 0.01 * S, 0);
    const neckCollarBot = makeMesh('robot_neck_collar_bot', makeRoundedBox(0.24 * S, 0.032 * S, 0.24 * S, 0.014 * S, 2, 2.5), matMetal);
    neckCollarBot.position.set(0, L.plinthH + 0.022 * S, 0);
    const neckCollarMid = makeMesh('robot_neck_collar_mid', makeLatheProfile([[0, 0], [0.094 * S, 0], [0.094 * S, 0.022 * S], [0, 0.022 * S]], 20), matGlow, false);
    neckCollarMid.position.set(0, L.plinthH + L.neckH * 0.48, 0);
    animGroup.add(neckStem, neckCollarBot, neckCollarMid);

    const headShell = markNamedPart(makeMesh('robot_head_cranium', makeRoundedBox(L.headW, L.headH, L.headD, 0.135 * S, 3, 2.6), matShell));
    headShell.position.set(0, L.headY, 0);
    animGroup.add(headShell);

    const visorW = L.headW * 0.80;
    const visorH = L.headH * 0.56;
    const visorBezel = markNamedPart(makeMesh('robot_visor_bezel', makeRecessedPanel(visorW, visorH, 0.072 * S, 0.034 * S, 0.046 * S, 0.012 * S), matPlinth));
    visorBezel.position.set(0, L.headY - 0.015 * S, L.headD * 0.5 - 0.022 * S);
    const visorBacking = makeMesh('robot_visor_backing', makeRoundedBox(visorW - 0.072 * S, visorH - 0.072 * S, 0.020 * S, 0.008 * S, 2, 2.5), matVisorBg);
    visorBacking.position.set(0, L.headY - 0.015 * S, L.headD * 0.5 - 0.016 * S);
    const visorGlass = markNamedPart(makeMesh('robot_visor_glass', makeRoundedBox(visorW - 0.068 * S, visorH - 0.068 * S, 0.014 * S, 0.008 * S, 2, 2.6), matGlass, false));
    visorGlass.position.set(0, L.headY - 0.015 * S, L.headD * 0.5 + 0.013 * S);
    animGroup.add(visorBezel, visorBacking, visorGlass);

    const eyeGeo = makeRoundedBox(0.115 * S, 0.125 * S, 0.024 * S, 0.045 * S, 2, 2.6);
    const eyeRingGeo = makeRoundedBox(0.138 * S, 0.148 * S, 0.016 * S, 0.052 * S, 2, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const eyeRing = makeMesh(`robot_eye_ring_${tag}`, eyeRingGeo, matMetal, false);
        eyeRing.position.set(sx * 0.145 * S, L.headY + 0.012 * S, L.headD * 0.5 - 0.004 * S);
        const eye = markNamedPart(makeMesh(`robot_eye_${tag}`, eyeGeo, matGlow, false));
        eye.position.set(sx * 0.145 * S, L.headY + 0.012 * S, L.headD * 0.5 + 0.002 * S);
        const cheekPip = makeMesh(`robot_cheek_vent_${tag}`, makeRoundedBox(0.058 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.5), matMetal);
        cheekPip.position.set(sx * 0.245 * S, L.headY - 0.105 * S, L.headD * 0.5 - 0.004 * S);
        animGroup.add(eyeRing, eye, cheekPip);
    }
    eyeGeo.dispose();
    eyeRingGeo.dispose();

    const smileCurvePts = [
        [-0.085 * S, L.headY - 0.095 * S, L.headD * 0.5 + 0.001 * S],
        [-0.042 * S, L.headY - 0.115 * S, L.headD * 0.5 + 0.003 * S],
        [0, L.headY - 0.120 * S, L.headD * 0.5 + 0.004 * S],
        [0.042 * S, L.headY - 0.115 * S, L.headD * 0.5 + 0.003 * S],
        [0.085 * S, L.headY - 0.095 * S, L.headD * 0.5 + 0.001 * S]
    ];
    const smileMesh = markNamedPart(makeMesh('robot_smile_bar', makeTaperedTube(smileCurvePts, 0.013 * S, 12, 8, { capEnds: true }), matGlow, false));
    animGroup.add(smileMesh);

    const earProfile = [
        [0, 0], [L.rEar, 0], [L.rEar, 0.042 * S], [L.rEar * 0.88, 0.068 * S],
        [L.rEar * 0.72, 0.082 * S], [0, 0.082 * S]
    ];
    const earHubGeo = makeLatheProfile(earProfile, 20);
    const earRingGeo = new THREE.TorusGeometry(L.rEar * 0.82, 0.013 * S, 8, 20);
    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const earHub = markNamedPart(makeMesh(`robot_ear_hub_${tag}`, earHubGeo, matMetal));
        earHub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        earHub.position.set(sx * (L.headW * 0.5 - 0.020 * S), L.headY, 0);
        const earLed = makeMesh(`robot_ear_led_${tag}`, earRingGeo, matGlow, false);
        earLed.rotation.y = Math.PI * 0.5;
        earLed.position.set(sx * (L.headW * 0.5 + 0.044 * S), L.headY, 0);
        const earCap = makeMesh(`robot_ear_cap_${tag}`, makeRoundedBox(0.026 * S, 0.085 * S, 0.085 * S, 0.012 * S, 2, 2.5), matPlinth);
        earCap.position.set(sx * (L.headW * 0.5 + 0.056 * S), L.headY, 0);
        animGroup.add(earHub, earLed, earCap);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`robot_ear_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matShell);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.headW * 0.5 + 0.062 * S), L.headY, sz * 0.055 * S);
            animGroup.add(bolt);
        }
    }
    earHubGeo.dispose();
    earRingGeo.dispose();
    boltGeo.dispose();

    const archPts = [
        [-L.headW * 0.5 - 0.010 * S, L.headY + 0.06 * S, 0],
        [-L.headW * 0.46, L.headY + L.headH * 0.44, 0],
        [-L.headW * 0.24, L.headY + L.headH * 0.56, 0],
        [0, L.headY + L.headH * 0.585, 0],
        [L.headW * 0.24, L.headY + L.headH * 0.56, 0],
        [L.headW * 0.46, L.headY + L.headH * 0.44, 0],
        [L.headW * 0.5 + 0.010 * S, L.headY + 0.06 * S, 0]
    ];
    const headband = markNamedPart(makeMesh('robot_headband_arch', makeTaperedTube(archPts, 0.024 * S, 22, 10, {
        profile: 'strap', aspect: 2.8, widthHint: [0, 0, 1], capEnds: true
    }), matMetal));
    animGroup.add(headband);

    const rearVent = markNamedPart(makeMesh('robot_rear_vent_bay', makeRecessedPanel(L.headW * 0.56, L.headH * 0.44, 0.052 * S, 0.030 * S, 0.032 * S, 0.008 * S), matPlinth));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.headY + 0.02 * S, -L.headD * 0.5 + 0.014 * S);
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(L.headW * 0.42, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`robot_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.headY + (0.08 - i * 0.06) * S, -L.headD * 0.5 - 0.004 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearBadgeBezel = markNamedPart(makeMesh('robot_rear_badge_bezel', makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.022 * S], [0.074 * S, 0.028 * S], [0, 0.028 * S]
    ], 20), matMetal));
    rearBadgeBezel.rotation.x = -Math.PI * 0.5;
    rearBadgeBezel.position.set(0, L.headY - 0.175 * S, -L.headD * 0.5 + 0.006 * S);
    animGroup.add(rearBadgeBezel);

    const matRearBadge = makeCanvasDecal('mat_robot_rear_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOT', w * 0.5, h * 0.5, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });
    mountSurfaceDecal('robot_rear_badge_face', rearBadgeBezel, matRearBadge, [0.132 * S, 0.132 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cablePts = [
            [sx * 0.135 * S, L.plinthH - 0.005 * S, -0.145 * S],
            [sx * 0.155 * S, L.plinthH + 0.085 * S, -0.225 * S],
            [sx * 0.145 * S, L.headY - 0.18 * S, -L.headD * 0.5 + 0.025 * S]
        ];
        const cable = makeMesh(`robot_rear_cable_${tag}`, makeTaperedTube(cablePts, 0.018 * S, 12, 8, { capEnds: true }), matPlinth);
        animGroup.add(cable);
    }

    const crownY = L.headY + L.headH * 0.5;
    const crownCap = markNamedPart(makeMesh('robot_crown_cap', makeRoundedBox(0.28 * S, 0.056 * S, 0.24 * S, 0.020 * S, 2, 2.6), matPlinth));
    crownCap.position.set(0, crownY + 0.012 * S, 0);
    animGroup.add(crownCap);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownY + 0.088 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh('robot_crown_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    if (antennaStyle === 'dual_pods') {
        const tipGeo = new THREE.SphereGeometry(0.040 * S, 12, 10);
        const baseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.030 * S, 0.028 * S], [0, 0.028 * S]], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const antBase = makeMesh(`robot_antenna_base_${tag}`, baseGeo, matMetal);
            antBase.position.set(sx * 0.17 * S, crownY - 0.008 * S, 0);
            const stalkPts = [
                [sx * 0.17 * S, crownY + 0.010 * S, 0],
                [sx * 0.21 * S, crownY + 0.105 * S, -0.01 * S],
                [sx * 0.24 * S, crownY + 0.185 * S, -0.02 * S]
            ];
            const stalk = markNamedPart(makeMesh(`robot_antenna_stalk_${tag}`, makeTaperedTube(stalkPts, [0.017 * S, 0.012 * S], 10, 8, { capEnds: true }), matMetal));
            const tip = makeMesh(`robot_antenna_tip_${tag}`, tipGeo, matGlow, false);
            tip.position.set(sx * 0.24 * S, crownY + 0.195 * S, -0.02 * S);
            animGroup.add(antBase, stalk, tip);
        }
        tipGeo.dispose();
        baseGeo.dispose();
    } else if (antennaStyle === 'single_fin') {
        const finPts = [
            [-0.14 * S, 0], [0.11 * S, 0], [0.05 * S, 0.17 * S], [-0.11 * S, 0.15 * S]
        ];
        const dorsalFin = markNamedPart(makeMesh('robot_dorsal_fin', makeBeveledExtrude(finPts, 0.048 * S, 0.009 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.014 * S }), matMetal));
        dorsalFin.position.set(0, crownY + 0.015 * S, -0.02 * S);
        const finEdge = makeMesh('robot_dorsal_fin_led', makeRoundedBox(0.020 * S, 0.095 * S, 0.026 * S, 0.006 * S, 2, 2.5), matGlow, false);
        finEdge.position.set(0, crownY + 0.105 * S, 0.085 * S);
        animGroup.add(dorsalFin, finEdge);
    } else {
        const haloRingGeo = new THREE.TorusGeometry(0.24 * S, 0.018 * S, 10, 28);
        const crownHalo = markNamedPart(makeMesh('robot_crown_halo', haloRingGeo, matMetal));
        crownHalo.rotation.x = Math.PI * 0.5;
        crownHalo.position.set(0, crownY + 0.125 * S, 0);
        animGroup.add(crownHalo);
        haloRingGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const strutPts = [
                [sx * 0.11 * S, crownY + 0.02 * S, 0],
                [sx * 0.22 * S, crownY + 0.12 * S, 0]
            ];
            const strut = makeMesh(`robot_halo_strut_${tag}`, makeTaperedTube(strutPts, 0.014 * S, 8, 8, { capEnds: true }), matMetal);
            const node = makeMesh(`robot_halo_node_${tag}`, new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
            node.position.set(sx * 0.24 * S, crownY + 0.125 * S, 0);
            animGroup.add(strut, node);
        }
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.019 * S, 10, 32);
        const orbitRing = makeMesh('robot_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(0.38, 0, 0.22);
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const pipGeo = new THREE.OctahedronGeometry(0.036 * S, 0);
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`robot_orbit_pip_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeFaceted(pipGeo.clone())), matGlow, false);
            pip.position.set(sx * L.rOrbit * Math.cos(0.22), sx * L.rOrbit * Math.sin(0.22), 0);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, crownY + 0.26 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_robot_head_icon', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}