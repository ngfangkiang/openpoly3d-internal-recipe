// Asset: laser_distance_measure | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (Commercial Telemetry Hardware) | Rig: handheld_showcase

export const meta = {
    id: 'laser_distance_measure',
    name: 'Laser Distance Measure',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'telemetry_device'],
    sceneTags: ['laser', 'distance', 'measure', 'rangefinder', 'tool', 'hardware', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'contractor_yellow', options: ['contractor_yellow', 'surveyor_red', 'cobalt_pro', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasTargetRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Contractor Yellow Pro',
            values: { colorway: 'contractor_yellow', accentColor: '', bodyDepth: 0.28, hasTargetRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Red Rangefinder',
            values: { colorway: 'surveyor_red', accentColor: '', bodyDepth: 0.22, hasTargetRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Surveyor Rig',
            values: { colorway: 'cobalt_pro', accentColor: '', bodyDepth: 0.36, hasTargetRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Laser Telemetry',
            values: { colorway: 'stealth_titanium', accentColor: '#FF3B6B', bodyDepth: 0.30, hasTargetRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cobalt Studio Edition',
            values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', bodyDepth: 0.25, hasTargetRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'rotary_laser_level',
        'digital_caliper_showcase',
        'thermal_imaging_camera',
        'ultrasonic_wall_scanner'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['contractor_yellow', 'surveyor_red', 'cobalt_pro', 'stealth_titanium'], 'contractor_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.22, 0.36, 0.28);
    const hasTargetRing = options.hasTargetRing !== undefined ? Boolean(options.hasTargetRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasTargetRing, nightMode, scale: S });

    const PALETTES = {
        contractor_yellow: {
            housing: '#E5A922',
            rubber: '#262A30',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            trigger: '#C93B4B',
            laser: '#FF3B6B',
            screenGlow: '#00E5FF'
        },
        surveyor_red: {
            housing: '#C93B4B',
            rubber: '#23272E',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            trigger: '#E5A922',
            laser: '#FF3B6B',
            screenGlow: '#00E5FF'
        },
        cobalt_pro: {
            housing: '#2F6FD6',
            rubber: '#242933',
            metal: '#C4D0DC',
            brass: '#D4A24C',
            trigger: '#FF9E2C',
            laser: '#00E5FF',
            screenGlow: '#00E5FF'
        },
        stealth_titanium: {
            housing: '#525964',
            rubber: '#1F2329',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            trigger: '#C93B4B',
            laser: '#FF3B6B',
            screenGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.contractor_yellow;
    const laserHex = resolveHex(accentColor, pal.laser);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        hasTargetRing,
        plinthW: 0.76 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        cradleW: 0.54 * S,
        cradleH: 0.08 * S,
        cradleD: (bodyDepth + 0.10) * S,
        meterW: 0.48 * S,
        meterH: 0.92 * S,
        meterD: bodyDepth * S,
        meterCenterY: (0.14 + 0.06 + 0.46) * S,
        bumperThick: 0.032 * S,
        screenW: 0.34 * S,
        screenH: 0.34 * S,
        screenY: (0.14 + 0.06 + 0.46 + 0.16) * S,
        keypadY: (0.14 + 0.06 + 0.46 - 0.15) * S,
        rRxLens: 0.082 * S,
        rTxLens: 0.044 * S,
        rBtnMeasure: 0.058 * S,
        rTripodBoss: 0.048 * S,
        rOrbitRing: 0.52 * S
    });

    const matHousing = makeMat('mat_meter_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.32,
        metalness: 0.08,
        hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_meter_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_meter_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_meter_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matTrigger = makeMat('mat_meter_trigger', 'cloth_accent', {
        color: pal.trigger,
        roughness: 0.36,
        metalness: 0.06,
        hdrClearcoat: 0.40
    });
    const matGlass = makeMat('mat_meter_optics_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.16,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matLaserGlow = makeMat('mat_meter_laser_glow', 'emissive_core', {
        color: laserHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: laserHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: laserHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: laserHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matSpiritVial = makeMat('mat_meter_spirit_vial', 'emissive_core', {
        color: '#3FB950',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#3FB950',
        emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: '#3FB950',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#3FB950',
        nightEmissiveIntensity: 1.10
    });

    const matScreenDecal = makeCanvasDecal('mat_meter_lcd_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1722';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.screenGlow;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#16283A';
        ctx.fillRect(24, 24, w - 48, 54);

        ctx.fillStyle = laserHex;
        ctx.beginPath();
        ctx.arc(54, 51, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('LASER ON', 80, 60, 160);

        ctx.fillStyle = pal.screenGlow;
        ctx.textAlign = 'right';
        ctx.fillText('0.0°  [|||]', w - 36, 60, 160);

        ctx.strokeStyle = '#26435E';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, 175);
        ctx.lineTo(w - 28, 175);
        ctx.moveTo(28, 255);
        ctx.lineTo(w - 28, 255);
        ctx.moveTo(28, 345);
        ctx.lineTo(w - 28, 345);
        ctx.stroke();

        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('1', 36, 145, 40);
        ctx.fillText('2', 36, 228, 40);
        ctx.fillText('+', 36, 312, 40);

        ctx.textAlign = 'right';
        ctx.fillText('14.285 m', w - 36, 145, 280);
        ctx.fillText('28.565 m', w - 36, 228, 280);
        ctx.fillText('42.850 m', w - 36, 312, 280);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('42.850', w - 88, 442, 320);
        ctx.fillStyle = pal.screenGlow;
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('m', w - 34, 442, 48);
    }, {
        width: 512,
        height: 512,
        transparent: false,
        roughness: 0.14,
        metalness: 0.06,
        dayEmissive: pal.screenGlow,
        dayEmissiveIntensity: 0.42,
        nightEmissive: pal.screenGlow,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_meter_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = laserHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DISTO-PRO 100M', w * 0.5, 68, w - 48);
        ctx.fillStyle = pal.screenGlow;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('±1.0MM · IP65 LASER', w * 0.5, 118, w - 48);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: laserHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: laserHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_meter_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A922';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E5A922';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CLASS II LASER PRODUCT', w * 0.5, 58, w - 40);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = '22px monospace';
        ctx.fillText('635nm <1mW · SN-90482', w * 0.5, 108, w - 40);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        roughness: 0.42,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.contractor_yellow;
        const lHex = rHex(applied.accentColor, p.laser);
        if (matByName.mat_meter_housing) matByName.mat_meter_housing.color.set(p.housing);
        if (matByName.mat_meter_rubber) matByName.mat_meter_rubber.color.set(p.rubber);
        if (matByName.mat_meter_metal) matByName.mat_meter_metal.color.set(p.metal);
        if (matByName.mat_meter_trigger) matByName.mat_meter_trigger.color.set(p.trigger);
        if (matByName.mat_meter_laser_glow) {
            matByName.mat_meter_laser_glow.color.set(lHex);
            setDayEmissive(matByName.mat_meter_laser_glow, lHex, 0.45);
            setNightEmissive(matByName.mat_meter_laser_glow, lHex, 1.65);
        }
    });

    // 1. Calibration Display Plinth & Dock Cradle
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matRubber
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(
                `plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                footGeo,
                matMetal
            );
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.096 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal(
        'showcase_plaque_face',
        plaqueHousing,
        matPlaqueDecal,
        [0.29 * S, 0.070 * S],
        { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    const dockCradle = markNamedPart(makeMesh(
        'dock_cradle_collar',
        makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.024 * S, 3, 2.55),
        matMetal
    ));
    dockCradle.position.set(0, L.plinthH + L.cradleH * 0.5 - 0.012 * S, 0);
    animGroup.add(dockCradle);

    // 2. Main Laser Distance Measure Housing & Overmolded Rubber Armor
    const meterBody = markNamedPart(makeMesh(
        'meter_main_housing',
        makeRoundedBox(L.meterW, L.meterH, L.meterD, 0.048 * S, 3, 2.6),
        matHousing
    ));
    meterBody.position.set(0, L.meterCenterY, 0);
    animGroup.add(meterBody);

    const bumperTop = markNamedPart(makeMesh(
        'meter_bumper_top',
        makeRoundedBox(L.meterW + L.bumperThick, 0.14 * S, L.meterD + L.bumperThick, 0.042 * S, 3, 2.55),
        matRubber
    ));
    bumperTop.position.set(0, L.meterCenterY + L.meterH * 0.5 - 0.045 * S, 0);
    animGroup.add(bumperTop);

    const bumperBot = markNamedPart(makeMesh(
        'meter_bumper_bottom',
        makeRoundedBox(L.meterW + L.bumperThick * 0.85, 0.12 * S, L.meterD + L.bumperThick * 0.85, 0.036 * S, 3, 2.55),
        matRubber
    ));
    bumperBot.position.set(0, L.meterCenterY - L.meterH * 0.5 + 0.048 * S, 0);
    animGroup.add(bumperBot);

    const sideGripGeo = makeRoundedBox(0.038 * S, L.meterH * 0.64, L.meterD * 0.82, 0.014 * S, 2, 2.5);
    const gripRibGeo = makeRoundedBox(0.022 * S, 0.026 * S, L.meterD * 0.66, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const gripStrip = makeMesh(`meter_side_grip_${sideTag}`, sideGripGeo, matRubber);
        gripStrip.position.set(sx * (L.meterW * 0.5 + 0.004 * S), L.meterCenterY, 0);
        animGroup.add(gripStrip);

        for (let i = 0; i < 3; i++) {
            const ribY = L.meterCenterY + (i - 1) * 0.13 * S;
            const rib = makeMesh(`meter_grip_rib_${sideTag}_${i + 1}`, gripRibGeo, matRubber);
            rib.position.set(sx * (L.meterW * 0.5 + 0.018 * S), ribY, 0);
            animGroup.add(rib);
        }
    }
    sideGripGeo.dispose();
    gripRibGeo.dispose();

    // 3. Front Recessed LCD Display Bay & Glass Cover
    const screenRecess = markNamedPart(makeMesh(
        'meter_lcd_recess',
        makeRecessedPanel(L.screenW + 0.045 * S, L.screenH + 0.045 * S, 0.044 * S, 0.026 * S, 0.022 * S, 0.007 * S, { face: '+z' }),
        matRubber
    ));
    screenRecess.position.set(0, L.screenY, L.meterD * 0.5 - 0.010 * S);
    animGroup.add(screenRecess);

    const screenBackplate = makeMesh(
        'meter_lcd_backplate',
        makeRoundedBox(L.screenW, L.screenH, 0.016 * S, 0.005 * S, 2, 2.5),
        matMetal
    );
    screenBackplate.position.set(0, L.screenY, L.meterD * 0.5 - 0.014 * S);
    animGroup.add(screenBackplate);

    mountSurfaceDecal(
        'meter_lcd_screen',
        screenBackplate,
        matScreenDecal,
        [L.screenW * 0.92, L.screenH * 0.92],
        { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    const screenGlass = makeMesh(
        'meter_lcd_glass',
        makeRoundedBox(L.screenW * 0.95, L.screenH * 0.95, 0.008 * S, 0.003 * S, 2, 2.5),
        matGlass,
        false
    );
    screenGlass.position.set(0, L.screenY, L.meterD * 0.5 + 0.006 * S);
    animGroup.add(screenGlass);

    // 4. Tactile Keypad & Spirit Bubble Vial
    const vialBezel = makeMesh(
        'meter_spirit_bezel',
        makeRoundedBox(0.16 * S, 0.046 * S, 0.028 * S, 0.010 * S, 2, 2.5),
        matMetal
    );
    vialBezel.position.set(0, L.screenY - L.screenH * 0.5 - 0.052 * S, L.meterD * 0.5 + 0.002 * S);
    animGroup.add(vialBezel);

    const vialCore = makeMesh(
        'meter_spirit_vial',
        makeRoundedBox(0.11 * S, 0.022 * S, 0.020 * S, 0.008 * S, 2, 2.5),
        matSpiritVial,
        false
    );
    vialCore.position.set(0, L.screenY - L.screenH * 0.5 - 0.052 * S, L.meterD * 0.5 + 0.010 * S);
    animGroup.add(vialCore);

    const measureBezel = makeMesh(
        'btn_measure_bezel',
        makeLatheProfile([
            [0, -0.014 * S],
            [L.rBtnMeasure * 1.18, -0.014 * S],
            [L.rBtnMeasure * 1.12, 0.014 * S],
            [0, 0.014 * S]
        ], 20),
        matMetal
    );
    measureBezel.rotation.x = Math.PI * 0.5;
    measureBezel.position.set(0, L.keypadY + 0.055 * S, L.meterD * 0.5 + 0.004 * S);
    animGroup.add(measureBezel);

    const measureBtn = markNamedPart(makeMesh(
        'btn_measure_trigger',
        makeLatheProfile([
            [0, -0.012 * S],
            [L.rBtnMeasure, -0.012 * S],
            [L.rBtnMeasure * 0.92, 0.016 * S],
            [0, 0.020 * S]
        ], 20),
        matTrigger
    ));
    measureBtn.rotation.x = Math.PI * 0.5;
    measureBtn.position.set(0, L.keypadY + 0.055 * S, L.meterD * 0.5 + 0.014 * S);
    animGroup.add(measureBtn);

    const funcBtnGeo = makeRoundedBox(0.088 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const funcLabels = ['mode', 'units', 'plus', 'clear'];
    for (let i = 0; i < 4; i++) {
        const col = (i % 2) === 0 ? -1 : 1;
        const row = i < 2 ? 1 : -1;
        const btn = makeMesh(`btn_func_${funcLabels[i]}`, funcBtnGeo, i === 3 ? matTrigger : matRubber);
        btn.position.set(
            col * 0.095 * S,
            L.keypadY - 0.058 * S + row * 0.038 * S,
            L.meterD * 0.5 + 0.005 * S
        );
        animGroup.add(btn);
    }
    funcBtnGeo.dispose();

    // 5. Top Optical Receiver & Laser Emitter Turret (+Y)
    const topCapY = L.meterCenterY + L.meterH * 0.5 + 0.025 * S;
    const rxBarrel = markNamedPart(makeMesh(
        'optics_rx_barrel',
        makeLatheProfile([
            [0, 0],
            [L.rRxLens * 1.15, 0],
            [L.rRxLens * 1.10, 0.058 * S],
            [L.rRxLens * 0.86, 0.058 * S],
            [L.rRxLens * 0.86, 0.022 * S],
            [0, 0.022 * S]
        ], 24),
        matMetal
    ));
    rxBarrel.position.set(-0.082 * S, topCapY - 0.015 * S, 0.012 * S);
    animGroup.add(rxBarrel);

    const rxGlass = makeMesh(
        'optics_rx_lens',
        makeLatheProfile([
            [0, 0],
            [L.rRxLens * 0.84, 0],
            [L.rRxLens * 0.72, 0.024 * S],
            [0, 0.030 * S]
        ], 20),
        matGlass,
        false
    );
    rxGlass.position.set(-0.082 * S, topCapY + 0.012 * S, 0.012 * S);
    animGroup.add(rxGlass);

    const txBarrel = markNamedPart(makeMesh(
        'optics_tx_barrel',
        makeLatheProfile([
            [0, 0],
            [L.rTxLens * 1.22, 0],
            [L.rTxLens * 1.12, 0.054 * S],
            [0, 0.054 * S]
        ], 18),
        matMetal
    ));
    txBarrel.position.set(0.105 * S, topCapY - 0.015 * S, 0.012 * S);
    animGroup.add(txBarrel);

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [0.105 * S, topCapY + 0.048 * S, 0.012 * S],
        {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
        }
    ));
    const laserDiodeGem = makeMesh(
        'optics_laser_emitter_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
        matLaserGlow,
        false
    );
    corePivot.add(laserDiodeGem);

    // 6. Back 3/4 Details: Recessed Battery Door, Brass Tripod Boss & Flip Reference Foot (-Z)
    const rearBatteryDoor = markNamedPart(makeMesh(
        'meter_rear_battery_bay',
        makeRecessedPanel(L.meterW * 0.68, L.meterH * 0.36, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, { face: '+z' }),
        matRubber
    ));
    rearBatteryDoor.rotation.y = Math.PI;
    rearBatteryDoor.position.set(0, L.meterCenterY - 0.16 * S, -L.meterD * 0.5 + 0.008 * S);
    animGroup.add(rearBatteryDoor);

    const tripodBoss = markNamedPart(makeMesh(
        'meter_tripod_boss',
        makeLatheProfile([
            [0, -0.014 * S],
            [L.rTripodBoss, -0.014 * S],
            [L.rTripodBoss * 0.92, 0.018 * S],
            [L.rTripodBoss * 0.45, 0.018 * S],
            [L.rTripodBoss * 0.45, -0.006 * S],
            [0, -0.006 * S]
        ], 18),
        matBrass
    ));
    tripodBoss.rotation.x = -Math.PI * 0.5;
    tripodBoss.position.set(0, L.meterCenterY + 0.22 * S, -L.meterD * 0.5 - 0.002 * S);
    animGroup.add(tripodBoss);

    mountSurfaceDecal(
        'meter_rear_spec_label',
        meterBody,
        matRearDecal,
        [L.meterW * 0.58, 0.11 * S],
        { face: '-z', offsetUV: [0, -0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    const refFlipPivot = markNamedPart(mountPivotAtLocal(
        'ref_flip_pivot',
        animGroup,
        [0, L.meterCenterY - L.meterH * 0.38, -L.meterD * 0.5 - 0.004 * S],
        {
            role: 'hinge_cover',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 90] }
        }
    ));
    const refFlipOffset = makeOffsetGroup(refFlipPivot, 'ref_flip_offset', { rot: [0, 0, 0], pos: [0, 0.055 * S, -0.012 * S] });
    refFlipOffset.add(makeMesh(
        'meter_reference_flip_arm',
        makeRoundedBox(0.14 * S, 0.13 * S, 0.022 * S, 0.007 * S, 2, 2.5),
        matMetal
    ));

    // 7. Structure Knob (`hasTargetRing`): Orbiting Laser Telemetry Ring & Optical Sun Hood
    if (L.hasTargetRing) {
        const sunHood = markNamedPart(makeMesh(
            'optics_sun_hood',
            makeRoundedBox(L.meterW * 0.88, 0.068 * S, L.meterD * 0.92, 0.018 * S, 2, 2.5),
            matMetal
        ));
        sunHood.position.set(0, topCapY + 0.038 * S, 0);
        animGroup.add(sunHood);

        const ringPivot = markNamedPart(mountPivotAtLocal(
            'ring_1_pivot',
            animGroup,
            [0, L.meterCenterY + 0.06 * S, 0],
            {
                role: 'vfx_spinner',
                order: 'XYZ',
                axes: ['y'],
                idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
            }
        ));

        const ringGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.018 * S, 8, 28);
        const orbitRing = makeMesh('telemetry_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(0.32, 0, -0.22);
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
        for (const sx of [-1, 1]) {
            const prismNode = makeMesh(`telemetry_prism_${sx > 0 ? 'l' : 'r'}`, prismGeo, matLaserGlow, false);
            prismNode.position.set(sx * L.rOrbitRing, 0, 0);
            ringPivot.add(prismNode);
        }
        prismGeo.dispose();
    }

    addSocket(
        'label_anchor',
        animGroup,
        [0, L.meterCenterY + L.meterH * 0.5 + 0.16 * S, 0],
        [0, 0, 0],
        { accepts: ['vfx_status'] }
    );
    addAutoCollider(animGroup, { name: 'col_laser_measure_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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