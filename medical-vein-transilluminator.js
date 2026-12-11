// Asset: medical_vein_transilluminator | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical-grade handheld NIR/LED medical vein transilluminator with C-shaped horseshoe emitter ring & calibration dock.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'medical_vein_transilluminator',
    name: 'Medical Vein Transilluminator',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_diagnostic', 'optical_transilluminator'],
    sceneTags: ['medical', 'clinical', 'lab', 'vein', 'transilluminator', 'diagnostic', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_teal', 'icu_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.26, step: 0.02 },
        ledPodCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasGlareShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Pro', values: { colorway: 'clinical_white', accentColor: '', bodyDepth: 0.20, ledPodCount: 8, hasGlareShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Unit', values: { colorway: 'surgical_teal', accentColor: '', bodyDepth: 0.16, ledPodCount: 6, hasGlareShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy ICU Diagnostic', values: { colorway: 'icu_graphite', accentColor: '', bodyDepth: 0.26, ledPodCount: 10, hasGlareShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Active NIR Scan Mode', values: { colorway: 'clinical_white', accentColor: '#FF3B6B', bodyDepth: 0.22, ledPodCount: 8, hasGlareShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Ring Surgical Teal', values: { colorway: 'surgical_teal', accentColor: '#00E5FF', bodyDepth: 0.18, ledPodCount: 10, hasGlareShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['infrared_ear_thermometer', 'pulse_oximeter_pod', 'portable_ultrasound_probe', 'clinical_centrifuge_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'icu_graphite'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.16, 0.26, 0.20);
    const ledPodCount = clampInt(options.ledPodCount, 6, 10, 8);
    const hasGlareShield = options.hasGlareShield !== undefined ? Boolean(options.hasGlareShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, ledPodCount, hasGlareShield, nightMode, scale: S });

    const PALETTES = {
        clinical_white: { body: '#EEF3F7', trim: '#2E3642', metal: '#B8C4D0', plinth: '#232933', glow: '#FF3B6B', secondaryGlow: '#FF9E2C' },
        surgical_teal: { body: '#D9ECEA', trim: '#233B42', metal: '#B4C4CC', plinth: '#1E2D33', glow: '#00E5FF', secondaryGlow: '#FF9E2C' },
        icu_graphite: { body: '#4A5360', trim: '#222730', metal: '#C2CCD6', plinth: '#1C2028', glow: '#FF9E2C', secondaryGlow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        stanchionH: 0.18 * S,
        handleW: 0.24 * S,
        handleH: 0.34 * S,
        bodyD: bodyDepth * S,
        handleY: (0.14 + 0.15 + 0.17) * S,
        headW: 0.34 * S,
        headH: 0.26 * S,
        headD: bodyDepth * 1.12 * S,
        headY: (0.14 + 0.15 + 0.34 + 0.115) * S,
        screenW: 0.22 * S,
        screenH: 0.13 * S,
        rRing: 0.155 * S,
        ringTubeR: 0.026 * S,
        ringCenterY: (0.14 + 0.15 + 0.34 + 0.245 + 0.055) * S,
        ringCenterZ: 0.16 * S,
        ledPodCount,
        hasGlareShield
    });

    const matBody = makeMat('mat_vein_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
    });
    const matGrip = makeMat('mat_vein_grip', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_vein_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_vein_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_vein_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_vein_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_vein_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSecondaryGlow = makeMat('mat_vein_amber_led', 'emissive_core', {
        color: pal.secondaryGlow, roughness: 0.12, metalness: 0.06,
        emissive: pal.secondaryGlow, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: pal.secondaryGlow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.secondaryGlow, nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vein_body) matByName.mat_vein_body.color.set(p.body);
        if (matByName.mat_vein_grip) matByName.mat_vein_grip.color.set(p.trim);
        if (matByName.mat_vein_plinth) matByName.mat_vein_plinth.color.set(p.plinth);
        if (matByName.mat_vein_steel) matByName.mat_vein_steel.color.set(p.metal);
        if (matByName.mat_vein_glow) {
            matByName.mat_vein_glow.color.set(g);
            setDayEmissive(matByName.mat_vein_glow, g, 0.42);
            setNightEmissive(matByName.mat_vein_glow, g, 1.55);
        }
        if (matByName.mat_vein_amber_led) {
            matByName.mat_vein_amber_led.color.set(p.secondaryGlow);
            setDayEmissive(matByName.mat_vein_amber_led, p.secondaryGlow, 0.35);
            setNightEmissive(matByName.mat_vein_amber_led, p.secondaryGlow, 1.35);
        }
    });

    // 1. Calibration & Charging Cradle Plinth
    const plinth = markNamedPart(makeMesh(
        'charging_dock_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const dockBay = makeMesh(
        'dock_charging_bay',
        makeRecessedPanel(0.32 * S, 0.036 * S, 0.24 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
        matSteel
    );
    dockBay.position.set(0, L.plinthH + 0.008 * S, -0.02 * S);
    animGroup.add(dockBay);

    const pogoGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.007 * S, 0.020 * S], [0, 0.022 * S]], 10);
    for (let i = -1; i <= 1; i++) {
        const pin = makeMesh(`dock_pogo_pin_${i + 2}`, pogoGeo, matGold);
        pin.position.set(i * 0.042 * S, L.plinthH + 0.006 * S, 0.055 * S);
        animGroup.add(pin);
    }
    pogoGeo.dispose();

    // Front Spec Plaque mounted strictly on plinth outer +Z bounds
    const plaqueHousing = markNamedPart(makeMesh(
        'dock_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.092 * S, 0.040 * S, 0.011 * S, 2, 2.55),
        matSteel
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_vein_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F2FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('VEIN-NIR 850', 28, 66, w - 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('TRANSILLUMINATOR', 28, 114, w - 56);
        ctx2d.beginPath();
        ctx2d.arc(w - 52, 54, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 152,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Cradle Stanchion + Collars
    const stanchion = markNamedPart(makeMesh(
        'cradle_stanchion',
        makeRoundedBox(0.15 * S, L.stanchionH, 0.14 * S, 0.022 * S, 2, 2.5),
        matSteel
    ));
    stanchion.position.set(0, L.plinthH + 0.075 * S, -0.02 * S);
    animGroup.add(stanchion);

    const collarGeo = makeRoundedBox(0.20 * S, 0.032 * S, 0.18 * S, 0.012 * S, 2, 2.5);
    const collarBot = makeMesh('cradle_collar_bot', collarGeo, matBody);
    collarBot.position.set(0, L.plinthH + 0.022 * S, -0.02 * S);
    const collarTop = makeMesh('cradle_collar_top', collarGeo, matGrip);
    collarTop.position.set(0, L.plinthH + 0.155 * S, -0.02 * S);
    animGroup.add(collarBot, collarTop);
    collarGeo.dispose();

    // 2. Handheld Ergonomic Handle & Side Grips
    const handleBody = markNamedPart(makeMesh(
        'transilluminator_handle',
        makeRoundedBox(L.handleW, L.handleH, L.bodyD, 0.036 * S, 3, 2.55, 1.08),
        matBody
    ));
    handleBody.position.set(0, L.handleY, -0.02 * S);
    animGroup.add(handleBody);

    const sideGripGeo = makeRoundedBox(0.044 * S, L.handleH * 0.78, L.bodyD * 0.76, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const grip = makeMesh(`handle_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matGrip);
        grip.position.set(sx * (L.handleW * 0.5 - 0.005 * S), L.handleY - 0.01 * S, -0.02 * S);
        animGroup.add(grip);
    }
    sideGripGeo.dispose();

    // Tactile Clinical Control Buttons on Handle Front (+Z)
    const btnZ = -0.02 * S + L.bodyD * 0.5 + 0.005 * S;
    const btnPower = markNamedPart(makeMesh(
        'btn_power_switch',
        makeRoundedBox(0.064 * S, 0.042 * S, 0.026 * S, 0.009 * S, 2, 2.5),
        matGlow
    ));
    btnPower.position.set(0, L.handleY + 0.075 * S, btnZ);
    const btnMode = makeMesh(
        'btn_wavelength_toggle',
        makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matSecondaryGlow
    );
    btnMode.position.set(-0.046 * S, L.handleY - 0.005 * S, btnZ);
    const btnBoost = makeMesh(
        'btn_intensity_boost',
        makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matSteel
    );
    btnBoost.position.set(0.046 * S, L.handleY - 0.005 * S, btnZ);
    animGroup.add(btnPower, btnMode, btnBoost);

    // 3. Upper Optical Head Housing + Recessed OLED Telemetry Bay
    const headBody = markNamedPart(makeMesh(
        'optical_head_housing',
        makeRoundedBox(L.headW, L.headH, L.headD, 0.042 * S, 3, 2.55, 1.06),
        matBody
    ));
    headBody.position.set(0, L.headY, 0);
    animGroup.add(headBody);

    const oledRecess = markNamedPart(makeMesh(
        'oled_telemetry_bay',
        makeRecessedPanel(L.screenW + 0.054 * S, L.screenH + 0.050 * S, 0.034 * S, 0.024 * S, 0.020 * S, 0.006 * S),
        matGrip
    ));
    oledRecess.position.set(0, L.headY + 0.008 * S, L.headD * 0.5 - 0.002 * S);
    animGroup.add(oledRecess);

    const screenBacking = makeMesh(
        'oled_screen_backing',
        makeRoundedBox(L.screenW, L.screenH, 0.012 * S, 0.003 * S, 1, 2.2),
        matPlinth
    );
    screenBacking.position.set(0, L.headY + 0.008 * S, L.headD * 0.5 + 0.001 * S);
    animGroup.add(screenBacking);

    const matOled = makeCanvasDecal('mat_vein_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#09131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A52';
        ctx2d.lineWidth = 4;
        for (let gx = 48; gx < w; gx += 64) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 18); ctx2d.lineTo(gx, h - 18); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(26, h * 0.58);
        ctx2d.bezierCurveTo(w * 0.28, h * 0.25, w * 0.48, h * 0.80, w * 0.72, h * 0.44);
        ctx2d.lineTo(w - 26, h * 0.52);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('DEPTH 4.2mm', 24, 52, w - 140);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 92, 24, 68, 28);
        ctx2d.fillStyle = pal.secondaryGlow;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LED 94% | NIR', 24, h - 22, w - 48);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    mountSurfaceDecal('oled_telemetry_screen', screenBacking, matOled, [L.screenW * 0.90, L.screenH * 0.88], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const oledGlass = makeMesh(
        'oled_cover_glass',
        makeRoundedBox(L.screenW + 0.008 * S, L.screenH + 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.2),
        matGlass, false
    );
    oledGlass.position.set(0, L.headY + 0.008 * S, L.headD * 0.5 + 0.013 * S);
    animGroup.add(oledGlass);

    // Side Knurled Rotary Dimmer Dial (-X side)
    const rDial = 0.036 * S;
    const dialGeo = makeLatheProfile([
        [0, 0], [rDial * 0.85, 0], [rDial, 0.008 * S],
        [rDial, 0.030 * S], [rDial * 0.82, 0.038 * S], [0, 0.038 * S]
    ], 14);
    const dimmerDial = markNamedPart(makeMesh('rotary_dimmer_dial', dialGeo, matSteel));
    dimmerDial.rotation.z = Math.PI * 0.5;
    dimmerDial.position.set(-L.headW * 0.5 + 0.006 * S, L.headY, 0);
    animGroup.add(dimmerDial);

    // Opposite Side Status Vent Trim (+X side)
    const sideVent = makeMesh(
        'head_side_intake',
        makeRecessedPanel(0.030 * S, 0.12 * S, 0.095 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' }),
        matGrip
    );
    sideVent.position.set(L.headW * 0.5 - 0.004 * S, L.headY, 0);
    animGroup.add(sideVent);

    // Rear (-Z) Battery Bay, Heat-Sink Louvers, Hex Studs & Lanyard Loop
    const rearBay = markNamedPart(makeMesh(
        'rear_battery_vent_bay',
        makeRecessedPanel(L.headW * 0.64, L.headH * 0.62, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matGrip
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.headY, -L.headD * 0.5 + 0.003 * S);
    animGroup.add(rearBay);

    const studGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`rear_hex_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matSteel);
            stud.rotation.x = Math.PI * 0.5;
            stud.position.set(sx * (L.headW * 0.38), L.headY + sy * (L.headH * 0.34), -L.headD * 0.5 - 0.002 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const lanyardPts = [
        [-0.042 * S, L.handleY - 0.11 * S, -0.02 * S - L.bodyD * 0.44],
        [-0.042 * S, L.handleY - 0.14 * S, -0.02 * S - L.bodyD * 0.58],
        [0, L.handleY - 0.155 * S, -0.02 * S - L.bodyD * 0.62],
        [0.042 * S, L.handleY - 0.14 * S, -0.02 * S - L.bodyD * 0.58],
        [0.042 * S, L.handleY - 0.11 * S, -0.02 * S - L.bodyD * 0.44]
    ];
    const lanyardLoop = makeMesh('rear_lanyard_loop', makeTaperedTube(lanyardPts, 0.010 * S, 14, 8), matSteel);
    animGroup.add(lanyardLoop);

    // 4. Neck Collar & Signature C-Shaped Horseshoe Transilluminator Ring
    const neckCollar = markNamedPart(makeMesh(
        'optical_neck_collar',
        makeRoundedBox(0.18 * S, 0.075 * S, 0.15 * S, 0.018 * S, 2, 2.5),
        matSteel
    ));
    neckCollar.position.set(0, L.headY + L.headH * 0.5 + 0.022 * S, 0.015 * S);
    animGroup.add(neckCollar);

    const cArcPts = [];
    const cArcSteps = 22;
    const startDeg = 32;
    const endDeg = 328;
    for (let i = 0; i <= cArcSteps; i++) {
        const deg = startDeg + (endDeg - startDeg) * (i / cArcSteps);
        const rad = deg * Math.PI / 180;
        cArcPts.push([
            Math.sin(rad) * L.rRing,
            L.ringCenterY,
            L.ringCenterZ + Math.cos(rad) * L.rRing
        ]);
    }
    const cRingOuter = markNamedPart(makeMesh(
        'c_ring_optical_head',
        makeTaperedTube(cArcPts, L.ringTubeR, 30, 12, { profile: 'd_trim', aspect: 1.25, widthHint: [0, 1, 0] }),
        matBody
    ));
    animGroup.add(cRingOuter);

    const innerBezelPts = cArcPts.map(([px, py, pz]) => [
        px * 0.88,
        py - 0.010 * S,
        L.ringCenterZ + (pz - L.ringCenterZ) * 0.88
    ]);
    const cRingBezel = makeMesh(
        'c_ring_inner_bezel',
        makeTaperedTube(innerBezelPts, 0.013 * S, 24, 8, { widthHint: [0, 1, 0] }),
        matSteel
    );
    animGroup.add(cRingBezel);

    // Reinforcement Struts from Upper Head Shoulders to C-Ring Flanks
    for (const sx of [-1, 1]) {
        const flankRad = (sx > 0 ? 128 : 232) * Math.PI / 180;
        const pHead = [sx * (L.headW * 0.36), L.headY + L.headH * 0.42, 0.02 * S];
        const pRing = [Math.sin(flankRad) * L.rRing, L.ringCenterY, L.ringCenterZ + Math.cos(flankRad) * L.rRing];
        makeStrutBetween(`c_ring_strut_${sx > 0 ? 'l' : 'r'}`, pHead, pRing, [0.015 * S, 0.012 * S], matSteel, {
            embed: 0.014 * S, radialSeg: 8, parent: animGroup
        });
    }

    // Dual-Wavelength LED Emitter Pods along the C-Ring Underside (driven by ledPodCount)
    const rPod = 0.016 * S;
    const podHousingGeo = new THREE.CylinderGeometry(rPod, rPod * 1.15, 0.022 * S, 8);
    const podLensGeo = new THREE.SphereGeometry(rPod * 0.78, 8, 6);
    for (let i = 0; i < L.ledPodCount; i++) {
        const t = L.ledPodCount > 1 ? i / (L.ledPodCount - 1) : 0.5;
        const deg = 44 + (316 - 44) * t;
        const rad = deg * Math.PI / 180;
        const px = Math.sin(rad) * (L.rRing * 0.94);
        const pz = L.ringCenterZ + Math.cos(rad) * (L.rRing * 0.94);

        const podHouse = makeMesh(`led_pod_housing_${i + 1}`, podHousingGeo, matGrip);
        podHouse.position.set(px, L.ringCenterY - 0.024 * S, pz);
        animGroup.add(podHouse);

        const podMat = i % 2 === 0 ? matGlow : matSecondaryGlow;
        const podLens = makeMesh(`led_emitter_lens_${i + 1}`, podLensGeo, podMat, false);
        podLens.position.set(px, L.ringCenterY - 0.035 * S, pz);
        animGroup.add(podLens);
    }
    podHousingGeo.dispose();
    podLensGeo.dispose();

    // 5. Optical Focal Reticle Core Pivot (inside C-Ring Aperture)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, L.ringCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const reticleMesh = makeMesh(
        'optical_focal_reticle',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))),
        matGlow, false
    );
    reticleMesh.userData.allowFloat = true;
    corePivot.add(reticleMesh);

    // 6. Optional Optical Glare Shield Shroud + Orbiting Calibration Scan Ring
    if (L.hasGlareShield) {
        const shieldPts = [];
        for (let i = 0; i <= 20; i++) {
            const deg = 38 + (322 - 38) * (i / 20);
            const rad = deg * Math.PI / 180;
            shieldPts.push([
                Math.sin(rad) * (L.rRing + 0.036 * S),
                L.ringCenterY + 0.016 * S,
                L.ringCenterZ + Math.cos(rad) * (L.rRing + 0.036 * S)
            ]);
        }
        const glareShield = markNamedPart(makeMesh(
            'optical_glare_shield',
            makeTaperedTube(shieldPts, 0.016 * S, 24, 8, { profile: 'strap', aspect: 1.8, widthHint: [0, 1, 0] }),
            matGlass, false
        ));
        animGroup.add(glareShield);

        for (const deg of [95, 265]) {
            const rad = deg * Math.PI / 180;
            const pA = [Math.sin(rad) * L.rRing, L.ringCenterY, L.ringCenterZ + Math.cos(rad) * L.rRing];
            const pB = [Math.sin(rad) * (L.rRing + 0.036 * S), L.ringCenterY + 0.016 * S, L.ringCenterZ + Math.cos(rad) * (L.rRing + 0.036 * S)];
            makeStrutBetween(`glare_shield_clip_${deg}`, pA, pB, 0.010 * S, matSteel, {
                embed: 0.010 * S, radialSeg: 8, parent: animGroup
            });
        }

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, L.ringCenterZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const scanRingGeo = new THREE.TorusGeometry(L.rRing * 0.62, 0.008 * S, 8, 24);
        const scanRing = makeMesh('optical_scan_reticle_ring', scanRingGeo, matGold, false);
        scanRing.rotation.x = Math.PI * 0.5;
        scanRing.userData.allowFloat = true;
        ringPivot.add(scanRing);
        scanRingGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.ringCenterY + 0.20 * S, L.ringCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleY, -0.02 * S], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_vein_transilluminator', type: 'box', parentNode: animGroup, layer: 'prop' });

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