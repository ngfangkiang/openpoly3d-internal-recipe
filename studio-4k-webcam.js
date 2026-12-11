// Asset: studio_4k_webcam | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial 4K streaming webcam with articulating gimbal clamp, multi-element optical barrel,
// optional halo LED ring light, sliding privacy shutter, and showcase telemetry plinth.

export const meta = {
    id: 'studio_4k_webcam',
    name: 'Studio 4K Pro Webcam',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'tilt_camera_head', 'privacy_shutter', 'studio_ring_light'],
    sceneTags: ['webcam', 'camera', 'streaming', 'electronics', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'arctic_silver', 'creator_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.82, min: 0.68, max: 0.96, step: 0.07 },
        hasRingLight: { type: 'boolean', group: 'structure', default: true },
        hasPrivacyShutter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian 4K Studio', values: { colorway: 'obsidian_pro', accentColor: '', bodyWidth: 0.82, hasRingLight: true, hasPrivacyShutter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Cam', values: { colorway: 'arctic_silver', accentColor: '', bodyWidth: 0.68, hasRingLight: false, hasPrivacyShutter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Broadcast Rig', values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', bodyWidth: 0.96, hasRingLight: true, hasPrivacyShutter: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'On-Air Night Mode', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyWidth: 0.82, hasRingLight: true, hasPrivacyShutter: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Creator Slim', values: { colorway: 'creator_coral', accentColor: '#FF3B6B', bodyWidth: 0.89, hasRingLight: false, hasPrivacyShutter: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_condenser_mic', 'creator_stream_deck', 'desk_ring_light_stand', 'ergonomic_studio_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'arctic_silver', 'creator_coral'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.68, 0.96, 0.82);
    const hasRingLight = options.hasRingLight !== undefined ? Boolean(options.hasRingLight) : true;
    const hasPrivacyShutter = options.hasPrivacyShutter !== undefined ? Boolean(options.hasPrivacyShutter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasRingLight, hasPrivacyShutter, nightMode, scale: S });

    const PALETTES = {
        obsidian_pro: { body: '#363C47', metal: '#B8C4D0', trim: '#2F6FD6', rubber: '#22262E', dark: '#1D2129', glow: '#00E5FF', ring: '#E8F7FF' },
        arctic_silver: { body: '#DCE3EC', metal: '#9AA7B6', trim: '#3B8C5A', rubber: '#333A44', dark: '#262C35', glow: '#3FB950', ring: '#F4FBFF' },
        creator_coral: { body: '#D95B66', metal: '#E2C699', trim: '#D4A24C', rubber: '#2D272B', dark: '#211D21', glow: '#FF3B6B', ring: '#FFF3E6' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.12 * S;
    const clampH = 0.11 * S;
    const columnH = 0.14 * S;
    const yokeRise = 0.15 * S;
    const camH = 0.34 * S;
    const camD = 0.28 * S;
    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.56 * S,
        clampW: 0.36 * S,
        clampH,
        clampD: 0.32 * S,
        swivelY: plinthH + clampH,
        columnH,
        yokeRise,
        headY: plinthH + clampH + columnH + yokeRise,
        camW: bodyWidth * S,
        camH,
        camD,
        rLens: 0.122 * S,
        rGlass: 0.076 * S,
        rRing: 0.158 * S,
        rColumn: 0.056 * S,
        shutterStroke: 0.22 * S,
        smooth: roleProfile.smoothness
    });

    const matBody = makeMat('mat_webcam_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_webcam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_webcam_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_webcam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matDark = makeMat('mat_webcam_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_webcam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_webcam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRingGlow = makeMat('mat_webcam_ring_glow', 'emissive_core', {
        color: pal.ring, roughness: 0.18, metalness: 0.04,
        emissive: pal.ring, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.ring, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_webcam_body) matByName.mat_webcam_body.color.set(p.body);
        if (matByName.mat_webcam_metal) matByName.mat_webcam_metal.color.set(p.metal);
        if (matByName.mat_webcam_trim) matByName.mat_webcam_trim.color.set(p.trim);
        if (matByName.mat_webcam_rubber) matByName.mat_webcam_rubber.color.set(p.rubber);
        if (matByName.mat_webcam_dark) matByName.mat_webcam_dark.color.set(p.dark);
        if (matByName.mat_webcam_glow) {
            matByName.mat_webcam_glow.color.set(g);
            setDayEmissive(matByName.mat_webcam_glow, g, 0.35);
            setNightEmissive(matByName.mat_webcam_glow, g, 1.55);
        }
        if (matByName.mat_webcam_ring_glow) {
            matByName.mat_webcam_ring_glow.color.set(p.ring);
            setDayEmissive(matByName.mat_webcam_ring_glow, p.ring, 0.22);
            setNightEmissive(matByName.mat_webcam_ring_glow, g, 1.35);
        }
    });

    // 1. Showcase Plinth & Spec Plaque
    const plinth = markNamedPart(makeMesh('webcam_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, L.smooth), matRubber));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    const plinthDeck = makeMesh('webcam_plinth_deck', makeRoundedBox(L.plinthW - 0.05 * S, 0.018 * S, L.plinthD - 0.05 * S, 0.012 * S, 2, L.smooth), matDark);
    plinthDeck.position.set(0, L.plinthH + 0.005 * S, 0);
    animGroup.add(plinth, plinthDeck);

    const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`webcam_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('webcam_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.55)), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_webcam_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('4K UHD · 60FPS', w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HDR STUDIO OPTICS', w * 0.5, h * 0.74, w - 64);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('webcam_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Monitor-Clamp Stand & Stationary Rear Cable
    const clampBase = markNamedPart(makeMesh('webcam_clamp_base', makeRoundedBox(L.clampW, L.clampH, L.clampD, 0.022 * S, 2, L.smooth), matDark));
    clampBase.position.set(0, L.plinthH + L.clampH * 0.5, 0);
    const clampFrontLip = makeMesh('webcam_clamp_lip_f', makeRoundedBox(L.clampW * 0.86, 0.042 * S, 0.044 * S, 0.010 * S, 2, L.smooth), matRubber);
    clampFrontLip.position.set(0, L.plinthH + 0.026 * S, L.clampD * 0.5 + 0.010 * S);
    const clampRearCounter = makeMesh('webcam_clamp_counter_b', makeRoundedBox(L.clampW * 0.78, 0.062 * S, 0.068 * S, 0.014 * S, 2, L.smooth), matMetal);
    clampRearCounter.position.set(0, L.plinthH + 0.046 * S, -L.clampD * 0.5 - 0.022 * S);
    const cableGrommet = makeMesh('webcam_cable_grommet', makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.010 * S, 2, L.smooth), matMetal);
    cableGrommet.position.set(0, L.plinthH + 0.012 * S, -L.plinthD * 0.37);
    const usbCableGeo = makeTaperedTube([
        [0, L.plinthH + 0.048 * S, -L.clampD * 0.5 - 0.042 * S],
        [0, L.plinthH + 0.056 * S, -L.clampD * 0.5 - 0.088 * S],
        [0, L.plinthH + 0.036 * S, -L.plinthD * 0.37],
        [0, L.plinthH - 0.008 * S, -L.plinthD * 0.37]
    ], [0.014 * S, 0.011 * S, 0.011 * S, 0.013 * S], 14, 8);
    const usbCable = makeMesh('webcam_usb_cable', usbCableGeo, matRubber);
    animGroup.add(clampBase, clampFrontLip, clampRearCounter, cableGrommet, usbCable);

    // 3. Swivel Pedestal & Yoke Cradle
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'gimbal_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));

    const colGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rColumn * 1.32, -0.012 * S], [L.rColumn * 1.32, 0.022 * S],
        [L.rColumn, 0.032 * S], [L.rColumn * 0.92, L.columnH], [0, L.columnH]
    ], 14);
    const columnMesh = markNamedPart(makeMesh('webcam_gimbal_column', colGeo, matMetal));
    const yokeBridge = makeMesh('webcam_yoke_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.084 * S, 0.012 * S, 2, L.smooth)), matMetal);
    yokeBridge.position.set(0, L.columnH, 0);
    swivelPivot.add(columnMesh, yokeBridge);
    colGeo.dispose();

    const cheekGeo = makeRoundedBox(0.034 * S, L.yokeRise + 0.04 * S, 0.072 * S, 0.010 * S, 2, L.smooth);
    const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`webcam_yoke_cheek_${tag}`, cheekGeo, matMetal);
        cheek.position.set(sgn * 0.102 * S, L.columnH + L.yokeRise * 0.5, 0);
        const hingeCap = makeMesh(`webcam_hinge_cap_${tag}`, capGeo, matTrim);
        hingeCap.position.set(sgn * 0.116 * S, L.columnH + L.yokeRise, 0);
        hingeCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        swivelPivot.add(cheek, hingeCap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // 4. Articulated Camera Head
    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', swivelPivot, [0, L.columnH + L.yokeRise, 0], {
        role: 'camera_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));

    const camBody = markNamedPart(makeMesh('webcam_head_chassis', makeRoundedBox(L.camW, L.camH, L.camD, 0.062 * S, 3, 2.6), matBody));
    const faceplate = markNamedPart(makeMesh('webcam_front_faceplate', makeRecessedPanel(L.camW * 0.86, L.camH * 0.74, 0.036 * S, 0.026 * S, 0.016 * S, 0.006 * S), matDark));
    faceplate.position.set(0, 0, L.camD * 0.5 - 0.010 * S);
    const coldShoe = makeMesh('webcam_top_cold_shoe', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.095 * S, 0.006 * S, 2, 2.55)), matMetal);
    coldShoe.position.set(0, L.camH * 0.5 + 0.006 * S, -0.015 * S);
    const touchBtn = makeMesh('webcam_top_touch_btn', makeRoundedBox(0.064 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.5), matTrim);
    touchBtn.position.set(-L.camW * 0.24, L.camH * 0.5 + 0.004 * S, 0.032 * S);
    headTiltPivot.add(camBody, faceplate, coldShoe, touchBtn);

    // Stereo Mic Grilles & Corner Fasteners
    const micFrameGeo = makeRecessedPanel(0.13 * S, 0.14 * S, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S);
    const slatGeo = makeRoundedBox(0.092 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    const fastenerGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const micOffsetX = Math.max(L.rRing + 0.095 * S, L.camW * 0.34);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const micFrame = makeMesh(`webcam_mic_frame_${tag}`, micFrameGeo, matMetal);
        micFrame.position.set(sgn * micOffsetX, -0.012 * S, L.camD * 0.5 + 0.004 * S);
        headTiltPivot.add(micFrame);
        for (const [idx, sy] of [-0.034, 0, 0.034].entries()) {
            const slat = makeMesh(`webcam_mic_slat_${tag}_${idx + 1}`, slatGeo, matRubber);
            slat.position.set(sgn * micOffsetX, -0.012 * S + sy * S, L.camD * 0.5 + 0.010 * S);
            headTiltPivot.add(slat);
        }
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`webcam_face_screw_${tag}_${sy > 0 ? 't' : 'b'}`, fastenerGeo, matMetal);
            screw.position.set(sgn * (L.camW * 0.40), sy * (L.camH * 0.34), L.camD * 0.5 + 0.006 * S);
            headTiltPivot.add(screw);
        }
    }
    micFrameGeo.dispose();
    slatGeo.dispose();
    fastenerGeo.dispose();

    // Tally LED (Localized Accent)
    const tallyBezel = makeMesh('webcam_tally_bezel', makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.5), matMetal);
    tallyBezel.position.set(-micOffsetX, L.camH * 0.25, L.camD * 0.5 + 0.005 * S);
    const tallyLed = markNamedPart(makeMesh('webcam_tally_led', makeRoundedBox(0.036 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false));
    tallyLed.position.set(-micOffsetX, L.camH * 0.25, L.camD * 0.5 + 0.012 * S);
    headTiltPivot.add(tallyBezel, tallyLed);

    // 5. Multi-Element Optical Lens Barrel & Sensor Core
    const lensBaseZ = L.camD * 0.5 - 0.008 * S;
    const barrelOuterGeo = makeLatheProfile([
        [0, 0], [L.rLens, 0], [L.rLens * 1.03, 0.014 * S], [L.rLens * 1.03, 0.048 * S],
        [L.rLens * 0.96, 0.056 * S], [0, 0.056 * S]
    ], 20);
    const barrelOuter = markNamedPart(makeMesh('webcam_lens_collar', barrelOuterGeo, matMetal));
    barrelOuter.rotation.x = Math.PI * 0.5;
    barrelOuter.position.set(0, 0, lensBaseZ);

    const beautyRingGeo = makeLatheProfile([
        [0, 0.050 * S], [L.rLens * 0.93, 0.050 * S], [L.rLens * 0.93, 0.068 * S],
        [L.rLens * 0.85, 0.074 * S], [0, 0.074 * S]
    ], 20);
    const beautyRing = makeMesh('webcam_lens_accent_ring', beautyRingGeo, matTrim);
    beautyRing.rotation.x = Math.PI * 0.5;
    beautyRing.position.set(0, 0, lensBaseZ);

    const baffleGeo = makeLatheProfile([
        [0, 0.066 * S], [L.rLens * 0.80, 0.066 * S], [L.rLens * 0.80, 0.082 * S],
        [L.rLens * 0.68, 0.088 * S], [0, 0.088 * S]
    ], 18);
    const innerBaffle = makeMesh('webcam_lens_baffle', baffleGeo, matDark);
    innerBaffle.rotation.x = Math.PI * 0.5;
    innerBaffle.position.set(0, 0, lensBaseZ);

    const glassGeo = makeLatheProfile([
        [0, 0.082 * S], [L.rGlass, 0.082 * S], [L.rGlass * 0.88, 0.098 * S],
        [L.rGlass * 0.52, 0.110 * S], [0, 0.114 * S]
    ], 18);
    const lensGlass = markNamedPart(makeMesh('webcam_lens_glass', glassGeo, matGlass, false));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, 0, lensBaseZ);
    headTiltPivot.add(barrelOuter, beautyRing, innerBaffle, lensGlass);
    barrelOuterGeo.dispose();
    beautyRingGeo.dispose();
    baffleGeo.dispose();
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltPivot, [0, 0, lensBaseZ + 0.086 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sensorIrisGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.008 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const sensorIris = makeMesh('webcam_sensor_iris', sensorIrisGeo, matGlow, false);
    sensorIris.rotation.x = Math.PI * 0.5;
    corePivot.add(sensorIris);
    sensorIrisGeo.dispose();

    // 6. Optional Halo Studio Ring Light
    if (hasRingLight) {
        const ringHousingGeo = new THREE.TorusGeometry(L.rRing, 0.020 * S, 10, 28);
        const ringHousing = markNamedPart(makeMesh('webcam_ring_light_frame', ringHousingGeo, matBody));
        ringHousing.position.set(0, 0, lensBaseZ + 0.044 * S);
        const ringDiffuserGeo = new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, 28);
        const ringDiffuser = markNamedPart(makeMesh('webcam_ring_light_diffuser', ringDiffuserGeo, matRingGlow, false));
        ringDiffuser.position.set(0, 0, lensBaseZ + 0.058 * S);
        headTiltPivot.add(ringHousing, ringDiffuser);
        ringHousingGeo.dispose();
        ringDiffuserGeo.dispose();

        for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
            const pInner = [Math.cos(ang) * (L.rLens * 0.92), Math.sin(ang) * (L.rLens * 0.92), lensBaseZ + 0.032 * S];
            const pOuter = [Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, lensBaseZ + 0.044 * S];
            makeStrutBetween(`webcam_ring_strut_${idx + 1}`, pInner, pOuter, 0.009 * S, matMetal, { parent: headTiltPivot, embed: 0.010 * S });
        }
    }

    // 7. Optional Sliding Privacy Shutter
    if (hasPrivacyShutter) {
        const railMesh = makeMesh('webcam_shutter_rail', makeRoundedBox(0.38 * S, 0.020 * S, 0.032 * S, 0.005 * S, 2, 2.5), matMetal);
        railMesh.position.set(0.08 * S, L.camH * 0.5 + 0.005 * S, L.camD * 0.5 - 0.012 * S);
        headTiltPivot.add(railMesh);

        const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', headTiltPivot, [L.shutterStroke, L.camH * 0.5 + 0.014 * S, L.camD * 0.5 + 0.012 * S], {
            role: 'privacy_shutter', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [-L.shutterStroke, 0] }, defaultOpenRatio: 0
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_offset', { pos: [0, 0, 0] });
        const shutterTab = markNamedPart(makeMesh('webcam_shutter_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.034 * S, 0.034 * S, 0.008 * S, 2, 2.5)), matTrim));
        const shutterArm = makeMesh('webcam_shutter_arm', makeRoundedBox(0.044 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.5), matRubber);
        shutterArm.position.set(0, -0.040 * S, 0.008 * S);
        shutterOff.add(shutterTab, shutterArm);
    }

    // 8. Rear Heatsink Bay, USB-C Port & Regulatory Spec Badge (Back 3/4 Polish)
    const rearBay = markNamedPart(makeMesh('webcam_rear_heatsink_bay', makeRecessedPanel(L.camW * 0.68, L.camH * 0.54, 0.034 * S, 0.024 * S, 0.018 * S, 0.006 * S), matDark));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.018 * S, -L.camD * 0.5 + 0.010 * S);
    headTiltPivot.add(rearBay);

    const finGeo = makeRoundedBox(L.camW * 0.54, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`webcam_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, -0.042 * S + i * 0.026 * S, -L.camD * 0.5 - 0.002 * S);
        headTiltPivot.add(fin);
    }
    finGeo.dispose();

    const usbcShroud = makeMesh('webcam_rear_usbc_port', makeRoundedBox(0.088 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
    usbcShroud.position.set(0, -L.camH * 0.30, -L.camD * 0.5 - 0.004 * S);
    const rearPlate = makeMesh('webcam_rear_spec_plate', makeRoundedBox(0.20 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.5), matRubber);
    rearPlate.position.set(L.camW * 0.24, -L.camH * 0.30, -L.camD * 0.5 - 0.003 * S);
    headTiltPivot.add(usbcShroud, rearPlate);

    const matRearSpec = makeCanvasDecal('mat_webcam_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6C7A89';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('USB-C · 5V 1.5A · CE', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 80 });
    mountSurfaceDecal('webcam_rear_spec_decal', rearPlate, matRearSpec, [0.17 * S, 0.042 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: headTiltPivot });

    // 9. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.headY + L.camH * 0.5 + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_mount', headTiltPivot, [0, L.camH * 0.5 + 0.016 * S, -0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, clampBase, columnMesh], { name: 'col_webcam_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([camBody, barrelOuter], { name: 'col_webcam_head', type: 'box', parentNode: headTiltPivot, layer: 'prop' });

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