// Asset: hand_camera | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hero compact mirrorless hand camera with sculpted grip, telescoping optical lens, EVF hot-shoe, rear live-view LCD, and optional petal hood & wrist strap.

export const meta = {
    id: 'hand_camera',
    name: 'Compact Mirrorless Hand Camera',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_lens', 'handheld_gadget'],
    sceneTags: ['camera', 'photography', 'mirrorless', 'gadget', 'product', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_obsidian', options: ['silver_obsidian', 'matte_graphite', 'vintage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.48, step: 0.04 },
        hasLensHood: { type: 'boolean', group: 'structure', default: true },
        hasWristStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Rangefinder Hero', values: { colorway: 'silver_obsidian', accentColor: '', lensLength: 0.34, hasLensHood: true, hasWristStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pancake Street Compact', values: { colorway: 'matte_graphite', accentColor: '', lensLength: 0.24, hasLensHood: false, hasWristStrap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Telephoto Brass', values: { colorway: 'vintage_brass', accentColor: '', lensLength: 0.48, hasLensHood: true, hasWristStrap: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Studio Live-View', values: { colorway: 'matte_graphite', accentColor: '#FF3B6B', lensLength: 0.36, hasLensHood: true, hasWristStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Brass Prime', values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', lensLength: 0.40, hasLensHood: false, hasWristStrap: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camera_tripod_stand', 'studio_key_light', 'vintage_film_canister', 'camera_leather_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_obsidian', 'matte_graphite', 'vintage_brass'], 'silver_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensLength = clamp(options.lensLength, 0.24, 0.48, 0.34);
    const hasLensHood = options.hasLensHood !== undefined ? Boolean(options.hasLensHood) : true;
    const hasWristStrap = options.hasWristStrap !== undefined ? Boolean(options.hasWristStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensLength, hasLensHood, hasWristStrap, nightMode, scale: S });

    const PALETTES = {
        silver_obsidian: { leather: '#262A32', plate: '#CFD6DE', darkMetal: '#323842', rubber: '#1D2026', strap: '#6E4726', accent: '#C93B4B', glow: '#00E5FF' },
        matte_graphite: { leather: '#1F232A', plate: '#474F5B', darkMetal: '#262B33', rubber: '#181B20', strap: '#3A414A', accent: '#2F6FD6', glow: '#FF3B6B' },
        vintage_brass: { leather: '#4D3322', plate: '#D4A24C', darkMetal: '#38322E', rubber: '#221E1C', strap: '#8B5A2B', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_obsidian;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.024 * S,
        basePlateH: 0.056 * S,
        coreH: 0.44 * S,
        topPlateH: 0.072 * S,
        bodyW: 0.96 * S,
        bodyD: 0.32 * S,
        bodyY: (0.024 + 0.056 + 0.22) * S,
        topDeckY: (0.024 + 0.056 + 0.44 + 0.072) * S,
        evfW: 0.34 * S,
        evfH: 0.145 * S,
        evfD: 0.27 * S,
        evfTopY: (0.024 + 0.056 + 0.44 + 0.072 + 0.135) * S,
        lensX: 0.06 * S,
        lensY: (0.024 + 0.056 + 0.225) * S,
        lensZ0: 0.155 * S,
        lensLen: lensLength * S,
        rLensBase: 0.225 * S,
        rLensMid: 0.205 * S,
        rLensFront: 0.192 * S,
        rGlass: 0.145 * S,
        gripX: -0.405 * S,
        gripW: 0.185 * S,
        gripD: 0.115 * S,
        rModeDial: 0.078 * S,
        rExpDial: 0.052 * S,
        rShutter: 0.036 * S,
        hasLensHood,
        hasWristStrap
    });

    const matLeather = makeMat('mat_cam_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matPlate = makeMat('mat_cam_top_plate', 'metal_hardware', {
        color: pal.plate, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matDarkMetal = makeMat('mat_cam_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_cam_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matAccent = makeMat('mat_cam_accent', 'metal_hardware', {
        color: accentHex, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.50
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false, hdrClearcoat: 1.0
    });
    const matOpticCore = makeMat('mat_cam_optic_core', 'emissive_core', {
        color: '#13243A', roughness: 0.12, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matTallyLed = makeMat('mat_cam_tally_led', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.10, metalness: 0.08,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_obsidian;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cam_leather) matByName.mat_cam_leather.color.set(p.leather);
        if (matByName.mat_cam_top_plate) matByName.mat_cam_top_plate.color.set(p.plate);
        if (matByName.mat_cam_dark_metal) matByName.mat_cam_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
        if (matByName.mat_cam_strap) matByName.mat_cam_strap.color.set(p.strap);
        if (matByName.mat_cam_accent) matByName.mat_cam_accent.color.set(aHex);
        if (matByName.mat_cam_optic_core) {
            setDayEmissive(matByName.mat_cam_optic_core, gHex, 0.15);
            setNightEmissive(matByName.mat_cam_optic_core, gHex, 0.95);
        }
        if (matByName.mat_cam_tally_led) {
            setDayEmissive(matByName.mat_cam_tally_led, '#FF3B6B', 0.32);
            setNightEmissive(matByName.mat_cam_tally_led, gHex, 1.65);
        }
    });

    const smooth = roleProfile.smoothness;
    const bodyGroup = new THREE.Group();
    bodyGroup.name = 'camera_body_group';
    animGroup.add(bodyGroup);

    // 1. Primary Chassis: Baseplate, Leatherette Core, Top Plate & Rubber Feet
    const basePlate = markNamedPart(makeMesh(
        'camera_base_plate',
        makeRoundedBox(L.bodyW - 0.012 * S, L.basePlateH, L.bodyD - 0.012 * S, 0.022 * S, 3, smooth),
        matPlate
    ));
    basePlate.position.set(0, L.footH + L.basePlateH * 0.5, 0);
    bodyGroup.add(basePlate);

    const chassisCore = markNamedPart(makeMesh(
        'camera_chassis_core',
        makeRoundedBox(L.bodyW, L.coreH, L.bodyD, 0.036 * S, 3, 2.55),
        matLeather
    ));
    chassisCore.position.set(0, L.bodyY, 0);
    bodyGroup.add(chassisCore);

    const topPlate = markNamedPart(makeMesh(
        'camera_top_plate',
        makeRoundedBox(L.bodyW - 0.014 * S, L.topPlateH, L.bodyD - 0.014 * S, 0.024 * S, 3, smooth),
        matPlate
    ));
    topPlate.position.set(0, L.topDeckY - L.topPlateH * 0.5, 0);
    bodyGroup.add(topPlate);

    const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.012 * S, 0.075 * S, 0.010 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`camera_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.bodyW * 0.39), (L.footH + 0.012 * S) * 0.5, sz * (L.bodyD * 0.34));
            bodyGroup.add(foot);
        }
    }
    footGeo.dispose();

    const tripodCollar = makeMesh(
        'camera_tripod_socket',
        makeLatheProfile([
            [0, -0.008 * S], [0.056 * S, -0.008 * S], [0.056 * S, 0.006 * S],
            [0.032 * S, 0.006 * S], [0.028 * S, 0.001 * S], [0, 0.001 * S]
        ], 16),
        matDarkMetal
    );
    tripodCollar.rotation.x = Math.PI;
    tripodCollar.position.set(L.lensX, L.footH + 0.004 * S, 0);
    bodyGroup.add(tripodCollar);

    // 2. Sculpted Ergonomic Right-Hand Grip (-X) & Front Accents
    const gripBody = markNamedPart(makeMesh(
        'camera_hand_grip',
        makeRoundedBox(L.gripW, L.coreH * 0.94, L.gripD, 0.042 * S, 3, 2.35),
        matRubber
    ));
    gripBody.position.set(L.gripX, L.bodyY - 0.005 * S, L.bodyD * 0.5 + L.gripD * 0.36);
    bodyGroup.add(gripBody);

    const gripShoulder = makeMesh(
        'camera_grip_shoulder',
        makeRoundedBox(L.gripW * 0.92, L.topPlateH * 0.92, L.gripD * 0.85, 0.028 * S, 2, 2.4),
        matPlate
    );
    gripShoulder.position.set(L.gripX, L.topDeckY - L.topPlateH * 0.52, L.bodyD * 0.5 + L.gripD * 0.24);
    bodyGroup.add(gripShoulder);

    const gripAccentStripe = makeMesh(
        'camera_grip_accent_stripe',
        makeRoundedBox(0.022 * S, L.coreH * 0.62, 0.020 * S, 0.007 * S, 2, 2.5),
        matAccent
    );
    gripAccentStripe.position.set(L.gripX + L.gripW * 0.32, L.bodyY + 0.02 * S, L.bodyD * 0.5 + L.gripD * 0.78);
    bodyGroup.add(gripAccentStripe);

    const frontDial = makeMesh(
        'camera_front_command_dial',
        makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.042 * S, 0.012 * S],
            [0.042 * S, 0.032 * S], [0.036 * S, 0.040 * S], [0, 0.040 * S]
        ], 18),
        matDarkMetal
    );
    frontDial.rotation.x = Math.PI * 0.34;
    frontDial.position.set(L.gripX, L.topDeckY - 0.055 * S, L.bodyD * 0.5 + L.gripD * 0.58);
    bodyGroup.add(frontDial);

    const flashRecess = makeMesh(
        'camera_af_flash_housing',
        makeRecessedPanel(0.145 * S, 0.088 * S, 0.034 * S, 0.018 * S, 0.020 * S, 0.006 * S),
        matDarkMetal
    );
    flashRecess.position.set(0.32 * S, L.topDeckY - L.topPlateH - 0.075 * S, L.bodyD * 0.5 + 0.004 * S);
    bodyGroup.add(flashRecess);

    const flashGlass = makeMesh(
        'camera_af_flash_glass',
        makeRoundedBox(0.105 * S, 0.050 * S, 0.016 * S, 0.005 * S, 2, 2.5),
        matGlass,
        false
    );
    flashGlass.position.set(0.32 * S, L.topDeckY - L.topPlateH - 0.075 * S, L.bodyD * 0.5 + 0.012 * S);
    bodyGroup.add(flashGlass);

    const afAssistLed = makeMesh(
        'camera_af_assist_led',
        new THREE.SphereGeometry(0.016 * S, 10, 8),
        matTallyLed,
        false
    );
    afAssistLed.position.set(-0.22 * S, L.topDeckY - L.topPlateH - 0.068 * S, L.bodyD * 0.5 + 0.005 * S);
    bodyGroup.add(afAssistLed);

    const lensReleaseBtn = makeMesh(
        'camera_lens_release_btn',
        makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]
        ], 14),
        matAccent
    );
    lensReleaseBtn.rotation.x = Math.PI * 0.5;
    lensReleaseBtn.position.set(-0.215 * S, L.lensY - 0.075 * S, L.bodyD * 0.5 - 0.004 * S);
    bodyGroup.add(lensReleaseBtn);

    // 3. Top Pentaprism / EVF Housing, Hot Shoe, Dials & OLED Readout
    const evfHousing = markNamedPart(makeMesh(
        'camera_evf_pentaprism',
        makeRoundedBox(L.evfW, L.evfH, L.evfD, 0.032 * S, 3, 2.45, 0.80),
        matPlate
    ));
    evfHousing.position.set(L.lensX, L.topDeckY + L.evfH * 0.43, -0.012 * S);
    bodyGroup.add(evfHousing);

    const evfFrontBadge = makeMesh(
        'camera_evf_front_cap',
        makeRoundedBox(L.evfW * 0.62, L.evfH * 0.52, 0.032 * S, 0.012 * S, 2, 2.5),
        matDarkMetal
    );
    evfFrontBadge.position.set(L.lensX, L.topDeckY + L.evfH * 0.42, L.evfD * 0.45);
    bodyGroup.add(evfFrontBadge);

    const hotShoeBase = makeMesh(
        'camera_hot_shoe_base',
        makeRoundedBox(0.155 * S, 0.022 * S, 0.145 * S, 0.006 * S, 2, 2.5),
        matDarkMetal
    );
    hotShoeBase.position.set(L.lensX, L.evfTopY + 0.004 * S, -0.012 * S);
    bodyGroup.add(hotShoeBase);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `camera_hot_shoe_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, 0.020 * S, 0.132 * S, 0.005 * S, 2, 2.5),
            matPlate
        );
        rail.position.set(L.lensX + sx * 0.064 * S, L.evfTopY + 0.018 * S, -0.012 * S);
        bodyGroup.add(rail);
    }

    const modeDial = markNamedPart(makeMesh(
        'camera_mode_dial',
        makeLatheProfile([
            [0, 0], [L.rModeDial * 1.04, 0], [L.rModeDial * 1.04, 0.016 * S],
            [L.rModeDial, 0.020 * S], [L.rModeDial, 0.068 * S],
            [L.rModeDial * 0.90, 0.076 * S], [0, 0.076 * S]
        ], 24),
        matDarkMetal
    ));
    modeDial.position.set(-0.22 * S, L.topDeckY - 0.008 * S, -0.025 * S);
    bodyGroup.add(modeDial);

    const matModeDialDecal = makeCanvasDecal('mat_cam_mode_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#CFD6DE';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        const labels = ['M', 'S', 'A', 'P', 'AUTO', 'C1', 'C2', 'VID'];
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < labels.length; i++) {
            const ang = (i / labels.length) * Math.PI * 2 - Math.PI * 0.5;
            const lx = cx + Math.cos(ang) * w * 0.30;
            const ly = cy + Math.sin(ang) * h * 0.30;
            ctx2d.fillStyle = labels[i] === 'AUTO' ? '#FF9E2C' : '#F0F4F8';
            ctx2d.fillText(labels[i], lx, ly, 52);
        }
        ctx2d.fillStyle = accentHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('camera_mode_dial_face', modeDial, matModeDialDecal, [L.rModeDial * 1.62, L.rModeDial * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    const expDial = makeMesh(
        'camera_exposure_dial',
        makeLatheProfile([
            [0, 0], [L.rExpDial, 0], [L.rExpDial, 0.052 * S],
            [L.rExpDial * 0.88, 0.058 * S], [0, 0.058 * S]
        ], 20),
        matDarkMetal
    );
    expDial.position.set(0.32 * S, L.topDeckY - 0.008 * S, -0.02 * S);
    bodyGroup.add(expDial);

    const shutterCollar = makeMesh(
        'camera_shutter_collar',
        makeLatheProfile([
            [0, 0], [L.rShutter * 1.48, 0], [L.rShutter * 1.40, 0.026 * S],
            [L.rShutter * 1.15, 0.032 * S], [0, 0.032 * S]
        ], 18),
        matDarkMetal
    );
    shutterCollar.position.set(L.gripX, L.topDeckY - 0.008 * S, L.bodyD * 0.24);
    bodyGroup.add(shutterCollar);

    const shutterBtn = markNamedPart(makeMesh(
        'camera_shutter_button',
        makeLatheProfile([
            [0, 0], [L.rShutter, 0], [L.rShutter, 0.032 * S],
            [L.rShutter * 0.82, 0.044 * S], [0, 0.046 * S]
        ], 18),
        matAccent
    ));
    shutterBtn.position.set(L.gripX, L.topDeckY + 0.016 * S, L.bodyD * 0.24);
    bodyGroup.add(shutterBtn);

    const topOledBezel = makeMesh(
        'camera_top_oled_bezel',
        makeRoundedBox(0.145 * S, 0.020 * S, 0.092 * S, 0.006 * S, 2, 2.5),
        matDarkMetal
    );
    topOledBezel.position.set(-0.34 * S, L.topDeckY + 0.002 * S, -0.045 * S);
    bodyGroup.add(topOledBezel);

    const matTopOled = makeCanvasDecal('mat_cam_top_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A0E14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('1/500  F2.8', 18, 52, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ISO 400  RAW', 18, 98, w - 36);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('camera_top_oled_screen', topOledBezel, matTopOled, [0.122 * S, 0.070 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    // 4. Rear Live-View LCD, Eyecup & Tactile Controls (-Z Back 3/4 Polish)
    const lcdBezel = markNamedPart(makeMesh(
        'camera_rear_lcd_bezel',
        makeRecessedPanel(0.56 * S, 0.36 * S, 0.036 * S, 0.032 * S, 0.018 * S, 0.008 * S),
        matDarkMetal
    ));
    lcdBezel.rotation.y = Math.PI;
    lcdBezel.position.set(0.12 * S, L.bodyY - 0.01 * S, -L.bodyD * 0.5 - 0.006 * S);
    bodyGroup.add(lcdBezel);

    const lcdScreenBacking = makeMesh(
        'camera_rear_lcd_backing',
        makeRoundedBox(0.49 * S, 0.295 * S, 0.016 * S, 0.004 * S, 2, 2.5),
        matRubber
    );
    lcdScreenBacking.position.set(0.12 * S, L.bodyY - 0.01 * S, -L.bodyD * 0.5 - 0.010 * S);
    bodyGroup.add(lcdScreenBacking);

    const matLcdHud = makeCanvasDecal('mat_cam_lcd_hud_decal', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#132238');
        grad.addColorStop(0.55, '#1D3557');
        grad.addColorStop(1, '#0D1520');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx2d.lineWidth = 2;
        for (const f of [1 / 3, 2 / 3]) {
            ctx2d.beginPath(); ctx2d.moveTo(w * f, 0); ctx2d.lineTo(w * f, h); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(0, h * f); ctx2d.lineTo(w, h * f); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.37, h * 0.30, w * 0.26, h * 0.36);

        ctx2d.fillStyle = 'rgba(0,0,0,0.55)';
        ctx2d.fillRect(0, 0, w, 42);
        ctx2d.fillRect(0, h - 46, w, 46);
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(30, 21, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('REC 00:14:28   4K60', 48, 28, 320);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 68, 12, 46, 18);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('1/500  F2.8  ISO400  +0.3EV', 22, h - 16, w - 44);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('camera_rear_lcd_face', lcdScreenBacking, matLcdHud, [0.47 * S, 0.275 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: bodyGroup
    });

    const eyecup = makeMesh(
        'camera_evf_eyecup',
        makeRecessedPanel(0.185 * S, 0.125 * S, 0.056 * S, 0.026 * S, 0.032 * S, 0.012 * S),
        matRubber
    );
    eyecup.rotation.y = Math.PI;
    eyecup.position.set(L.lensX, L.topDeckY + L.evfH * 0.40, -L.evfD * 0.5 - 0.018 * S);
    bodyGroup.add(eyecup);

    const eyecupGlass = makeMesh(
        'camera_evf_eyecup_glass',
        makeRoundedBox(0.11 * S, 0.068 * S, 0.014 * S, 0.004 * S, 2, 2.5),
        matGlass,
        false
    );
    eyecupGlass.position.set(L.lensX, L.topDeckY + L.evfH * 0.40, -L.evfD * 0.5 - 0.012 * S);
    bodyGroup.add(eyecupGlass);

    const thumbRest = makeMesh(
        'camera_rear_thumb_rest',
        makeRoundedBox(0.19 * S, 0.062 * S, 0.044 * S, 0.018 * S, 2, 2.4),
        matRubber
    );
    thumbRest.position.set(-0.33 * S, L.topDeckY - L.topPlateH - 0.052 * S, -L.bodyD * 0.5 - 0.014 * S);
    bodyGroup.add(thumbRest);

    const dpadWheel = makeMesh(
        'camera_rear_dpad_wheel',
        makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.082 * S, 0.018 * S],
            [0.072 * S, 0.026 * S], [0, 0.026 * S]
        ], 20),
        matDarkMetal
    );
    dpadWheel.rotation.x = -Math.PI * 0.5;
    dpadWheel.position.set(-0.31 * S, L.bodyY - 0.055 * S, -L.bodyD * 0.5 + 0.002 * S);
    bodyGroup.add(dpadWheel);

    const dpadCenterBtn = makeMesh(
        'camera_rear_ok_btn',
        makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.030 * S, 0.024 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
        ], 14),
        matPlate
    );
    dpadCenterBtn.rotation.x = -Math.PI * 0.5;
    dpadCenterBtn.position.set(-0.31 * S, L.bodyY - 0.055 * S, -L.bodyD * 0.5 - 0.008 * S);
    bodyGroup.add(dpadCenterBtn);

    const rearBtnGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.020 * S], [0.017 * S, 0.025 * S], [0, 0.025 * S]
    ], 12);
    for (const [idx, bx] of [-0.25 * S, -0.37 * S].entries()) {
        const btn = makeMesh(`camera_rear_func_btn_${idx}`, rearBtnGeo, idx === 0 ? matTallyLed : matDarkMetal);
        btn.rotation.x = -Math.PI * 0.5;
        btn.position.set(bx, L.bodyY + 0.085 * S, -L.bodyD * 0.5 + 0.002 * S);
        bodyGroup.add(btn);
    }
    rearBtnGeo.dispose();

    // 5. Side I/O Port Door (+X) & Strap Lugs (+X / -X)
    const ioDoor = makeMesh(
        'camera_side_io_door',
        makeRoundedBox(0.026 * S, 0.22 * S, 0.15 * S, 0.008 * S, 2, 2.5),
        matRubber
    );
    ioDoor.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyY - 0.015 * S, -0.01 * S);
    bodyGroup.add(ioDoor);

    const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`camera_strap_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matPlate);
        lug.rotation.y = Math.PI * 0.5;
        lug.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.topDeckY - L.topPlateH - 0.055 * S, 0.015 * S);
        bodyGroup.add(lug);
    }
    lugGeo.dispose();

    // 6. Multi-Stage Optical Lens Assembly (+Z) with Focus Ring Pivot & Energy/Optic Core Pivot
    const lensGroup = new THREE.Group();
    lensGroup.name = 'camera_lens_group';
    animGroup.add(lensGroup);

    const lensMountFlange = markNamedPart(makeMesh(
        'camera_lens_mount_flange',
        makeLatheProfile([
            [0, -0.018 * S], [L.rLensBase * 1.04, -0.018 * S],
            [L.rLensBase * 1.04, 0.028 * S], [L.rLensBase * 0.96, 0.044 * S],
            [0, 0.044 * S]
        ], 28),
        matPlate
    ));
    lensMountFlange.rotation.x = Math.PI * 0.5;
    lensMountFlange.position.set(L.lensX, L.lensY, L.lensZ0);
    lensGroup.add(lensMountFlange);

    const barrelRearLen = L.lensLen * 0.42;
    const barrelRear = markNamedPart(makeMesh(
        'camera_lens_barrel_rear',
        makeLatheProfile([
            [0, 0], [L.rLensMid, 0], [L.rLensMid, barrelRearLen],
            [L.rLensFront * 0.96, barrelRearLen + 0.018 * S], [0, barrelRearLen + 0.018 * S]
        ], 28),
        matDarkMetal
    ));
    barrelRear.rotation.x = Math.PI * 0.5;
    barrelRear.position.set(L.lensX, L.lensY, L.lensZ0 + 0.032 * S);
    lensGroup.add(barrelRear);

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.lensX, L.lensY, L.lensZ0 + 0.032 * S + barrelRearLen * 0.92], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const focusRingLen = L.lensLen * 0.44;
    const focusRing = makeMesh(
        'camera_lens_focus_ring',
        makeLatheProfile([
            [0, -focusRingLen * 0.45], [L.rLensMid * 1.03, -focusRingLen * 0.45],
            [L.rLensMid * 1.05, -focusRingLen * 0.35], [L.rLensMid * 1.05, focusRingLen * 0.35],
            [L.rLensMid * 1.02, focusRingLen * 0.45], [0, focusRingLen * 0.45]
        ], 28),
        matRubber
    );
    focusRing.rotation.x = Math.PI * 0.5;
    ring1Pivot.add(focusRing);

    const ribGeo = makeRoundedBox(0.014 * S, 0.016 * S, focusRingLen * 0.72, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const rib = makeMesh(`camera_focus_rib_${i}`, ribGeo, matDarkMetal);
        rib.position.set(Math.cos(ang) * L.rLensMid * 1.045, Math.sin(ang) * L.rLensMid * 1.045, 0);
        rib.rotation.z = ang;
        ring1Pivot.add(rib);
    }
    ribGeo.dispose();

    const frontBarrelZ = L.lensZ0 + 0.032 * S + L.lensLen * 0.78;
    const accentCollar = makeMesh(
        'camera_lens_accent_ring',
        makeLatheProfile([
            [0, 0], [L.rLensFront * 1.02, 0], [L.rLensFront * 1.02, 0.022 * S], [0, 0.022 * S]
        ], 28),
        matAccent
    );
    accentCollar.rotation.x = Math.PI * 0.5;
    accentCollar.position.set(L.lensX, L.lensY, frontBarrelZ - 0.010 * S);
    lensGroup.add(accentCollar);

    const frontBezel = markNamedPart(makeMesh(
        'camera_lens_front_bezel',
        makeLatheProfile([
            [0, 0], [L.rLensFront, 0], [L.rLensFront, L.lensLen * 0.24],
            [L.rGlass * 1.12, L.lensLen * 0.24], [L.rGlass * 1.02, L.lensLen * 0.12],
            [0, L.lensLen * 0.12]
        ], 28),
        matDarkMetal
    ));
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(L.lensX, L.lensY, frontBarrelZ + 0.008 * S);
    lensGroup.add(frontBezel);

    const frontGlassZ = frontBarrelZ + 0.008 * S + L.lensLen * 0.14;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.lensY, frontGlassZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const opticInnerCore = makeMesh(
        'camera_optic_inner_core',
        makeLatheProfile([
            [0, -0.018 * S], [L.rGlass * 0.94, -0.018 * S],
            [L.rGlass * 0.90, 0.008 * S], [L.rGlass * 0.55, 0.024 * S], [0, 0.028 * S]
        ], 24),
        matOpticCore,
        false
    );
    opticInnerCore.rotation.x = Math.PI * 0.5;
    corePivot.add(opticInnerCore);

    const apertureRing = makeMesh(
        'camera_optic_aperture_ring',
        bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGlass * 0.62, 0.014 * S, 8, 20)),
        matPlate
    );
    apertureRing.position.set(0, 0, 0.016 * S);
    corePivot.add(apertureRing);

    const frontGlassDome = markNamedPart(makeMesh(
        'camera_lens_front_glass',
        makeLatheProfile([
            [0, 0], [L.rGlass * 1.04, 0], [L.rGlass * 1.04, 0.010 * S],
            [L.rGlass * 0.78, 0.034 * S], [L.rGlass * 0.40, 0.048 * S], [0, 0.052 * S]
        ], 24),
        matGlass,
        false
    ));
    frontGlassDome.rotation.x = Math.PI * 0.5;
    frontGlassDome.position.set(L.lensX, L.lensY, frontGlassZ + 0.006 * S);
    lensGroup.add(frontGlassDome);

    // 7. Structure Knob A: Sculpted Petal Lens Hood
    if (L.hasLensHood) {
        const hoodZ = frontBarrelZ + 0.008 * S + L.lensLen * 0.21;
        const hoodCollar = markNamedPart(makeMesh(
            'camera_hood_collar',
            makeLatheProfile([
                [L.rLensFront * 0.96, -0.014 * S], [L.rLensFront * 1.08, -0.014 * S],
                [L.rLensFront * 1.12, 0.032 * S], [L.rLensFront * 1.02, 0.032 * S],
                [L.rLensFront * 0.96, -0.014 * S]
            ], 28),
            matDarkMetal
        ));
        hoodCollar.rotation.x = Math.PI * 0.5;
        hoodCollar.position.set(L.lensX, L.lensY, hoodZ);
        lensGroup.add(hoodCollar);

        const petalConfigs = [
            { ang: 0, len: 0.095 * S, w: 0.145 * S },
            { ang: Math.PI * 0.5, len: 0.125 * S, w: 0.165 * S },
            { ang: Math.PI, len: 0.095 * S, w: 0.145 * S },
            { ang: Math.PI * 1.5, len: 0.125 * S, w: 0.165 * S }
        ];
        for (const [idx, cfg] of petalConfigs.entries()) {
            const petal = makeMesh(
                `camera_hood_petal_${idx}`,
                makeRoundedBox(0.022 * S, cfg.w, cfg.len, 0.007 * S, 2, 2.5),
                matRubber
            );
            const rPetal = L.rLensFront * 1.07;
            petal.position.set(
                L.lensX + Math.cos(cfg.ang) * rPetal,
                L.lensY + Math.sin(cfg.ang) * rPetal,
                hoodZ + 0.022 * S + cfg.len * 0.42
            );
            petal.rotation.z = cfg.ang;
            lensGroup.add(petal);
        }
    }

    // 8. Structure Knob B: Ergonomic Leather Hand Wrist Strap (-X)
    if (L.hasWristStrap) {
        const lugX = -(L.bodyW * 0.5 + 0.016 * S);
        const lugY = L.topDeckY - L.topPlateH - 0.055 * S;
        const strapPts = [
            [lugX, lugY, 0.015 * S],
            [lugX - 0.09 * S, lugY - 0.02 * S, -0.02 * S],
            [lugX - 0.17 * S, lugY - 0.15 * S, -0.06 * S],
            [lugX - 0.15 * S, lugY - 0.30 * S, -0.03 * S],
            [lugX - 0.05 * S, lugY - 0.34 * S, 0.02 * S],
            [lugX + 0.01 * S, lugY - 0.25 * S, 0.04 * S],
            [lugX - 0.04 * S, lugY - 0.10 * S, 0.03 * S],
            [lugX, lugY, 0.015 * S]
        ];
        const wristStrap = markNamedPart(makeMesh(
            'camera_wrist_strap',
            makeTaperedTube(strapPts, 0.016 * S, 24, 8, {
                profile: 'strap', aspect: 2.2, widthHint: [0, 0, 1], closed: false
            }),
            matStrap
        ));
        bodyGroup.add(wristStrap);

        const strapKeeper = makeMesh(
            'camera_strap_keeper',
            makeRoundedBox(0.042 * S, 0.036 * S, 0.052 * S, 0.008 * S, 2, 2.5),
            matPlate
        );
        strapKeeper.position.set(lugX - 0.065 * S, lugY - 0.035 * S, 0.004 * S);
        bodyGroup.add(strapKeeper);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.evfTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [L.lensX, L.evfTopY + 0.028 * S, -0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bodyGroup, { name: 'col_camera_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lensGroup, { name: 'col_camera_lens', type: 'box', parentNode: animGroup, layer: 'prop' });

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