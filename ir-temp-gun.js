// Asset: ir_temp_gun | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade contactless infrared temperature gun with backlit LCD, articulated trigger, optical IR bezel, optional dual-laser sight & charging dock.

export const meta = {
    id: 'ir_temp_gun',
    name: 'Infrared Temperature Gun',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_scanner', 'telemetry_display'],
    sceneTags: ['thermometer', 'temp_gun', 'infrared', 'medical', 'clinical', 'industrial', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'industrial_amber', 'lab_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.52, max: 0.76, step: 0.06 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasLaserSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Pro Docked',
            values: { colorway: 'clinical_white', accentColor: '', barrelLength: 0.62, hasChargingDock: true, hasLaserSight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Scanner',
            values: { colorway: 'lab_cobalt', accentColor: '', barrelLength: 0.52, hasChargingDock: false, hasLaserSight: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Industrial Heavy IR',
            values: { colorway: 'industrial_amber', accentColor: '', barrelLength: 0.76, hasChargingDock: true, hasLaserSight: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Backlit Telemetry',
            values: { colorway: 'clinical_white', accentColor: '#00E5FF', barrelLength: 0.62, hasChargingDock: true, hasLaserSight: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Freestanding Laser Unit',
            values: { colorway: 'industrial_amber', accentColor: '#FF5A36', barrelLength: 0.70, hasChargingDock: false, hasLaserSight: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pulse_oximeter_clip', 'smart_blood_pressure_monitor', 'digital_ear_thermometer', 'usb_charging_station_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'industrial_amber', 'lab_cobalt'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.52, 0.76, 0.62);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasLaserSight = options.hasLaserSight !== undefined ? Boolean(options.hasLaserSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasChargingDock, hasLaserSight, nightMode, scale: S });

    const PALETTES = {
        clinical_white: { body: '#EEF2F6', trim: '#2E3642', rubber: '#262C35', metal: '#B8C4D0', accent: '#2F6FD6', glow: '#00E5FF', laser: '#FF3B5C' },
        industrial_amber: { body: '#E5A11A', trim: '#252930', rubber: '#1F2329', metal: '#4A525E', accent: '#D6452F', glow: '#FF9E2C', laser: '#FF2E4D' },
        lab_cobalt: { body: '#D8E1EB', trim: '#243044', rubber: '#222833', metal: '#A8B6C8', accent: '#2F6FD6', glow: '#2CE5A7', laser: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const laserHex = resolveHex(accentColor, pal.laser);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasChargingDock ? 0.125 * S : 0;
    const gripBaseY = hasChargingDock ? dockH + 0.015 * S : 0;
    const barrelH = 0.255 * S;
    const barrelW = 0.225 * S;
    const barrelL = barrelLength * S;
    const barrelY = gripBaseY + 0.575 * S;
    const barrelRearZ = -barrelL * 0.40;
    const barrelFrontZ = barrelL * 0.60;

    const L = strictLayout({
        S,
        dockW: 0.54 * S,
        dockH,
        dockD: 0.62 * S,
        gripBaseY,
        gripW: 0.165 * S,
        barrelW,
        barrelH,
        barrelL,
        barrelY,
        barrelRearZ,
        barrelFrontZ,
        rNozzle: 0.088 * S,
        rLens: 0.056 * S,
        rPin: 0.011 * S,
        triggerPivotY: barrelY - barrelH * 0.42,
        triggerPivotZ: 0.115 * S
    });

    const matBody = makeMat('mat_gun_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_gun_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.12
    });
    const matRubber = makeMat('mat_gun_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_gun_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_gun_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.08
    });
    const matBaffle = makeMat('mat_gun_baffle', 'stone_mineral', {
        color: '#171B22', roughness: 0.90, metalness: 0.04
    });
    const matGlass = makeMat('mat_gun_glass', 'glass_clear', {
        color: '#9EE6FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_gun_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLaser = makeMat('mat_gun_laser', 'emissive_core', {
        color: laserHex, roughness: 0.10, metalness: 0.08,
        emissive: laserHex, emissiveIntensity: nightMode ? 1.60 : 0.45,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
        nightEmissive: laserHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matLcd = makeCanvasDecal('mat_gun_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1E2A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('BODY  ε=0.95', 32, 56, w * 0.56);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 138, 28, 102, 34);
        ctx2d.fillStyle = '#0B161E';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('NORMAL', w - 130, 52, 88);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 124px monospace';
        ctx2d.fillText('36.6°C', 32, 212, w - 64);
        ctx2d.fillStyle = '#6FB7D6';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HOLD   MEM 12   LASER ON', 32, h - 34, w - 64);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_gun_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('IR-900 PRO', 32, 74, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('±0.2°C  OPTICAL SCAN', 32, 124, w - 64);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.22, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        const lz = rHex(applied.accentColor, p.laser);
        if (matByName.mat_gun_body) matByName.mat_gun_body.color.set(p.body);
        if (matByName.mat_gun_trim) matByName.mat_gun_trim.color.set(p.trim);
        if (matByName.mat_gun_rubber) matByName.mat_gun_rubber.color.set(p.rubber);
        if (matByName.mat_gun_metal) matByName.mat_gun_metal.color.set(p.metal);
        if (matByName.mat_gun_accent) matByName.mat_gun_accent.color.set(p.accent);
        if (matByName.mat_gun_glow) {
            matByName.mat_gun_glow.color.set(g);
            setDayEmissive(matByName.mat_gun_glow, g, 0.40);
            setNightEmissive(matByName.mat_gun_glow, g, 1.45);
        }
        if (matByName.mat_gun_laser) {
            matByName.mat_gun_laser.color.set(lz);
            setDayEmissive(matByName.mat_gun_laser, lz, 0.45);
            setNightEmissive(matByName.mat_gun_laser, lz, 1.60);
        }
    });

    // 1. Optional Countertop Charging Dock
    if (hasChargingDock) {
        const dockBase = markNamedPart(makeMesh('temp_dock_base', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, roleProfile.smoothness), matRubber));
        dockBase.position.set(0, L.dockH * 0.5, 0);
        animGroup.add(dockBase);

        const dockDeck = makeMesh('temp_dock_deck', makeRoundedBox(L.dockW * 0.84, 0.026 * S, L.dockD * 0.84, 0.016 * S, 2, roleProfile.smoothness), matTrim);
        dockDeck.position.set(0, L.dockH + 0.004 * S, 0);
        animGroup.add(dockDeck);

        const cradleWallBack = makeMesh('temp_dock_cradle_back', makeRoundedBox(L.gripW * 1.38, 0.088 * S, 0.044 * S, 0.014 * S, 2, roleProfile.smoothness), matMetal);
        cradleWallBack.position.set(0, L.dockH + 0.046 * S, -0.175 * S);
        animGroup.add(cradleWallBack);

        for (const sx of [-1, 1]) {
            const cradleSide = makeMesh(`temp_dock_cradle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.074 * S, 0.25 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal);
            cradleSide.position.set(sx * (L.gripW * 0.68), L.dockH + 0.039 * S, -0.055 * S);
            animGroup.add(cradleSide);
        }

        const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.032 * S], [L.rPin * 0.55, 0.042 * S], [0, 0.042 * S]], 10);
        for (const px of [-0.036 * S, 0, 0.036 * S]) {
            const pin = makeMesh(`temp_dock_pogo_${px > 0 ? 'l' : (px < 0 ? 'r' : 'c')}`, pinGeo, matBrass);
            pin.position.set(px, L.dockH + 0.006 * S, 0.12 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        const dockLed = makeMesh('temp_dock_status_led', makeRoundedBox(0.18 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4), matGlow, false);
        dockLed.position.set(0, L.dockH + 0.014 * S, L.dockD * 0.41);
        animGroup.add(dockLed);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`temp_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.38), 0.012 * S, sz * (L.dockD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('temp_dock_plaque_bezel', makeRoundedBox(0.30 * S, 0.084 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('temp_dock_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    // 2. Sculpted Ergonomic Pistol Grip & Battery Heel
    const gripPts = [
        [-0.145 * S, L.gripBaseY + 0.025 * S],
        [0.035 * S, L.gripBaseY + 0.025 * S],
        [0.072 * S, L.gripBaseY + 0.165 * S],
        [0.105 * S, L.gripBaseY + 0.355 * S],
        [0.135 * S, L.barrelY - L.barrelH * 0.28],
        [-0.085 * S, L.barrelY - L.barrelH * 0.28],
        [-0.102 * S, L.gripBaseY + 0.345 * S],
        [-0.128 * S, L.gripBaseY + 0.175 * S]
    ];
    const gripCoreGeo = makeBeveledExtrude(gripPts, L.gripW, 0.022 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 3 });
    const gripCore = markNamedPart(makeMesh('temp_gun_grip_body', gripCoreGeo, matBody));
    animGroup.add(gripCore);

    const gripFoot = markNamedPart(makeMesh('temp_gun_battery_cap', makeRoundedBox(L.gripW * 1.22, 0.064 * S, 0.235 * S, 0.020 * S, 3, roleProfile.smoothness), matTrim));
    gripFoot.position.set(0, L.gripBaseY + 0.032 * S, -0.055 * S);
    animGroup.add(gripFoot);

    const batteryLatch = makeMesh('temp_gun_battery_latch', makeRoundedBox(0.062 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.5), matMetal);
    batteryLatch.position.set(0, L.gripBaseY + 0.042 * S, -0.172 * S);
    animGroup.add(batteryLatch);

    const gripPadPts = [
        [-0.118 * S, L.gripBaseY + 0.095 * S],
        [0.032 * S, L.gripBaseY + 0.095 * S],
        [0.088 * S, L.gripBaseY + 0.385 * S],
        [-0.075 * S, L.gripBaseY + 0.385 * S]
    ];
    const gripPadGeo = makeBeveledExtrude(gripPadPts, L.gripW + 0.022 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2 });
    const gripPad = markNamedPart(makeMesh('temp_gun_grip_overmold', gripPadGeo, matRubber));
    animGroup.add(gripPad);

    for (let i = 0; i < 3; i++) {
        const ribY = L.gripBaseY + (0.14 + i * 0.072) * S;
        const ribZ = (0.052 + i * 0.022) * S;
        const rib = makeMesh(`temp_gun_grip_rib_${i + 1}`, makeRoundedBox(L.gripW * 0.88, 0.022 * S, 0.034 * S, 0.008 * S, 2, 2.5), matTrim);
        rib.position.set(0, ribY, ribZ);
        animGroup.add(rib);
    }

    const lanyardPts = [
        [0, L.gripBaseY + 0.036 * S, -0.155 * S],
        [0, L.gripBaseY + 0.024 * S, -0.205 * S],
        [0, L.gripBaseY + 0.060 * S, -0.205 * S],
        [0, L.gripBaseY + 0.068 * S, -0.155 * S]
    ];
    const lanyardLoop = makeMesh('temp_gun_lanyard_loop', makeTaperedTube(lanyardPts, 0.011 * S, 12, 8, { profile: 'round' }), matMetal);
    animGroup.add(lanyardLoop);

    // 3. Articulated Scan Trigger & Trigger Guard
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    }));
    const trigPts = [
        [-0.016 * S, 0.020 * S],
        [0.036 * S, 0.016 * S],
        [0.056 * S, -0.052 * S],
        [0.028 * S, -0.128 * S],
        [-0.018 * S, -0.118 * S],
        [0.004 * S, -0.052 * S]
    ];
    const triggerBlade = makeMesh('temp_gun_trigger_blade', makeBeveledExtrude(trigPts, 0.064 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), matAccent);
    triggerPivot.add(triggerBlade);

    const guardPts = [
        [0, L.barrelY - L.barrelH * 0.44, L.barrelFrontZ * 0.56],
        [0, L.triggerPivotY - 0.125 * S, L.triggerPivotZ + 0.095 * S],
        [0, L.triggerPivotY - 0.165 * S, L.triggerPivotZ + 0.020 * S],
        [0, L.triggerPivotY - 0.145 * S, L.triggerPivotZ - 0.055 * S]
    ];
    const triggerGuard = markNamedPart(makeMesh('temp_gun_trigger_guard', makeTaperedTube(guardPts, 0.018 * S, 16, 8, { profile: 'strap', aspect: 1.8, widthHint: [1, 0, 0] }), matTrim));
    animGroup.add(triggerGuard);

    // 4. Sculpted Upper Sensor Barrel Housing
    const barrelPts = [
        [L.barrelRearZ, L.barrelY - L.barrelH * 0.44],
        [L.barrelFrontZ - 0.035 * S, L.barrelY - L.barrelH * 0.44],
        [L.barrelFrontZ, L.barrelY - L.barrelH * 0.24],
        [L.barrelFrontZ, L.barrelY + L.barrelH * 0.34],
        [L.barrelFrontZ - 0.06 * S, L.barrelY + L.barrelH * 0.50],
        [L.barrelRearZ + 0.04 * S, L.barrelY + L.barrelH * 0.50],
        [L.barrelRearZ, L.barrelY + L.barrelH * 0.32]
    ];
    const barrelGeo = makeBeveledExtrude(barrelPts, L.barrelW, 0.026 * S, { axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 3 });
    const barrelMesh = markNamedPart(makeMesh('temp_gun_barrel_shell', barrelGeo, matBody));
    animGroup.add(barrelMesh);

    const neckCollar = makeMesh('temp_gun_neck_collar', makeRoundedBox(L.barrelW * 0.96, 0.056 * S, 0.28 * S, 0.016 * S, 2, roleProfile.smoothness), matTrim);
    neckCollar.position.set(0, L.barrelY - L.barrelH * 0.45, 0.025 * S);
    animGroup.add(neckCollar);

    const topSpine = markNamedPart(makeMesh('temp_gun_top_spine', makeRoundedBox(0.115 * S, 0.036 * S, L.barrelL * 0.68, 0.014 * S, 2, roleProfile.smoothness), matTrim));
    topSpine.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.006 * S, L.barrelRearZ + L.barrelL * 0.44);
    animGroup.add(topSpine);

    const topLedStrip = makeMesh('temp_gun_top_led_bar', makeRoundedBox(0.052 * S, 0.018 * S, L.barrelL * 0.34, 0.006 * S, 2, 2.5), matGlow, false);
    topLedStrip.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.022 * S, L.barrelRearZ + L.barrelL * 0.30);
    animGroup.add(topLedStrip);

    // Side Recessed Vent Bays & Fastener Studs
    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideVent = makeMesh(
            `temp_gun_side_vent_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.028 * S, 0.095 * S, L.barrelL * 0.42, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matTrim
        );
        sideVent.position.set(sx * (L.barrelW * 0.5 + 0.004 * S), L.barrelY + 0.008 * S, L.barrelRearZ + L.barrelL * 0.48);
        animGroup.add(sideVent);

        const sideStripe = makeMesh(`temp_gun_side_accent_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.028 * S, L.barrelL * 0.32, 0.005 * S, 2, 2.4), matAccent);
        sideStripe.position.set(sx * (L.barrelW * 0.5 + 0.006 * S), L.barrelY - 0.068 * S, L.barrelRearZ + L.barrelL * 0.48);
        animGroup.add(sideStripe);

        for (const sz of [L.barrelRearZ + 0.09 * S, L.barrelFrontZ - 0.10 * S]) {
            const stud = makeMesh(`temp_gun_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.barrelW * 0.5 + 0.003 * S), L.barrelY + 0.072 * S, sz);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 5. Front Optical IR Sensor Nozzle & Energy Core (+Z)
    const shroudProfile = [
        [0, -0.025 * S],
        [L.rNozzle * 1.12, -0.025 * S],
        [L.rNozzle * 1.12, 0.018 * S],
        [L.rNozzle * 1.04, 0.042 * S],
        [L.rNozzle * 0.94, 0.066 * S],
        [L.rNozzle * 0.78, 0.066 * S],
        [L.rNozzle * 0.74, 0.012 * S],
        [0, 0.012 * S]
    ];
    const nozzleShroud = markNamedPart(makeMesh('temp_gun_ir_shroud', bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, 24), 0.12), matMetal));
    nozzleShroud.rotation.x = Math.PI * 0.5;
    nozzleShroud.position.set(0, L.barrelY + 0.010 * S, L.barrelFrontZ);
    animGroup.add(nozzleShroud);

    const baffleProfile = [
        [0, 0.005 * S],
        [L.rNozzle * 0.72, 0.005 * S],
        [L.rNozzle * 0.72, 0.046 * S],
        [L.rLens * 0.96, 0.046 * S],
        [L.rLens * 0.86, 0.018 * S],
        [0, 0.018 * S]
    ];
    const nozzleBaffle = makeMesh('temp_gun_ir_baffle', makeLatheProfile(baffleProfile, 20), matBaffle);
    nozzleBaffle.rotation.x = Math.PI * 0.5;
    nozzleBaffle.position.set(0, L.barrelY + 0.010 * S, L.barrelFrontZ);
    animGroup.add(nozzleBaffle);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.010 * S, L.barrelFrontZ + 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const detectorCore = makeMesh('temp_gun_ir_emitter_core', makeRoundedBox(L.rLens * 0.85, L.rLens * 0.85, 0.022 * S, 0.012 * S, 2, 2.4), matGlow, false);
    corePivot.add(detectorCore);

    const lensProfile = [
        [0, 0],
        [L.rLens, 0],
        [L.rLens * 0.92, 0.014 * S],
        [L.rLens * 0.52, 0.024 * S],
        [0, 0.028 * S]
    ];
    const irLens = markNamedPart(makeMesh('temp_gun_ir_lens', makeLatheProfile(lensProfile, 20), matGlass, false));
    irLens.rotation.x = Math.PI * 0.5;
    irLens.position.set(0, L.barrelY + 0.010 * S, L.barrelFrontZ + 0.036 * S);
    animGroup.add(irLens);

    // 6. Optional Top Dual-Laser Sight Module
    let topMaxY = L.barrelY + L.barrelH * 0.50 + 0.024 * S;
    if (hasLaserSight) {
        const sightPod = markNamedPart(makeMesh('temp_gun_laser_pod', makeRoundedBox(0.096 * S, 0.068 * S, 0.165 * S, 0.016 * S, 2, roleProfile.smoothness), matTrim));
        sightPod.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.032 * S, L.barrelFrontZ - 0.105 * S);
        animGroup.add(sightPod);

        const sightHood = makeMesh('temp_gun_laser_hood', makeRoundedBox(0.106 * S, 0.056 * S, 0.048 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal);
        sightHood.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.032 * S, L.barrelFrontZ - 0.022 * S);
        animGroup.add(sightHood);

        const laserEmitterGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.020 * S], [0.010 * S, 0.024 * S], [0, 0.024 * S]], 12);
        const laserEmitter = makeMesh('temp_gun_laser_diode', laserEmitterGeo, matLaser, false);
        laserEmitter.rotation.x = Math.PI * 0.5;
        laserEmitter.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.032 * S, L.barrelFrontZ - 0.008 * S);
        animGroup.add(laserEmitter);
        laserEmitterGeo.dispose();

        topMaxY = L.barrelY + L.barrelH * 0.50 + 0.068 * S;
    }

    // 7. Rear Backlit LCD Telemetry Panel & Tactile Control Keypad (-Z)
    const lcdHousing = markNamedPart(makeMesh('temp_gun_lcd_bezel', makeRoundedBox(L.barrelW * 0.88, L.barrelH * 0.62, 0.036 * S, 0.012 * S, 2, 2.55), matTrim));
    lcdHousing.position.set(0, L.barrelY + L.barrelH * 0.14, L.barrelRearZ - 0.006 * S);
    animGroup.add(lcdHousing);

    mountSurfaceDecal('temp_gun_lcd_screen', lcdHousing, matLcd, [L.barrelW * 0.74, L.barrelH * 0.48], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const keypadBay = makeMesh('temp_gun_keypad_bay', makeRoundedBox(L.barrelW * 0.78, 0.062 * S, 0.028 * S, 0.010 * S, 2, 2.5), matRubber);
    keypadBay.position.set(0, L.barrelY - L.barrelH * 0.28, L.barrelRearZ - 0.004 * S);
    animGroup.add(keypadBay);

    const btnGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    for (const [idx, bx] of [-0.052 * S, 0, 0.052 * S].entries()) {
        const btnMat = idx === 1 ? matAccent : matMetal;
        const btn = makeMesh(`temp_gun_btn_${idx + 1}`, btnGeo, btnMat);
        btn.position.set(bx, L.barrelY - L.barrelH * 0.28, L.barrelRearZ - 0.014 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // 8. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, topMaxY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY + 0.010 * S, L.barrelFrontZ + 0.072 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('grip', animGroup, [0, L.gripBaseY + 0.28 * S, -0.02 * S], [0, 0, 0], { provides: 'tool' });

    addAutoCollider([barrelMesh, gripCore, gripFoot], { name: 'col_temp_gun_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasChargingDock) {
        addAutoCollider(animGroup, { name: 'col_temp_gun_docked', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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