// Asset: ultrasonic_cool_mist_humidifier | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ultrasonic_cool_mist_humidifier',
    name: 'Ultrasonic Cool Mist Humidifier',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'humidifier', 'ambient_night_light'],
    sceneTags: ['ecommerce', 'product', 'appliance', 'humidifier', 'smart_home', 'minimal_saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_white', options: ['nordic_white', 'obsidian_pro', 'sage_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.68, step: 0.05 },
        hasMistPlume: { type: 'boolean', group: 'structure', default: true },
        hasAromaTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Smart Hero', values: { colorway: 'nordic_white', accentColor: '', tankHeight: 0.52, hasMistPlume: true, hasAromaTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Mini', values: { colorway: 'sage_ceramic', accentColor: '', tankHeight: 0.38, hasMistPlume: false, hasAromaTray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Tower Max', values: { colorway: 'obsidian_pro', accentColor: '', tankHeight: 0.68, hasMistPlume: true, hasAromaTray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Sleep Glow', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', tankHeight: 0.54, hasMistPlume: true, hasAromaTray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Warm Aroma Edition', values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', tankHeight: 0.46, hasMistPlume: true, hasAromaTray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['smart_air_purifier_tower', 'ceramic_essential_oil_diffuser', 'digital_hygrometer_dock', 'portable_desk_cooling_fan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_white', 'obsidian_pro', 'sage_ceramic'], 'nordic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 0.38, 0.68, 0.52);
    const hasMistPlume = options.hasMistPlume !== undefined ? Boolean(options.hasMistPlume) : true;
    const hasAromaTray = options.hasAromaTray !== undefined ? Boolean(options.hasAromaTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, hasMistPlume, hasAromaTray, nightMode, scale: S });

    const PALETTES = {
        nordic_white: { body: '#EEF2F6', metal: '#B8C4D0', rubber: '#323842', glass: '#CFEBF7', water: '#58C4E8', pad: '#E6D6B8', glow: '#00E5FF' },
        obsidian_pro: { body: '#2C323C', metal: '#9AA8B8', rubber: '#1C2026', glass: '#A7D8EE', water: '#3B9ED6', pad: '#C9B38C', glow: '#38D9FF' },
        sage_ceramic: { body: '#CBD9CE', metal: '#D4A24C', rubber: '#38403A', glass: '#D9F0E8', water: '#5EC4B6', pad: '#EFE2C6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.032 * S;
    const baseH = 0.34 * S;
    const tankH = tankHeight * S;
    const lidH = 0.078 * S;
    const nozzleH = 0.088 * S;
    const baseBotY = footH * 0.72;
    const baseTopY = baseBotY + baseH;
    const tankBotY = baseTopY + 0.022 * S;
    const tankTopY = tankBotY + tankH;
    const lidTopY = tankTopY + lidH;
    const totalTopY = lidTopY + nozzleH;

    const L = strictLayout({
        S,
        footH,
        baseH,
        tankH,
        lidH,
        nozzleH,
        baseBotY,
        baseTopY,
        tankBotY,
        tankTopY,
        lidTopY,
        totalTopY,
        rFoot: 0.042 * S,
        rBaseBot: 0.255 * S,
        rBaseMid: 0.278 * S,
        rWaist: 0.264 * S,
        rTankBot: 0.254 * S,
        rTankTop: 0.228 * S,
        rWaterBot: 0.228 * S,
        rWaterTop: 0.208 * S,
        rChimney: 0.042 * S,
        rLidOuter: 0.236 * S,
        rNozzle: 0.092 * S,
        rDial: 0.044 * S,
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_hum_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22
    });
    const matMetal = makeMat('mat_hum_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_hum_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTankGlass = makeMat('mat_hum_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_hum_water', 'cloth_accent', {
        color: pal.water, roughness: 0.12, metalness: 0.10, hdrClearcoat: 0.70, hdrClearcoatRoughness: 0.10
    });
    const matPad = makeMat('mat_hum_aroma_pad', 'wood_natural', {
        color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_hum_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matMist = makeMat('mat_hum_mist', 'glass_clear', {
        color: '#EAF7FF', roughness: 0.36, metalness: 0.0,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.40 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.40, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_hum_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E131B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F8FF';
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('55%', 38, h * 0.46, w * 0.52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('COOL MIST', 42, h * 0.82, w * 0.48);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#2A3442';
            const barH = 26 + i * 18;
            ctx2d.fillRect(w * 0.62 + i * 38, h * 0.72 - barH, 24, barH);
        }
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('AUTO 8H', w * 0.62, h * 0.84, w * 0.32);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.14, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_hum_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.water;
        ctx2d.fillRect(w * 0.24, h * 0.30, w * 0.52, h * 0.64);
        ctx2d.strokeStyle = '#DCE8F2';
        ctx2d.lineWidth = 5;
        for (let i = 1; i <= 5; i++) {
            const ty = h * (0.16 + i * 0.14);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.16, ty);
            ctx2d.lineTo(w * (i % 2 === 1 ? 0.84 : 0.56), ty);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX', w * 0.5, h * 0.11, w * 0.84);
        ctx2d.fillText('MIN', w * 0.5, h * 0.96, w * 0.84);
    }, { width: 128, height: 512, transparent: false, roughness: 0.18, metalness: 0.05 });

    const matSpecPlate = makeCanvasDecal('mat_hum_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A2029';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6D7A8A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E4ECF4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ULTRASONIC 2.4MHz', 28, h * 0.34, w - 56);
        ctx2d.fillStyle = '#9AA8B8';
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('24V DC · 28W · 4.5L TANK', 28, h * 0.66, w - 56);
        ctx2d.fillText('IPX4 SEALED · CE / FCC', 28, h * 0.86, w - 56);
    }, { width: 512, height: 192, transparent: false, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hum_body) matByName.mat_hum_body.color.set(p.body);
        if (matByName.mat_hum_metal) matByName.mat_hum_metal.color.set(p.metal);
        if (matByName.mat_hum_rubber) matByName.mat_hum_rubber.color.set(p.rubber);
        if (matByName.mat_hum_glass) matByName.mat_hum_glass.color.set(p.glass);
        if (matByName.mat_hum_water) matByName.mat_hum_water.color.set(p.water);
        if (matByName.mat_hum_aroma_pad) matByName.mat_hum_aroma_pad.color.set(p.pad);
        if (matByName.mat_hum_glow) {
            matByName.mat_hum_glow.color.set(g);
            setDayEmissive(matByName.mat_hum_glow, g, 0.35);
            setNightEmissive(matByName.mat_hum_glow, g, 1.50);
        }
        if (matByName.mat_hum_mist) {
            setDayEmissive(matByName.mat_hum_mist, '#FFFFFF', 0.08);
            setNightEmissive(matByName.mat_hum_mist, g, 0.40);
        }
        if (matByName.mat_hum_oled_decal) {
            setDayEmissive(matByName.mat_hum_oled_decal, g, 0.32);
            setNightEmissive(matByName.mat_hum_oled_decal, g, 1.25);
        }
    });

    // 1. Primary Base Housing & Non-Slip Rubber Feet
    const baseBodyGeo = makeLatheProfile([
        [0, L.baseBotY],
        [L.rBaseBot * 0.88, L.baseBotY],
        [L.rBaseBot, L.baseBotY + 0.024 * S],
        [L.rBaseMid, L.baseBotY + L.baseH * 0.42],
        [L.rBaseMid * 0.99, L.baseBotY + L.baseH * 0.78],
        [L.rWaist, L.baseTopY - 0.016 * S],
        [L.rWaist * 0.92, L.baseTopY],
        [0, L.baseTopY]
    ], 32);
    const baseBody = markNamedPart(makeMesh('humidifier_base_body', baseBodyGeo, matBody));
    animGroup.add(baseBody);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.88, 0],
        [L.rFoot, 0.008 * S],
        [L.rFoot * 0.96, L.footH],
        [0, L.footH]
    ], 14);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const foot = makeMesh(`humidifier_rubber_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * (L.rBaseBot * 0.68), 0, Math.sin(ang) * (L.rBaseBot * 0.68));
        animGroup.add(foot);
    }
    footGeo.dispose();

    const baseSkirtRing = makeMesh('humidifier_base_skirt_ring', new THREE.TorusGeometry(L.rBaseBot * 0.985, 0.011 * S, 10, 32), matMetal);
    baseSkirtRing.rotation.x = Math.PI * 0.5;
    baseSkirtRing.position.set(0, L.baseBotY + 0.022 * S, 0);
    animGroup.add(baseSkirtRing);

    const waistCollarGeo = makeLatheProfile([
        [0, L.baseTopY - 0.028 * S],
        [L.rWaist + 0.008 * S, L.baseTopY - 0.028 * S],
        [L.rWaist + 0.012 * S, L.baseTopY - 0.010 * S],
        [L.rWaist + 0.004 * S, L.baseTopY + 0.004 * S],
        [0, L.baseTopY + 0.004 * S]
    ], 32);
    const waistCollar = markNamedPart(makeMesh('humidifier_waist_collar', waistCollarGeo, matMetal));
    animGroup.add(waistCollar);

    // 2. Ambient LED Mood-Light Halo (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + 0.011 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloGeo = new THREE.TorusGeometry(L.rWaist - 0.004 * S, 0.012 * S, 10, 32);
    const haloMesh = makeMesh('humidifier_led_halo', haloGeo, matGlow, false);
    haloMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    const innerGasketGeo = makeLatheProfile([
        [0, L.baseTopY - 0.006 * S],
        [L.rWaist - 0.018 * S, L.baseTopY - 0.006 * S],
        [L.rWaist - 0.018 * S, L.tankBotY + 0.014 * S],
        [0, L.tankBotY + 0.014 * S]
    ], 24);
    const innerGasket = makeMesh('humidifier_seal_gasket', innerGasketGeo, matRubber);
    animGroup.add(innerGasket);

    // 3. Front Control Bezel, OLED Telemetry Display, Rotary Mist Dial & Capacitive Buttons
    const bezelY = L.baseBotY + L.baseH * 0.52;
    const bezelW = 0.22 * S;
    const bezelH = 0.21 * S;
    const bezelD = 0.068 * S;
    const controlBezel = markNamedPart(makeMesh(
        'humidifier_control_bezel',
        makeRoundedBox(bezelW, bezelH, bezelD, 0.016 * S, 3, L.smoothness),
        matRubber
    ));
    controlBezel.position.set(0, bezelY, L.rBaseMid - 0.018 * S);
    animGroup.add(controlBezel);

    const bezelTrim = makeMesh(
        'humidifier_control_trim',
        makeRecessedPanel(bezelW * 0.90, bezelH * 0.44, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S),
        matMetal
    );
    bezelTrim.position.set(0, bezelY + bezelH * 0.20, L.rBaseMid + bezelD * 0.5 - 0.016 * S);
    animGroup.add(bezelTrim);

    mountSurfaceDecal('humidifier_oled_screen', controlBezel, matOled, [bezelW * 0.78, bezelH * 0.34], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, bezelH * 0.20], parent: animGroup
    });

    const dialZ = L.rBaseMid + bezelD * 0.5 - 0.016 * S;
    const dialY = bezelY - bezelH * 0.22;
    const dialBaseGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.06, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const dialBase = makeMesh('humidifier_dial_collar', dialBaseGeo, matMetal);
    dialBase.rotation.x = Math.PI * 0.5;
    dialBase.position.set(0, dialY, dialZ - 0.004 * S);
    animGroup.add(dialBase);

    const dialKnobGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.92, 0], [L.rDial * 0.94, 0.028 * S], [L.rDial * 0.80, 0.036 * S], [0, 0.036 * S]
    ], 20);
    const dialKnob = markNamedPart(makeMesh('humidifier_mist_dial', dialKnobGeo, matBody));
    dialKnob.rotation.x = Math.PI * 0.5;
    dialKnob.position.set(0, dialY, dialZ + 0.006 * S);
    animGroup.add(dialKnob);

    const dialIndicator = makeMesh('humidifier_dial_led', makeRoundedBox(0.010 * S, 0.020 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlow, false);
    dialIndicator.position.set(0, dialY + L.rDial * 0.48, dialZ + 0.040 * S);
    animGroup.add(dialIndicator);

    const btnGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    for (const [idx, sx] of [-1, 1].entries()) {
        const btn = makeMesh(`humidifier_touch_btn_${idx + 1}`, btnGeo, matMetal);
        btn.position.set(sx * (bezelW * 0.34), dialY, dialZ + 0.002 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // 4. Translucent Water Tank, Opaque Inner Water, Mist Chimney & Side Level Gauge
    const tankGeo = makeLatheProfile([
        [0, L.tankBotY],
        [L.rTankBot * 0.96, L.tankBotY],
        [L.rTankBot, L.tankBotY + 0.028 * S],
        [L.rTankBot * 0.98, L.tankBotY + L.tankH * 0.46],
        [L.rTankTop * 1.02, L.tankTopY - 0.036 * S],
        [L.rTankTop, L.tankTopY],
        [0, L.tankTopY]
    ], 32);
    const tankShell = markNamedPart(makeMesh('humidifier_water_tank', tankGeo, matTankGlass, false));
    tankShell.renderOrder = 4;
    animGroup.add(tankShell);

    const waterFillTopY = L.tankBotY + L.tankH * 0.72;
    const waterGeo = makeLatheProfile([
        [0, L.tankBotY + 0.018 * S],
        [L.rWaterBot, L.tankBotY + 0.022 * S],
        [L.rWaterTop, waterFillTopY - 0.010 * S],
        [L.rWaterTop * 0.96, waterFillTopY],
        [0, waterFillTopY]
    ], 28);
    const waterVolume = markNamedPart(makeMesh('humidifier_water_volume', waterGeo, matWater, false));
    waterVolume.renderOrder = 2;
    animGroup.add(waterVolume);

    const chimneyGeo = makeLatheProfile([
        [0, L.baseTopY],
        [L.rChimney * 1.32, L.baseTopY],
        [L.rChimney, L.tankBotY + 0.08 * S],
        [L.rChimney * 0.88, L.tankTopY + 0.015 * S],
        [0, L.tankTopY + 0.015 * S]
    ], 18);
    const mistChimney = makeMesh('humidifier_mist_chimney', chimneyGeo, matBody, false);
    mistChimney.renderOrder = 1;
    animGroup.add(mistChimney);

    const gaugeH = L.tankH * 0.68;
    const gaugeHousing = markNamedPart(makeMesh(
        'humidifier_level_gauge_bezel',
        makeRoundedBox(0.036 * S, gaugeH, 0.056 * S, 0.008 * S, 2, L.smoothness),
        matMetal
    ));
    gaugeHousing.position.set(L.rTankBot * 0.94, L.tankBotY + L.tankH * 0.48, 0);
    animGroup.add(gaugeHousing);
    mountSurfaceDecal('humidifier_level_gauge_scale', gaugeHousing, matGauge, [0.038 * S, gaugeH * 0.86], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Top-Fill Lid & 360-Degree Rotating Dual-Port Mist Nozzle (ring_1_pivot)
    const lidGeo = makeLatheProfile([
        [0, L.tankTopY - 0.012 * S],
        [L.rLidOuter * 0.96, L.tankTopY - 0.012 * S],
        [L.rLidOuter, L.tankTopY + 0.018 * S],
        [L.rLidOuter * 0.96, L.lidTopY - 0.014 * S],
        [L.rLidOuter * 0.84, L.lidTopY],
        [0, L.lidTopY]
    ], 32);
    const topLid = markNamedPart(makeMesh('humidifier_top_lid', lidGeo, matBody));
    animGroup.add(topLid);

    const topFillRing = makeMesh('humidifier_top_fill_ring', new THREE.TorusGeometry(L.rLidOuter * 0.64, 0.010 * S, 10, 28), matMetal);
    topFillRing.rotation.x = Math.PI * 0.5;
    topFillRing.position.set(0, L.lidTopY + 0.002 * S, 0);
    animGroup.add(topFillRing);

    const nozzlePivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.lidTopY - 0.008 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const nozzleCapGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 1.12, 0],
        [L.rNozzle * 1.05, L.nozzleH * 0.55],
        [L.rNozzle * 0.86, L.nozzleH * 0.92],
        [L.rNozzle * 0.68, L.nozzleH],
        [0, L.nozzleH]
    ], 24);
    nozzlePivot.add(makeMesh('humidifier_nozzle_dome', nozzleCapGeo, matMetal));

    const portGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.072 * S, 0.012 * S, 2, L.smoothness);
    const portCavityGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2);
    for (const [idx, sx] of [-1, 1].entries()) {
        const port = makeMesh(`humidifier_nozzle_port_${idx === 0 ? 'r' : 'l'}`, portGeo, matBody);
        port.position.set(sx * 0.042 * S, L.nozzleH * 0.66, 0.024 * S);
        port.rotation.set(-0.32, sx * 0.28, 0);
        nozzlePivot.add(port);

        const cavity = makeMesh(`humidifier_nozzle_vent_${idx === 0 ? 'r' : 'l'}`, portCavityGeo, matRubber);
        cavity.position.set(sx * 0.046 * S, L.nozzleH * 0.78, 0.044 * S);
        cavity.rotation.set(-0.32, sx * 0.28, 0);
        nozzlePivot.add(cavity);
    }
    portGeo.dispose();
    portCavityGeo.dispose();

    // 6. Back-3/4 Industrial Detail: Recessed Air Intake, Louvers, Power Cord Boot & Spec Plate
    const intakePanel = markNamedPart(makeMesh(
        'humidifier_rear_intake_panel',
        makeRecessedPanel(0.20 * S, 0.11 * S, 0.044 * S, 0.016 * S, 0.022 * S, 0.006 * S),
        matRubber
    ));
    intakePanel.rotation.y = Math.PI;
    intakePanel.position.set(0, L.baseBotY + L.baseH * 0.62, -(L.rBaseMid - 0.014 * S));
    animGroup.add(intakePanel);

    const louverGeo = makeRoundedBox(0.155 * S, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.2);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`humidifier_rear_louver_${i + 1}`, louverGeo, matMetal);
        slat.position.set(0, L.baseBotY + L.baseH * 0.53 + i * 0.026 * S, -(L.rBaseMid + 0.002 * S));
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const specPlate = makeMesh('humidifier_rear_spec_plate', makeRoundedBox(0.16 * S, 0.062 * S, 0.024 * S, 0.006 * S, 2, L.smoothness), matMetal);
    specPlate.position.set(0, L.baseBotY + L.baseH * 0.24, -(L.rBaseBot - 0.006 * S));
    animGroup.add(specPlate);
    mountSurfaceDecal('humidifier_rear_spec_label', specPlate, matSpecPlate, [0.142 * S, 0.050 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const powerJack = makeMesh('humidifier_power_jack', makeRoundedBox(0.042 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.4), matRubber);
    powerJack.position.set(-0.11 * S, L.baseBotY + 0.055 * S, -(L.rBaseBot * 0.90));
    powerJack.rotation.y = 0.35;
    animGroup.add(powerJack);

    const cordGeo = makeTaperedTube([
        [-0.11 * S, L.baseBotY + 0.055 * S, -(L.rBaseBot * 0.92)],
        [-0.14 * S, L.baseBotY + 0.048 * S, -(L.rBaseBot + 0.055 * S)],
        [-0.17 * S, L.baseBotY + 0.020 * S, -(L.rBaseBot + 0.115 * S)]
    ], [0.015 * S, 0.011 * S, 0.009 * S], 12, 8);
    animGroup.add(makeMesh('humidifier_power_cord_boot', cordGeo, matRubber));

    // 7. Structure Knob A: Side Aroma Diffuser Tray & Arched Carry Handle
    if (hasAromaTray) {
        const trayY = L.baseBotY + L.baseH * 0.44;
        const trayBezel = markNamedPart(makeMesh(
            'humidifier_aroma_bezel',
            makeRoundedBox(0.048 * S, 0.064 * S, 0.125 * S, 0.010 * S, 2, L.smoothness),
            matMetal
        ));
        trayBezel.position.set(-(L.rBaseMid - 0.014 * S), trayY, 0);
        animGroup.add(trayBezel);

        const trayDrawer = makeMesh(
            'humidifier_aroma_drawer',
            makeRoundedBox(0.068 * S, 0.042 * S, 0.098 * S, 0.008 * S, 2, L.smoothness),
            matBody
        );
        trayDrawer.position.set(-(L.rBaseMid + 0.024 * S), trayY, 0);
        animGroup.add(trayDrawer);

        const aromaPad = makeMesh(
            'humidifier_aroma_pad',
            makeRoundedBox(0.044 * S, 0.014 * S, 0.072 * S, 0.005 * S, 2, 2.2),
            matPad
        );
        aromaPad.position.set(-(L.rBaseMid + 0.028 * S), trayY + 0.022 * S, 0);
        animGroup.add(aromaPad);

        const trayPull = makeMesh(
            'humidifier_aroma_pull',
            makeRoundedBox(0.016 * S, 0.024 * S, 0.052 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        trayPull.position.set(-(L.rBaseMid + 0.060 * S), trayY, 0);
        animGroup.add(trayPull);

        const handlePts = [
            [-L.rTankTop * 0.94, L.tankTopY - 0.045 * S, -0.02 * S],
            [-L.rTankTop * 1.06, L.lidTopY + 0.075 * S, -0.06 * S],
            [0, L.lidTopY + 0.165 * S, -0.10 * S],
            [L.rTankTop * 1.06, L.lidTopY + 0.075 * S, -0.06 * S],
            [L.rTankTop * 0.94, L.tankTopY - 0.045 * S, -0.02 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 20, 10, { profile: 'strap', aspect: 1.5, widthHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh('humidifier_carry_handle', handleGeo, matMetal)));

        const bossGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.024 * S, 12);
        for (const sx of [-1, 1]) {
            const boss = makeMesh(`humidifier_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matRubber);
            boss.rotation.z = Math.PI * 0.5;
            boss.position.set(sx * (L.rTankTop * 0.96), L.tankTopY - 0.045 * S, -0.02 * S);
            animGroup.add(boss);
        }
        bossGeo.dispose();
    }

    // 8. Structure Knob B: Stylized Cool Mist Plume & Micro-Droplets
    if (hasMistPlume) {
        for (const [idx, sx] of [-1, 1].entries()) {
            const plumePts = [
                [sx * 0.046 * S, L.nozzleH * 0.80, 0.042 * S],
                [sx * 0.078 * S, L.nozzleH + 0.095 * S, 0.068 * S],
                [sx * 0.105 * S, L.nozzleH + 0.215 * S, 0.055 * S],
                [sx * 0.088 * S, L.nozzleH + 0.315 * S, 0.020 * S]
            ];
            const streamGeo = makeTaperedTube(plumePts, [0.016 * S, 0.032 * S, 0.048 * S, 0.018 * S], 16, 10, { vfxFadeEnds: true });
            const streamMesh = makeMesh(`humidifier_mist_stream_${idx === 0 ? 'r' : 'l'}`, streamGeo, matMist, false);
            streamMesh.renderOrder = 6;
            nozzlePivot.add(streamMesh);
        }

        const puffSpecs = [
            { pos: [0.095 * S, L.nozzleH + 0.245 * S, 0.052 * S], r: 0.052 * S, seed: 11 },
            { pos: [-0.098 * S, L.nozzleH + 0.235 * S, 0.048 * S], r: 0.048 * S, seed: 23 },
            { pos: [0.025 * S, L.nozzleH + 0.315 * S, 0.018 * S], r: 0.058 * S, seed: 37 },
            { pos: [-0.042 * S, L.nozzleH + 0.365 * S, -0.012 * S], r: 0.042 * S, seed: 51 }
        ];
        puffSpecs.forEach((pf, idx) => {
            const puffMesh = makeMesh(
                `humidifier_mist_puff_${idx + 1}`,
                makeSmoothBlob(pf.r, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 2.2, scaleY: 0.86, seed: pf.seed }),
                matMist,
                false
            );
            puffMesh.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
            puffMesh.renderOrder = 7;
            puffMesh.userData.allowFloat = true;
            nozzlePivot.add(puffMesh);
        });
    }

    const labelTopY = hasMistPlume ? L.totalTopY + 0.42 * S : L.totalTopY + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mist_emitter', nozzlePivot, [0, L.nozzleH + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addAutoCollider([baseBody, tankShell, topLid], { name: 'col_humidifier_main', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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