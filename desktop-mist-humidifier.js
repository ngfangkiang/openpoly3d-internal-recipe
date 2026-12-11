// Asset: desktop_mist_humidifier | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'desktop_mist_humidifier',
    name: 'Desktop Mist Humidifier',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'ambient_nightlight', 'mist_emitter'],
    sceneTags: ['humidifier', 'appliance', 'desktop', 'wellness', 'minimalist', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_ivory', options: ['nordic_ivory', 'sage_ceramic', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.92, step: 0.06 },
        hasMistPlume: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Ivory Hero', values: { colorway: 'nordic_ivory', accentColor: '', tankHeight: 0.72, hasMistPlume: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Mini', values: { colorway: 'sage_ceramic', accentColor: '', tankHeight: 0.54, hasMistPlume: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Pro Tower', values: { colorway: 'obsidian_pro', accentColor: '', tankHeight: 0.92, hasMistPlume: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Amber Nightlight Mode', values: { colorway: 'nordic_ivory', accentColor: '#FF9E2C', tankHeight: 0.72, hasMistPlume: true, hasPedestal: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sage Standby Display', values: { colorway: 'sage_ceramic', accentColor: '#00E5FF', tankHeight: 0.84, hasMistPlume: false, hasPedestal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['smart_air_purifier', 'minimalist_desk_lamp', 'ceramic_aroma_diffuser', 'digital_hygrometer_clock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_ivory', 'sage_ceramic', 'obsidian_pro'], 'nordic_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 0.54, 0.92, 0.72);
    const hasMistPlume = options.hasMistPlume !== undefined ? Boolean(options.hasMistPlume) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, hasMistPlume, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        nordic_ivory: {
            body: '#F2EFE9',
            metal: '#C9A875',
            rubber: '#3A3F47',
            wood: '#9C6B3F',
            water: '#7CCCE8',
            glass: '#D6EEF8',
            glow: '#00E5FF'
        },
        sage_ceramic: {
            body: '#BFD0C4',
            metal: '#D4A24C',
            rubber: '#343D39',
            wood: '#8A5E3B',
            water: '#6AC4B8',
            glass: '#D4F0EA',
            glow: '#FF9E2C'
        },
        obsidian_pro: {
            body: '#2E333B',
            metal: '#B8C4D0',
            rubber: '#1E2228',
            wood: '#4B443E',
            water: '#52A8D8',
            glass: '#B8D8EE',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.082 * S : 0;
    const footHVal = 0.024 * S;
    const baseYVal = plinthHVal + footHVal;
    const baseHVal = 0.28 * S;
    const ledRingHVal = 0.024 * S;
    const tankHVal = tankHeight * S;
    const tankBotYVal = baseYVal + baseHVal + ledRingHVal * 0.45;
    const tankTopYVal = tankBotYVal + tankHVal;
    const lidHVal = 0.058 * S;
    const nozzleYVal = tankTopYVal + lidHVal * 0.72;

    const L = strictLayout({
        S,
        plinthH: plinthHVal,
        rPlinth: 0.44 * S,
        footH: footHVal,
        baseY: baseYVal,
        baseH: baseHVal,
        rBaseBot: 0.295 * S,
        rBaseTop: 0.328 * S,
        ledRingH: ledRingHVal,
        rLed: 0.312 * S,
        tankBotY: tankBotYVal,
        tankH: tankHVal,
        tankTopY: tankTopYVal,
        rTank: 0.318 * S,
        rTankTop: 0.268 * S,
        lidH: lidHVal,
        nozzleY: nozzleYVal,
        rNozzle: 0.088 * S,
        latheSeg: lodSeg(28, 16)
    });

    const matBody = makeMat('mat_hum_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.24
    });
    const matMetal = makeMat('mat_hum_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_hum_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_hum_plinth', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matGlass = makeMat('mat_hum_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_hum_water', 'secondary_trim', {
        color: pal.water, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matLed = makeMat('mat_hum_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMist = makeMat('mat_hum_mist', 'glass_clear', {
        color: '#F2FAFF', roughness: 0.40, metalness: 0.02,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hum_body) matByName.mat_hum_body.color.set(p.body);
        if (matByName.mat_hum_metal) matByName.mat_hum_metal.color.set(p.metal);
        if (matByName.mat_hum_rubber) matByName.mat_hum_rubber.color.set(p.rubber);
        if (matByName.mat_hum_plinth) matByName.mat_hum_plinth.color.set(p.wood);
        if (matByName.mat_hum_glass) matByName.mat_hum_glass.color.set(p.glass);
        if (matByName.mat_hum_water) {
            matByName.mat_hum_water.color.set(p.water);
            setDayEmissive(matByName.mat_hum_water, g, 0.04);
            setNightEmissive(matByName.mat_hum_water, g, 0.32);
        }
        if (matByName.mat_hum_led) {
            matByName.mat_hum_led.color.set(g);
            setDayEmissive(matByName.mat_hum_led, g, 0.28);
            setNightEmissive(matByName.mat_hum_led, g, 1.55);
        }
        if (matByName.mat_hum_mist) {
            setDayEmissive(matByName.mat_hum_mist, '#FFFFFF', 0.05);
            setNightEmissive(matByName.mat_hum_mist, g, 0.42);
        }
    });

    const solidColliderTargets = [];

    // 1. Optional Minimalist Coaster Pedestal + Front Spec Plaque
    if (hasPedestal) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.92, 0],
            [L.rPlinth, L.plinthH * 0.22],
            [L.rPlinth, L.plinthH * 0.78],
            [L.rPlinth * 0.95, L.plinthH],
            [L.rPlinth * 0.84, L.plinthH],
            [L.rPlinth * 0.80, L.plinthH * 0.88],
            [0, L.plinthH * 0.88]
        ], L.latheSeg);
        const plinthMesh = markNamedPart(makeMesh('humidifier_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, 0.012 * S, 0);
        animGroup.add(plinthMesh);
        solidColliderTargets.push(plinthMesh);

        const pFootGeo = makeRoundedBox(0.08 * S, 0.022 * S, 0.08 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const pf = makeMesh(`plinth_foot_${i + 1}`, pFootGeo, matRubber);
            pf.position.set(Math.cos(ang) * L.rPlinth * 0.72, 0.011 * S, Math.sin(ang) * L.rPlinth * 0.72);
            animGroup.add(pf);
        }
        pFootGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'humidifier_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.062 * S, 0.036 * S, 0.008 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_hum_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AERO MIST S1', 34, h * 0.42, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('ULTRASONIC · 28 dB', 34, h * 0.74, w - 160);
            ctx2d.beginPath();
            ctx2d.arc(w - 64, h * 0.5, 24, 0, Math.PI * 2);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.stroke();
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('humidifier_plaque_face', plaqueBezel, matPlaque, [0.245 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Motor Base, Silicone Feet, Front OLED Console & Rear Intake / USB-C
    const bFootGeo = makeRoundedBox(0.072 * S, L.footH + 0.014 * S, 0.072 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bf = makeMesh(`base_foot_${i + 1}`, bFootGeo, matRubber);
        bf.position.set(Math.cos(ang) * L.rBaseBot * 0.72, L.plinthH + L.footH * 0.5 + 0.004 * S, Math.sin(ang) * L.rBaseBot * 0.72);
        animGroup.add(bf);
    }
    bFootGeo.dispose();

    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseBot * 0.86, 0],
        [L.rBaseBot, 0.022 * S],
        [L.rBaseTop * 0.99, L.baseH * 0.36],
        [L.rBaseTop, L.baseH * 0.86],
        [L.rBaseTop * 0.96, L.baseH],
        [L.rLed * 0.94, L.baseH],
        [0, L.baseH]
    ], L.latheSeg);
    const motorBase = markNamedPart(makeMesh('humidifier_motor_base', baseGeo, matBody));
    motorBase.position.set(0, L.baseY, 0);
    animGroup.add(motorBase);
    solidColliderTargets.push(motorBase);

    const baseTrimGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseTop + 0.007 * S, 0],
        [L.rBaseTop + 0.009 * S, 0.012 * S],
        [L.rBaseTop + 0.007 * S, 0.024 * S],
        [L.rBaseTop * 0.94, 0.024 * S],
        [0, 0.024 * S]
    ], L.latheSeg);
    const baseTrimRing = makeMesh('base_metallic_trim', baseTrimGeo, matMetal);
    baseTrimRing.position.set(0, L.baseY + L.baseH * 0.14, 0);
    animGroup.add(baseTrimRing);

    const ctrlY = L.baseY + L.baseH * 0.55;
    const ctrlBezel = markNamedPart(makeMesh(
        'control_panel_bezel',
        makeRecessedPanel(0.21 * S, 0.105 * S, 0.044 * S, 0.015 * S, 0.014 * S, 0.005 * S),
        matRubber
    ));
    ctrlBezel.position.set(0, ctrlY, L.rBaseTop - 0.008 * S);
    animGroup.add(ctrlBezel);

    const matOled = makeCanvasDecal('mat_hum_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('52%', w * 0.36, h * 0.48, w * 0.48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('RH AUTO', w * 0.36, h * 0.80, w * 0.45);
        for (let b = 0; b < 3; b++) {
            ctx2d.fillStyle = b < 2 ? glowHex : '#2E3A4A';
            ctx2d.fillRect(w * 0.68 + b * 36, h * (0.64 - b * 0.14), 24, h * (0.18 + b * 0.14));
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('control_oled_screen', ctrlBezel, matOled, [0.168 * S, 0.072 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const btnGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.020 * S, 0.012 * S],
        [0.015 * S, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        const btn = makeMesh(`control_touch_btn_${sx > 0 ? 'l' : 'r'}`, btnGeo, matMetal);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(sx * 0.138 * S, ctrlY, L.rBaseTop - 0.016 * S);
        btn.rotation.z = -sx * 0.38;
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // Rear Air-Intake Vent + Louvers + USB-C Power Inlet (Back 3/4 Polish)
    const rearVent = markNamedPart(makeMesh(
        'rear_intake_vent',
        makeRecessedPanel(0.20 * S, 0.11 * S, 0.042 * S, 0.016 * S, 0.016 * S, 0.005 * S),
        matRubber
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.baseY + L.baseH * 0.62, -(L.rBaseTop - 0.008 * S));
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(0.155 * S, 0.011 * S, 0.018 * S, 0.003 * S, 2, 2.4);
    for (let i = -1; i <= 1; i++) {
        const lv = makeMesh(`rear_louver_${i + 2}`, louverGeo, matMetal);
        lv.position.set(0, L.baseY + L.baseH * 0.62 + i * 0.024 * S, -(L.rBaseTop + 0.004 * S));
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const usbcHousing = makeMesh('rear_usbc_housing', makeRoundedBox(0.072 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
    usbcHousing.position.set(0, L.baseY + L.baseH * 0.24, -(L.rBaseBot + 0.006 * S));
    const usbcSlot = makeMesh('rear_usbc_slot', makeRoundedBox(0.042 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4), matRubber);
    usbcSlot.position.set(0, L.baseY + L.baseH * 0.24, -(L.rBaseBot + 0.015 * S));
    animGroup.add(usbcHousing, usbcSlot);

    // Side Essential-Oil Aroma Tray Accent (Hero Asymmetry on +X)
    const aromaTray = markNamedPart(makeMesh('side_aroma_tray', makeRoundedBox(0.036 * S, 0.048 * S, 0.11 * S, 0.008 * S, 2, 2.5), matMetal));
    aromaTray.position.set(L.rBaseTop - 0.004 * S, L.baseY + L.baseH * 0.44, 0);
    const aromaTab = makeMesh('side_aroma_pull_tab', makeRoundedBox(0.016 * S, 0.014 * S, 0.056 * S, 0.004 * S, 2, 2.4), matRubber);
    aromaTab.position.set(L.rBaseTop + 0.014 * S, L.baseY + L.baseH * 0.44, 0);
    animGroup.add(aromaTray, aromaTab);

    // 3. Ambient LED Mood-Light Ring (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseY + L.baseH + L.ledRingH * 0.38, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = makeLatheProfile([
        [0, -L.ledRingH * 0.5],
        [L.rLed * 0.96, -L.ledRingH * 0.5],
        [L.rLed + 0.008 * S, 0],
        [L.rLed * 0.96, L.ledRingH * 0.5],
        [0, L.ledRingH * 0.5]
    ], L.latheSeg);
    corePivot.add(makeMesh('ambient_led_ring', ledRingGeo, matLed, false));

    // 4. Frosted Translucent Water Tank + Visible Inner Water + Ultrasonic Chimney
    const tankGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 0.94, 0],
        [L.rTank, 0.032 * S],
        [L.rTank * 0.985, L.tankH * 0.55],
        [L.rTank * 0.94, L.tankH * 0.84],
        [L.rTankTop, L.tankH],
        [0, L.tankH]
    ], L.latheSeg);
    const tankMesh = markNamedPart(makeMesh('water_tank_shell', tankGeo, matGlass, false));
    tankMesh.position.set(0, L.tankBotY, 0);
    animGroup.add(tankMesh);
    solidColliderTargets.push(tankMesh);

    const waterH = L.tankH * 0.64;
    const rWater = L.rTank - 0.024 * S;
    const waterGeo = makeLatheProfile([
        [0, 0],
        [rWater * 0.94, 0],
        [rWater, 0.025 * S],
        [rWater * 0.985, waterH * 0.85],
        [rWater * 0.95, waterH],
        [0, waterH]
    ], L.latheSeg);
    const waterMesh = makeMesh('inner_water_body', waterGeo, matWater, false);
    waterMesh.position.set(0, L.tankBotY + 0.014 * S, 0);
    animGroup.add(waterMesh);

    const transducerGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.088 * S, 0.032 * S],
        [0.048 * S, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(18, 12));
    const transducerDisk = makeMesh('inner_ultrasonic_transducer', transducerGeo, matMetal, false);
    transducerDisk.position.set(0, L.tankBotY + 0.008 * S, 0);
    animGroup.add(transducerDisk);

    const chimneyGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.042 * S, L.tankH * 0.5],
        [0.038 * S, L.tankH + 0.012 * S],
        [0, L.tankH + 0.012 * S]
    ], lodSeg(16, 10));
    const chimneyMesh = makeMesh('inner_ultrasonic_chimney', chimneyGeo, matMetal, false);
    chimneyMesh.position.set(0, L.tankBotY + 0.02 * S, 0);
    animGroup.add(chimneyMesh);

    const baffleGeo = makeLatheProfile([
        [0, 0],
        [0.064 * S, 0],
        [0.068 * S, 0.012 * S],
        [0.064 * S, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(16, 10));
    for (let i = 0; i < 2; i++) {
        const bf = makeMesh(`chimney_baffle_ring_${i + 1}`, baffleGeo, matBody, false);
        bf.position.set(0, L.tankBotY + L.tankH * (0.34 + i * 0.34), 0);
        animGroup.add(bf);
    }
    baffleGeo.dispose();

    // Vertical Water-Level Gauge Strip on Front-Left Flank (-X/+Z) for Asymmetric Product Detail
    const gaugeAng = -Math.PI * 0.28;
    const gaugeX = Math.sin(gaugeAng) * (L.rTank - 0.002 * S);
    const gaugeZ = Math.cos(gaugeAng) * (L.rTank - 0.002 * S);
    const gaugeStrip = makeMesh('water_level_gauge_strip', makeRoundedBox(0.026 * S, L.tankH * 0.68, 0.018 * S, 0.004 * S, 2, 2.4), matMetal);
    gaugeStrip.position.set(gaugeX, L.tankBotY + L.tankH * 0.44, gaugeZ);
    gaugeStrip.rotation.y = gaugeAng;
    animGroup.add(gaugeStrip);

    const tickGeo = makeRoundedBox(0.044 * S, 0.009 * S, 0.016 * S, 0.002 * S, 2, 2.4);
    for (let t = 0; t < 3; t++) {
        const tick = makeMesh(`water_gauge_tick_${t + 1}`, tickGeo, matRubber);
        tick.position.set(
            Math.sin(gaugeAng) * (L.rTank + 0.004 * S),
            L.tankBotY + L.tankH * (0.24 + t * 0.20),
            Math.cos(gaugeAng) * (L.rTank + 0.004 * S)
        );
        tick.rotation.y = gaugeAng;
        animGroup.add(tick);
    }
    tickGeo.dispose();

    // Brushed Metal Shoulder Lugs at +/-X
    const lugGeo = makeRoundedBox(0.036 * S, 0.062 * S, 0.056 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`shoulder_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sx * (L.rTankTop + 0.014 * S), L.tankTopY - 0.028 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 5. Top-Fill Crown Collar, Concave Basin & 360° Rotatable Mist Nozzle
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rTankTop + 0.014 * S, 0],
        [L.rTankTop + 0.018 * S, L.lidH * 0.48],
        [L.rTankTop + 0.006 * S, L.lidH],
        [L.rTankTop * 0.86, L.lidH],
        [L.rTankTop * 0.78, L.lidH * 0.62],
        [0, L.lidH * 0.62]
    ], L.latheSeg);
    const topCollar = markNamedPart(makeMesh('tank_top_collar', collarGeo, matBody));
    topCollar.position.set(0, L.tankTopY - 0.008 * S, 0);
    animGroup.add(topCollar);
    solidColliderTargets.push(topCollar);

    const basinRingGeo = makeLatheProfile([
        [0, 0],
        [L.rTankTop * 0.88, 0],
        [L.rTankTop * 0.88, 0.016 * S],
        [L.rTankTop * 0.76, 0.016 * S],
        [L.rTankTop * 0.70, 0.006 * S],
        [0, 0.006 * S]
    ], L.latheSeg);
    const basinRing = makeMesh('top_fill_metal_ring', basinRingGeo, matMetal);
    basinRing.position.set(0, L.tankTopY + L.lidH * 0.82, 0);
    animGroup.add(basinRing);

    const nozzlePivot = markNamedPart(mountPivotAtLocal('nozzle_pivot', animGroup, [0, L.nozzleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const nozzleDomeGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rNozzle * 1.15, -0.012 * S],
        [L.rNozzle * 1.08, 0.022 * S],
        [L.rNozzle * 0.86, 0.068 * S],
        [L.rNozzle * 0.62, 0.092 * S],
        [0, 0.092 * S]
    ], lodSeg(22, 14));
    const nozzleDome = makeMesh('mist_nozzle_dome', nozzleDomeGeo, matBody);
    nozzlePivot.add(nozzleDome);
    solidColliderTargets.push(nozzleDome);

    const nozzleSpoutGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.66, 0],
        [L.rNozzle * 0.62, 0.036 * S],
        [L.rNozzle * 0.50, 0.044 * S],
        [0, 0.044 * S]
    ], lodSeg(18, 12));
    const nozzleSpout = makeMesh('mist_nozzle_spout', nozzleSpoutGeo, matMetal);
    nozzleSpout.position.set(0, 0.072 * S, 0.014 * S);
    nozzleSpout.rotation.x = 0.24;
    nozzlePivot.add(nozzleSpout);

    const vaneGeo = makeRoundedBox(L.rNozzle * 0.84, 0.012 * S, 0.008 * S, 0.002 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const vane = makeMesh(`nozzle_diffuser_vane_${sz > 0 ? 'f' : 'b'}`, vaneGeo, matRubber);
        vane.position.set(0, 0.104 * S, 0.022 * S + sz * 0.016 * S);
        vane.rotation.x = 0.24;
        nozzlePivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Optional Stylized Ultrasonic Mist Plume (ring_1_pivot)
    const plumeTopY = L.nozzleY + (hasMistPlume ? 0.52 * S : 0.16 * S);
    if (hasMistPlume) {
        const mistPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.nozzleY + 0.12 * S, 0.026 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.7 }
        }));

        const vaporTubeGeo = makeTaperedTube([
            [0, 0, 0],
            [0.018 * S, 0.11 * S, 0.014 * S],
            [-0.016 * S, 0.23 * S, 0.026 * S],
            [0.012 * S, 0.34 * S, 0.032 * S]
        ], [0.022 * S, 0.036 * S, 0.048 * S, 0.018 * S], lodSeg(16, 10), lodSeg(10, 8), {
            profile: 'round', capEnds: true
        });
        const vaporTube = makeMesh('mist_vapor_stream', vaporTubeGeo, matMist, false);
        vaporTube.userData.allowFloat = true;
        mistPivot.add(vaporTube);

        const puffSpecs = [
            { pos: [0.006 * S, 0.075 * S, 0.012 * S], r: 0.058 * S, sy: 0.82, seed: 11 },
            { pos: [0.026 * S, 0.165 * S, 0.024 * S], r: 0.078 * S, sy: 0.78, seed: 23 },
            { pos: [-0.024 * S, 0.255 * S, 0.032 * S], r: 0.094 * S, sy: 0.74, seed: 37 },
            { pos: [0.016 * S, 0.345 * S, 0.020 * S], r: 0.068 * S, sy: 0.72, seed: 51 }
        ];
        puffSpecs.forEach((pf, idx) => {
            const pGeo = makeSmoothBlob(pf.r, {
                wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
                amp: 0.14, freq: 2.2, scaleX: 1.08, scaleY: pf.sy, scaleZ: 1.05, seed: pf.seed
            });
            const puff = makeMesh(`mist_plume_puff_${idx + 1}`, pGeo, matMist, false);
            puff.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
            puff.userData.allowFloat = true;
            mistPivot.add(puff);
        });
    }

    addSocket('label_anchor', animGroup, [0, plumeTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mist_emitter', nozzlePivot, [0, 0.112 * S, 0.026 * S], [0.24, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(solidColliderTargets, { name: 'col_humidifier_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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