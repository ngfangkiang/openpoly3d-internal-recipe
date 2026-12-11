// Asset: anti_gravity_hoverball | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Levitating anti-gravity hoverball with counter-rotating gyro rings and induction dock.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'anti_gravity_hoverball',
    name: 'Anti-Gravity Hoverball',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'levitating_device'],
    sceneTags: ['scifi', 'anti_gravity', 'hoverball', 'levitation', 'gyroscope', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quantum_white', options: ['quantum_white', 'obsidian_ion', 'solar_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoverGap: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        orbitRingCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasEmitterPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quantum Lab Hoverball',
            values: { colorway: 'quantum_white', accentColor: '', hoverGap: 0.24, orbitRingCount: 2, hasEmitterPylons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ion Orb',
            values: { colorway: 'obsidian_ion', accentColor: '', hoverGap: 0.18, orbitRingCount: 1, hasEmitterPylons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gyro Array',
            values: { colorway: 'solar_brass', accentColor: '', hoverGap: 0.34, orbitRingCount: 3, hasEmitterPylons: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Plasma Flux',
            values: { colorway: 'quantum_white', accentColor: '#00E5FF', hoverGap: 0.26, orbitRingCount: 2, hasEmitterPylons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Tri-Ring Stealth',
            values: { colorway: 'obsidian_ion', accentColor: '#FF9E2C', hoverGap: 0.22, orbitRingCount: 3, hasEmitterPylons: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['maglev_flux_pedestal', 'hologram_data_projector', 'plasma_containment_coil', 'orbital_gyro_compass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quantum_white', 'obsidian_ion', 'solar_brass'], 'quantum_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoverGap = clamp(options.hoverGap, 0.18, 0.34, 0.24);
    const orbitRingCount = clampInt(options.orbitRingCount, 1, 3, 2);
    const hasEmitterPylons = options.hasEmitterPylons !== undefined ? Boolean(options.hasEmitterPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hoverGap, orbitRingCount, hasEmitterPylons, nightMode, scale: S });

    const PALETTES = {
        quantum_white: { shell: '#E8EEF4', metal: '#2F6FD6', trim: '#3B4452', base: '#242A34', glow: '#00E5FF' },
        obsidian_ion: { shell: '#303844', metal: '#9BA8B8', trim: '#222832', base: '#1B2028', glow: '#FF3B6B' },
        solar_brass: { shell: '#F0E6D6', metal: '#D4A24C', trim: '#4A3B30', base: '#2A221E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.quantum_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBallVal = 0.25 * S;
    const baseHVal = 0.16 * S;
    const hoverGapVal = hoverGap * S;
    const L = strictLayout({
        S,
        baseH: baseHVal,
        rDockBot: 0.38 * S,
        rDockTop: 0.31 * S,
        hoverGap: hoverGapVal,
        rBall: rBallVal,
        ballY: baseHVal + hoverGapVal + rBallVal,
        rRing1: rBallVal + 0.072 * S,
        rRing2: rBallVal + 0.138 * S,
        rRing3: rBallVal + 0.205 * S
    });

    const matShell = makeMat('mat_hover_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.08,
        hdrClearcoat: 0.70, hdrClearcoatRoughness: 0.18,
        microTexture: true, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_hover_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_hover_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.65
    });
    const matBase = makeMat('mat_hover_base', 'secondary_trim', {
        color: pal.base, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hover_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quantum_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hover_shell) matByName.mat_hover_shell.color.set(p.shell);
        if (matByName.mat_hover_metal) matByName.mat_hover_metal.color.set(p.metal);
        if (matByName.mat_hover_trim) matByName.mat_hover_trim.color.set(p.trim);
        if (matByName.mat_hover_base) matByName.mat_hover_base.color.set(p.base);
        if (matByName.mat_hover_glow) {
            matByName.mat_hover_glow.color.set(g);
            setDayEmissive(matByName.mat_hover_glow, g, 0.45);
            setNightEmissive(matByName.mat_hover_glow, g, 1.65);
        }
    });

    // --- 1. Grounded Magnetic Induction Dock ---
    const dockGroup = makeGroup('hover_dock_group');
    animGroup.add(dockGroup);

    const dockGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rDockBot * 0.94, 0.012 * S],
        [L.rDockBot, 0.036 * S],
        [L.rDockBot * 0.98, 0.082 * S],
        [L.rDockTop * 1.04, L.baseH - 0.024 * S],
        [L.rDockTop, L.baseH],
        [L.rDockTop * 0.72, L.baseH],
        [L.rDockTop * 0.62, L.baseH - 0.026 * S],
        [0, L.baseH - 0.030 * S]
    ], 28);
    const dockPlinth = markNamedPart(makeMesh('hover_dock_plinth', dockGeo, matBase));
    dockGroup.add(dockPlinth);

    const dockTrimRingGeo = new THREE.TorusGeometry(L.rDockTop * 0.86, 0.014 * S, 10, 28);
    const dockTrimRing = makeMesh('hover_dock_rim_collar', dockTrimRingGeo, matMetal);
    dockTrimRing.rotation.x = Math.PI * 0.5;
    dockTrimRing.position.set(0, L.baseH + 0.002 * S, 0);
    dockGroup.add(dockTrimRing);
    dockTrimRingGeo.dispose();

    const emitterCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rDockTop * 0.46, 0],
        [L.rDockTop * 0.52, 0.016 * S],
        [L.rDockTop * 0.36, 0.024 * S],
        [0, 0.020 * S]
    ], 20);
    const emitterCore = markNamedPart(makeMesh('hover_dock_emitter_core', emitterCoreGeo, matTrim));
    emitterCore.position.set(0, L.baseH - 0.032 * S, 0);
    dockGroup.add(emitterCore);

    const fluxCoilGeo = new THREE.TorusGeometry(L.rDockTop * 0.40, 0.009 * S, 8, 24);
    const fluxCoil = makeMesh('hover_dock_flux_coil', fluxCoilGeo, matGlow, false);
    fluxCoil.rotation.x = Math.PI * 0.5;
    fluxCoil.position.set(0, L.baseH - 0.008 * S, 0);
    dockGroup.add(fluxCoil);
    fluxCoilGeo.dispose();

    const footGeo = makeRoundedBox(0.092 * S, 0.028 * S, 0.092 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const foot = makeMesh(`hover_dock_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(ang) * (L.rDockBot * 0.78), 0.014 * S, Math.sin(ang) * (L.rDockBot * 0.78));
        foot.rotation.y = -ang;
        dockGroup.add(foot);
    }
    footGeo.dispose();

    const consoleHousing = markNamedPart(makeMesh(
        'hover_dock_console',
        makeRoundedBox(0.28 * S, 0.092 * S, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(consoleHousing, dockPlinth, '+z', 0.018 * S, [0, -0.012 * S, 0], dockGroup);

    const matScreen = makeCanvasDecal('mat_hover_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('GRAV-09', 30, 68, w * 0.52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('0.00 G', w - 185, 66, 155);
        for (let b = 0; b < 8; b++) {
            ctx2d.fillStyle = b < 6 ? glowHex : '#273445';
            ctx2d.fillRect(30 + b * 56, 98, 44, 24);
        }
    }, {
        width: 512, height: 150, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    mountSurfaceDecal('hover_dock_screen', consoleHousing, matScreen, [0.23 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: dockGroup
    });

    const rearVent = markNamedPart(makeMesh(
        'hover_dock_rear_vent',
        makeRecessedPanel(0.22 * S, 0.072 * S, 0.044 * S, 0.018 * S, 0.022 * S, 0.006 * S, { face: '-z' }),
        matTrim
    ));
    mountOnBounds(rearVent, dockPlinth, '-z', 0.016 * S, [0, -0.010 * S, 0], dockGroup);

    if (hasEmitterPylons) {
        const pylonCapGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness);
        const pylonTipGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const rStart = L.rDockTop * 0.88;
            const rMid = L.rDockBot * 1.04;
            const rTip = L.rDockTop * 0.78;
            const yTip = L.baseH + L.hoverGap * 0.62;
            const pts = [
                [c * rStart, L.baseH - 0.024 * S, s * rStart],
                [c * rMid, L.baseH + L.hoverGap * 0.26, s * rMid],
                [c * rTip, yTip, s * rTip]
            ];
            const pylonGeo = makeTaperedTube(pts, [0.022 * S, 0.018 * S, 0.014 * S], 12, 8, {
                profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
            });
            const pylon = makeMesh(`hover_emitter_pylon_${i + 1}`, pylonGeo, matTrim);
            dockGroup.add(pylon);

            const cap = makeMesh(`hover_pylon_cap_${i + 1}`, pylonCapGeo, matMetal);
            cap.position.set(c * rTip, yTip, s * rTip);
            cap.rotation.y = -ang;
            dockGroup.add(cap);

            const tip = makeMesh(`hover_pylon_tip_${i + 1}`, pylonTipGeo, matGlow, false);
            tip.position.set(c * (rTip - 0.018 * S), yTip + 0.010 * S, s * (rTip - 0.018 * S));
            dockGroup.add(tip);
        }
        pylonCapGeo.dispose();
        pylonTipGeo.dispose();
    }

    // --- 2. Levitating Hoverball Core Assembly ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.75 }
    }));

    const innerCoreGeo = makeLatheProfile([
        [0, -L.rBall * 0.88],
        [L.rBall * 0.56, -L.rBall * 0.70],
        [L.rBall * 0.88, -L.rBall * 0.24],
        [L.rBall * 0.90, 0],
        [L.rBall * 0.88, L.rBall * 0.24],
        [L.rBall * 0.56, L.rBall * 0.70],
        [0, L.rBall * 0.88]
    ], 24);
    const innerCore = markNamedPart(makeMesh('hoverball_inner_chassis', innerCoreGeo, matTrim));
    innerCore.userData.allowFloat = true;
    corePivot.add(innerCore);

    const upperHemiPts = [[0, L.rBall * 0.96]];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const elev = (Math.PI * 0.5) - t * (Math.PI * 0.42);
        upperHemiPts.push([Math.cos(elev) * L.rBall, Math.sin(elev) * L.rBall]);
    }
    upperHemiPts.push([L.rBall * 0.92, 0.028 * S]);
    upperHemiPts.push([0, 0.028 * S]);
    const upperShell = markNamedPart(makeMesh('hoverball_hemi_top', makeLatheProfile(upperHemiPts, 28), matShell));
    upperShell.userData.allowFloat = true;
    corePivot.add(upperShell);

    const lowerHemiPts = [[0, -0.028 * S], [L.rBall * 0.92, -0.028 * S]];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const elev = -(Math.PI * 0.08) - t * (Math.PI * 0.42);
        lowerHemiPts.push([Math.cos(elev) * L.rBall, Math.sin(elev) * L.rBall]);
    }
    lowerHemiPts.push([0, -L.rBall * 0.96]);
    const lowerShell = markNamedPart(makeMesh('hoverball_hemi_bot', makeLatheProfile(lowerHemiPts, 28), matShell));
    lowerShell.userData.allowFloat = true;
    corePivot.add(lowerShell);

    const eqGlowGeo = new THREE.TorusGeometry(L.rBall * 0.93, 0.015 * S, 10, 32);
    const eqGlow = makeMesh('hoverball_equator_glow', eqGlowGeo, matGlow, false);
    eqGlow.rotation.x = Math.PI * 0.5;
    eqGlow.userData.allowFloat = true;
    corePivot.add(eqGlow);
    eqGlowGeo.dispose();

    // Polar repulsor thruster caps (top + bottom)
    const polarCapGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.105 * S, 0.022 * S],
        [0.072 * S, 0.036 * S],
        [0.056 * S, 0.026 * S],
        [0, 0.024 * S]
    ], 20);
    const polarLensGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.012 * S, 16);
    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const cap = markNamedPart(makeMesh(`hoverball_polar_cap_${tag}`, polarCapGeo, matMetal));
        cap.position.set(0, sy * (L.rBall * 0.91), 0);
        if (sy < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);

        const lens = makeMesh(`hoverball_polar_lens_${tag}`, polarLensGeo, matGlow, false);
        lens.position.set(0, sy * (L.rBall * 0.91 + 0.026 * S), 0);
        lens.userData.allowFloat = true;
        corePivot.add(lens);
    }
    polarCapGeo.dispose();
    polarLensGeo.dispose();

    // Top dorsal cooling vanes for top-down silhouette detail
    const vaneGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.088 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const vane = makeMesh(`hoverball_top_vane_${i + 1}`, vaneGeo, matMetal);
        vane.position.set(Math.sin(ang) * (L.rBall * 0.54), L.rBall * 0.80, Math.cos(ang) * (L.rBall * 0.54));
        vane.rotation.y = ang;
        vane.rotation.x = 0.52;
        vane.userData.allowFloat = true;
        corePivot.add(vane);
    }
    vaneGeo.dispose();

    // Front (+Z) optical gravity scanner eye
    const eyeBezelGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.094 * S, 0.024 * S],
        [0.072 * S, 0.036 * S],
        [0.058 * S, 0.022 * S],
        [0, 0.018 * S]
    ], 22);
    const eyeBezel = markNamedPart(makeMesh('hoverball_optic_bezel', eyeBezelGeo, matMetal));
    eyeBezel.rotation.x = Math.PI * 0.5;
    eyeBezel.position.set(0, 0, L.rBall * 0.88);
    eyeBezel.userData.allowFloat = true;
    corePivot.add(eyeBezel);

    const eyeCore = makeMesh('hoverball_optic_core', new THREE.SphereGeometry(0.044 * S, 16, 12), matGlow, false);
    eyeCore.scale.set(1, 1, 0.55);
    eyeCore.position.set(0, 0, L.rBall * 0.88 + 0.022 * S);
    eyeCore.userData.allowFloat = true;
    corePivot.add(eyeCore);

    const eyeDome = makeMesh('hoverball_optic_dome', new THREE.SphereGeometry(0.064 * S, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), matGlass, false);
    eyeDome.rotation.x = Math.PI * 0.5;
    eyeDome.position.set(0, 0, L.rBall * 0.88 + 0.014 * S);
    eyeDome.userData.allowFloat = true;
    corePivot.add(eyeDome);

    // Rear (-Z) thruster exhaust & diagnostic port
    const rearPort = markNamedPart(makeMesh(
        'hoverball_rear_exhaust',
        makeRecessedPanel(0.14 * S, 0.11 * S, 0.045 * S, 0.018 * S, 0.024 * S, 0.008 * S, { face: '-z' }),
        matMetal
    ));
    rearPort.position.set(0, 0, -L.rBall * 0.88);
    rearPort.userData.allowFloat = true;
    corePivot.add(rearPort);

    // Lateral stabilizer fins + chunky hardware rivets
    const sideFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.12 * S, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness));
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fin = markNamedPart(makeMesh(`hoverball_side_fin_${tag}`, sideFinGeo, matMetal));
        fin.position.set(sx * (L.rBall * 0.96), 0, 0);
        fin.userData.allowFloat = true;
        corePivot.add(fin);

        for (const sy of [-1, 1]) {
            const rivet = makeMesh(`hoverball_fin_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matShell);
            rivet.position.set(sx * (L.rBall * 0.96 + 0.022 * S), sy * 0.036 * S, 0);
            rivet.userData.allowFloat = true;
            corePivot.add(rivet);
        }
    }
    sideFinGeo.dispose();
    rivetGeo.dispose();

    // --- 3. Counter-Rotating Gyroscopic Stabilizer Rings ---
    const ringSpecs = [
        { idx: 1, rRing: L.rRing1, tube: 0.017 * S, tilt: [0.46, 0, 0.28], rpm: 18, bob: 0.012 * S, hz: 0.75, nodes: 2, mat: matMetal },
        { idx: 2, rRing: L.rRing2, tube: 0.015 * S, tilt: [-0.52, 0.24, -0.34], rpm: -13, bob: 0.016 * S, hz: 0.65, nodes: 4, mat: matShell },
        { idx: 3, rRing: L.rRing3, tube: 0.013 * S, tilt: [0.22, -0.30, 0.58], rpm: 9, bob: 0.010 * S, hz: 0.55, nodes: 3, mat: matTrim }
    ];

    const nodePodGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness);
    const pipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < orbitRingCount; i++) {
        const cfg = ringSpecs[i];
        const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${cfg.idx}_pivot`, animGroup, [0, L.ballY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: cfg.bob, bobHz: cfg.hz }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${cfg.idx}_offset`, { rot: cfg.tilt });

        const ringGeo = new THREE.TorusGeometry(cfg.rRing, cfg.tube, 10, 36);
        const ringMesh = makeMesh(`hoverball_gyro_ring_${cfg.idx}`, ringGeo, cfg.mat);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        for (let n = 0; n < cfg.nodes; n++) {
            const ang = (n / cfg.nodes) * Math.PI * 2;
            const pod = makeMesh(`hoverball_ring_${cfg.idx}_node_${n + 1}`, nodePodGeo, matMetal);
            pod.position.set(Math.cos(ang) * cfg.rRing, 0, Math.sin(ang) * cfg.rRing);
            pod.rotation.y = -ang;
            pod.userData.allowFloat = true;
            ringOffset.add(pod);

            const pip = makeMesh(`hoverball_ring_${cfg.idx}_pip_${n + 1}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(ang) * (cfg.rRing + 0.022 * S), 0, Math.sin(ang) * (cfg.rRing + 0.022 * S));
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
    }
    nodePodGeo.dispose();
    pipGeo.dispose();

    // --- 4. Sockets & Analytical Colliders ---
    const topRingClear = orbitRingCount === 3 ? L.rRing3 : (orbitRingCount === 2 ? L.rRing2 : L.rRing1);
    addSocket('label_anchor', animGroup, [0, L.ballY + topRingClear + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(dockGroup, { name: 'col_hover_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_hover_ball', type: 'sphere', parentNode: corePivot, layer: 'prop' });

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