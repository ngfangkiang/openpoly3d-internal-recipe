// Asset: humidifier_mist | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Ultrasonic mist humidifier showcase prop with OLED humidity console, translucent water tank, and swirling mist plume.

export const meta = {
    id: 'humidifier_mist',
    name: 'Ultrasonic Mist Humidifier',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'mist_emitter'],
    sceneTags: ['humidifier', 'mist', 'appliance', 'ecommerce', 'product', 'smart_home', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_pearl', options: ['nordic_pearl', 'sage_ceramic', 'obsidian_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.06 },
        hasMistPlume: { type: 'boolean', group: 'structure', default: true },
        hasAromaTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Pearl Mist',
            values: { colorway: 'nordic_pearl', accentColor: '', tankHeight: 0.56, hasMistPlume: true, hasAromaTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desk Unit',
            values: { colorway: 'sage_ceramic', accentColor: '', tankHeight: 0.44, hasMistPlume: false, hasAromaTray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Studio Tower',
            values: { colorway: 'obsidian_slate', accentColor: '', tankHeight: 0.72, hasMistPlume: true, hasAromaTray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ambient Glow',
            values: { colorway: 'nordic_pearl', accentColor: '#00E5FF', tankHeight: 0.56, hasMistPlume: true, hasAromaTray: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sage Aroma Standby',
            values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', tankHeight: 0.50, hasMistPlume: false, hasAromaTray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['smart_air_purifier', 'minimal_desk_lamp', 'aroma_diffuser_bottle', 'smart_thermostat_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeErodedVortexGeo,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_pearl', 'sage_ceramic', 'obsidian_slate'], 'nordic_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 0.44, 0.72, 0.56);
    const hasMistPlume = options.hasMistPlume !== undefined ? Boolean(options.hasMistPlume) : true;
    const hasAromaTray = options.hasAromaTray !== undefined ? Boolean(options.hasAromaTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, hasMistPlume, hasAromaTray, nightMode, scale: S });

    const PALETTES = {
        nordic_pearl: { body: '#EDEAE4', trim: '#2E343E', metal: '#C6CED6', water: '#7AD7F0', strap: '#B08968', glow: '#00E5FF' },
        sage_ceramic: { body: '#C7D6CB', trim: '#35403B', metal: '#D4A24C', water: '#82E0CE', strap: '#8D6748', glow: '#5CE1E6' },
        obsidian_slate: { body: '#373D47', trim: '#1E2229', metal: '#AEB8C4', water: '#58B4E3', strap: '#5A3A22', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseH = 0.26 * S;
    const tankH = tankHeight * S;
    const tankTopY = baseH + tankH;
    const lidTopY = tankTopY + 0.088 * S;
    const L = strictLayout({
        S,
        rBase: 0.25 * S,
        baseH,
        tankH,
        rTank: 0.234 * S,
        tankTopY,
        lidTopY,
        nozzleMouthY: lidTopY - 0.014 * S,
        hasMistPlume: hasMistPlume ? 1 : 0,
        hasAromaTray: hasAromaTray ? 1 : 0
    });

    const matBody = makeMat('mat_hum_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.28
    });
    const matTrim = makeMat('mat_hum_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hum_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_hum_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_hum_tank_glass', 'glass_clear', {
        color: '#E6F5FA', roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matWater = makeMat('mat_hum_water', 'primary_surface', {
        color: pal.water, roughness: 0.12, metalness: 0.10, hdrClearcoat: 0.75,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.22 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    const matGlow = makeMat('mat_hum_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.15] });

    const mistAlphaTex = makeVfxAlphaGradient('soft_smoke_puff', {
        size: 128, wrap: 'repeat', steps: 5, seed: 19,
        colorRamp: ['#FFFFFF', '#E6F8FF', '#BBEBFF', '#8FD3F4']
    });
    const matMistVortex = makeMat('mat_hum_mist_vortex', 'emissive_core', {
        color: '#F2FBFF', map: mistAlphaTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.0,
        side: THREE.DoubleSide, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: '#D8F3FF', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    registerMaterialEffect(matMistVortex, { scrollUV: [0.0, -0.28], pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const matMistHalo = makeMat('mat_hum_mist_halo', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.65, metalness: 0.0,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matMistPuff = makeMat('mat_hum_mist_puff', 'primary_surface', {
        color: '#F4FBFF', roughness: 0.52, metalness: 0.02,
        emissive: '#CBEFFF', emissiveIntensity: nightMode ? 0.32 : 0.08,
        dayEmissive: '#CBEFFF', dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hum_body) matByName.mat_hum_body.color.set(p.body);
        if (matByName.mat_hum_trim) matByName.mat_hum_trim.color.set(p.trim);
        if (matByName.mat_hum_metal) matByName.mat_hum_metal.color.set(p.metal);
        if (matByName.mat_hum_strap) matByName.mat_hum_strap.color.set(p.strap);
        if (matByName.mat_hum_water) {
            matByName.mat_hum_water.color.set(p.water);
            setDayEmissive(matByName.mat_hum_water, g, 0.04);
            setNightEmissive(matByName.mat_hum_water, g, 0.22);
        }
        if (matByName.mat_hum_led_glow) {
            matByName.mat_hum_led_glow.color.set(g);
            setDayEmissive(matByName.mat_hum_led_glow, g, 0.42);
            setNightEmissive(matByName.mat_hum_led_glow, g, 1.55);
        }
        if (matByName.mat_hum_mist_vortex) setNightEmissive(matByName.mat_hum_mist_vortex, g, 0.45);
        if (matByName.mat_hum_mist_puff) setNightEmissive(matByName.mat_hum_mist_puff, g, 0.32);
    });

    const latheSeg = lodSeg(32, 18);
    const solidTargets = [];

    // ---- 1. Rubber Feet & Sculpted Motor Base ----
    const footGeo = makeRoundedBox(0.068 * S, 0.026 * S, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`humidifier_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * 0.125 * S, 0.013 * S, sz * 0.125 * S);
            animGroup.add(foot);
            solidTargets.push(foot);
        }
    }
    footGeo.dispose();

    const baseProfile = [
        [0, 0.016 * S],
        [0.205 * S, 0.016 * S],
        [0.232 * S, 0.032 * S],
        [0.248 * S, 0.085 * S],
        [0.250 * S, 0.165 * S],
        [0.240 * S, 0.232 * S],
        [0.214 * S, 0.246 * S],
        [0.214 * S, L.baseH],
        [0, L.baseH]
    ];
    const baseBody = markNamedPart(makeMesh('humidifier_base_body', makeLatheProfile(baseProfile, latheSeg), matBody));
    animGroup.add(baseBody);
    solidTargets.push(baseBody);

    const baseTrimRing = makeMesh(
        'humidifier_base_trim_ring',
        new THREE.TorusGeometry(0.234 * S, 0.010 * S, 8, latheSeg),
        matMetal
    );
    baseTrimRing.rotation.x = Math.PI * 0.5;
    baseTrimRing.position.set(0, 0.034 * S, 0);
    animGroup.add(baseTrimRing);

    const ledRing = markNamedPart(makeMesh(
        'humidifier_led_ring',
        new THREE.TorusGeometry(0.228 * S, 0.013 * S, 10, latheSeg),
        matGlow,
        false
    ));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.baseH - 0.008 * S, 0);
    animGroup.add(ledRing);

    // ---- 2. Front Control Console & 512px OLED Display ----
    const consoleBezel = markNamedPart(makeMesh(
        'humidifier_console_bezel',
        makeRoundedBox(0.188 * S, 0.118 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
        matTrim
    ));
    mountOnBounds(consoleBezel, baseBody, '+z', 0.014 * S, [0, -0.008 * S, 0], animGroup);
    solidTargets.push(consoleBezel);

    const matOled = makeCanvasDecal('mat_hum_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Water droplet glyph
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(82, 54);
        ctx2d.bezierCurveTo(114, 108, 122, 148, 82, 166);
        ctx2d.bezierCurveTo(42, 148, 50, 108, 82, 54);
        ctx2d.fill();
        // Humidity readout
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 96px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('55%', 148, 104, 210);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MIST AUTO', 152, 174, 200);
        // 3-step mist intensity bars
        for (let i = 0; i < 3; i++) {
            const barH = 26 + i * 24;
            ctx2d.fillStyle = i < 2 ? glowHex : '#2D394B';
            ctx2d.fillRect(386 + i * 34, 172 - barH, 22, barH);
        }
    }, {
        width: 512, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('humidifier_oled_screen', consoleBezel, matOled, [0.152 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.013 * S], parent: animGroup
    });

    const btnGeo = new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.010 * S, 10);
    for (const [idx, bx] of [-0.048 * S, 0, 0.048 * S].entries()) {
        const btn = makeMesh(`humidifier_btn_${idx + 1}`, btnGeo, idx === 1 ? matGlow : matMetal, idx !== 1);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bx, consoleBezel.position.y - 0.036 * S, consoleBezel.position.z + 0.021 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // ---- 3. Rear Air-Intake Louver Bay & Power Port (Back-3/4 Polish) ----
    const rearIntake = markNamedPart(makeMesh(
        'humidifier_rear_intake',
        makeRecessedPanel(0.175 * S, 0.098 * S, 0.040 * S, 0.016 * S, 0.022 * S, 0.006 * S),
        matTrim
    ));
    rearIntake.rotation.y = Math.PI;
    mountOnBounds(rearIntake, baseBody, '-z', 0.014 * S, [0, 0.012 * S, 0], animGroup);

    const louverGeo = makeRoundedBox(0.132 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`humidifier_rear_fin_${i + 1}`, louverGeo, matMetal);
        fin.position.set(0, rearIntake.position.y + (i - 1) * 0.020 * S, rearIntake.position.z - 0.006 * S);
        animGroup.add(fin);
    }
    louverGeo.dispose();

    const powerCollar = makeMesh('humidifier_power_collar', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.016 * S, 10), matMetal);
    powerCollar.rotation.x = Math.PI * 0.5;
    powerCollar.position.set(0, 0.058 * S, -(L.rBase - 0.010 * S));
    const powerPin = makeMesh('humidifier_power_port', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.018 * S, 8), matTrim);
    powerPin.rotation.x = Math.PI * 0.5;
    powerPin.position.set(0, 0.058 * S, -(L.rBase - 0.006 * S));
    animGroup.add(powerCollar, powerPin);

    // ---- 4. Water Tank, Opaque Water Column & Ultrasonic Mist Chimney ----
    const collarBot = makeMesh(
        'humidifier_tank_collar_bot',
        makeLatheProfile([
            [0, L.baseH - 0.002 * S],
            [0.238 * S, L.baseH - 0.002 * S],
            [0.242 * S, L.baseH + 0.012 * S],
            [0.236 * S, L.baseH + 0.026 * S],
            [0, L.baseH + 0.026 * S]
        ], latheSeg),
        matMetal
    );
    animGroup.add(collarBot);
    solidTargets.push(collarBot);

    const waterProfile = [
        [0, L.baseH + 0.024 * S],
        [0.204 * S, L.baseH + 0.024 * S],
        [0.208 * S, L.baseH + L.tankH * 0.38],
        [0.198 * S, L.baseH + L.tankH * 0.72],
        [0.186 * S, L.baseH + L.tankH * 0.75],
        [0, L.baseH + L.tankH * 0.75]
    ];
    const waterColumn = markNamedPart(makeMesh('humidifier_water_column', makeLatheProfile(waterProfile, latheSeg), matWater));
    animGroup.add(waterColumn);

    const chimneyProfile = [
        [0, L.baseH + 0.020 * S],
        [0.044 * S, L.baseH + 0.020 * S],
        [0.040 * S, L.baseH + L.tankH * 0.55],
        [0.036 * S, L.tankTopY + 0.040 * S],
        [0, L.tankTopY + 0.040 * S]
    ];
    const mistChimney = markNamedPart(makeMesh('humidifier_mist_chimney', makeLatheProfile(chimneyProfile, lodSeg(18, 12)), matBody));
    animGroup.add(mistChimney);

    const tankProfile = [
        [0, L.baseH + 0.018 * S],
        [0.232 * S, L.baseH + 0.018 * S],
        [0.238 * S, L.baseH + L.tankH * 0.45],
        [0.228 * S, L.baseH + L.tankH * 0.82],
        [0.218 * S, L.tankTopY],
        [0, L.tankTopY]
    ];
    const waterTank = markNamedPart(makeMesh('humidifier_water_tank', makeLatheProfile(tankProfile, latheSeg), matGlass, false));
    animGroup.add(waterTank);
    solidTargets.push(waterTank);

    const levelGauge = makeMesh(
        'humidifier_water_gauge_strip',
        makeRoundedBox(0.016 * S, L.tankH * 0.68, 0.014 * S, 0.004 * S, 1, 2.2),
        matMetal
    );
    levelGauge.position.set(0, L.baseH + L.tankH * 0.50, L.rTank + 0.002 * S);
    animGroup.add(levelGauge);

    const collarTop = makeMesh(
        'humidifier_tank_collar_top',
        makeLatheProfile([
            [0, L.tankTopY - 0.016 * S],
            [0.225 * S, L.tankTopY - 0.016 * S],
            [0.228 * S, L.tankTopY + 0.002 * S],
            [0.222 * S, L.tankTopY + 0.018 * S],
            [0, L.tankTopY + 0.018 * S]
        ], latheSeg),
        matMetal
    );
    animGroup.add(collarTop);
    solidTargets.push(collarTop);

    // ---- 5. Domed Top Lid & Top-Down Vent Detail ----
    const lidProfile = [
        [0, L.tankTopY + 0.010 * S],
        [0.218 * S, L.tankTopY + 0.010 * S],
        [0.208 * S, L.tankTopY + 0.044 * S],
        [0.175 * S, L.tankTopY + 0.076 * S],
        [0.140 * S, L.lidTopY],
        [0.095 * S, L.lidTopY - 0.006 * S],
        [0.068 * S, L.lidTopY - 0.022 * S],
        [0, L.lidTopY - 0.022 * S]
    ];
    const topLid = markNamedPart(makeMesh('humidifier_top_lid', makeLatheProfile(lidProfile, latheSeg), matBody));
    animGroup.add(topLid);
    solidTargets.push(topLid);

    const lidBezel = makeMesh(
        'humidifier_lid_bezel',
        new THREE.TorusGeometry(0.142 * S, 0.011 * S, 10, latheSeg),
        matMetal
    );
    lidBezel.rotation.x = Math.PI * 0.5;
    lidBezel.position.set(0, L.lidTopY - 0.003 * S, 0);
    animGroup.add(lidBezel);

    const ventGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const vent = makeMesh(`humidifier_top_vent_${i + 1}`, ventGeo, matTrim);
        vent.position.set(Math.cos(ang) * 0.168 * S, L.tankTopY + 0.072 * S, Math.sin(ang) * 0.168 * S);
        vent.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // ---- 6. Articulated Ultrasonic Nozzle (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.nozzleMouthY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.7 }
    }));

    const nozzleHousing = makeMesh(
        'humidifier_nozzle_housing',
        makeLatheProfile([
            [0, -0.014 * S],
            [0.064 * S, -0.014 * S],
            [0.060 * S, 0.022 * S],
            [0.048 * S, 0.044 * S],
            [0, 0.044 * S]
        ], lodSeg(24, 14)),
        matTrim
    );
    const atomizerRing = makeMesh(
        'humidifier_atomizer_core',
        new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, lodSeg(20, 12)),
        matGlow,
        false
    );
    atomizerRing.rotation.x = Math.PI * 0.5;
    atomizerRing.position.set(0, 0.040 * S, 0);

    const nozzleCap = makeMesh(
        'humidifier_nozzle_cap',
        makeRoundedBox(0.074 * S, 0.028 * S, 0.074 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    nozzleCap.position.set(0, 0.032 * S, 0);
    corePivot.add(nozzleHousing, atomizerRing, nozzleCap);

    // ---- 7. Optional Side Aroma Tray & Leather Carry Handle (`hasAromaTray`) ----
    if (hasAromaTray) {
        const aromaTray = markNamedPart(makeMesh(
            'humidifier_aroma_tray',
            makeRoundedBox(0.042 * S, 0.056 * S, 0.092 * S, 0.010 * S, 2, roleProfile.smoothness),
            matTrim
        ));
        mountOnBounds(aromaTray, baseBody, '+x', 0.014 * S, [0, -0.016 * S, 0], animGroup);

        const aromaTab = makeMesh(
            'humidifier_aroma_pull_tab',
            makeRoundedBox(0.016 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, 2.2),
            matMetal
        );
        aromaTab.position.set(aromaTray.position.x + 0.020 * S, aromaTray.position.y, 0);
        animGroup.add(aromaTab);

        const lugGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.026 * S, 10);
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`humidifier_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
            lug.rotation.z = Math.PI * 0.5;
            lug.position.set(sx * 0.224 * S, L.tankTopY + 0.002 * S, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const archPts = [
            [-0.228 * S, L.tankTopY + 0.002 * S, 0],
            [-0.232 * S, L.lidTopY + 0.055 * S, 0],
            [-0.145 * S, L.lidTopY + 0.145 * S, 0],
            [0, L.lidTopY + 0.168 * S, 0],
            [0.145 * S, L.lidTopY + 0.145 * S, 0],
            [0.232 * S, L.lidTopY + 0.055 * S, 0],
            [0.228 * S, L.tankTopY + 0.002 * S, 0]
        ];
        const carryHandle = markNamedPart(makeMesh(
            'humidifier_carry_handle',
            makeTaperedTube(archPts, 0.019 * S, lodSeg(24, 16), 8, {
                profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
            }),
            matStrap
        ));
        animGroup.add(carryHandle);
    }

    // ---- 8. Optional Rising Ultrasonic Mist Plume (`hasMistPlume`) ----
    if (hasMistPlume) {
        const mistPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.nozzleMouthY + 0.042 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.020 * S, bobHz: 0.85 }
        }));

        const mistVortex = makeMesh(
            'humidifier_mist_vortex',
            makeErodedVortexGeo(0.030 * S, 0.155 * S, 0.34 * S, {
                radialSeg: lodSeg(18, 12), heightSeg: 9, twistTurns: 0.65, waistPinch: 0.16, vfxFadeEnds: true
            }),
            matMistVortex,
            false
        );
        mistVortex.receiveShadow = false;
        mistVortex.userData.allowFloat = true;
        mistPivot.add(mistVortex);

        const mistHalo = makeMesh(
            'humidifier_mist_halo',
            makeErodedVortexGeo(0.046 * S, 0.195 * S, 0.28 * S, {
                radialSeg: lodSeg(16, 10), heightSeg: 6, twistTurns: 0.40, waistPinch: 0.12
            }),
            matMistHalo,
            false
        );
        mistHalo.position.y = 0.02 * S;
        mistHalo.receiveShadow = false;
        mistHalo.userData.allowFloat = true;
        mistPivot.add(mistHalo);

        const puffSpecs = [
            { y: 0.09 * S, r: 0.036 * S, rad: 0.042 * S, ang: 0.4, seed: 11 },
            { y: 0.15 * S, r: 0.044 * S, rad: 0.068 * S, ang: 2.1, seed: 23 },
            { y: 0.22 * S, r: 0.052 * S, rad: 0.088 * S, ang: 3.9, seed: 37 },
            { y: 0.29 * S, r: 0.046 * S, rad: 0.105 * S, ang: 5.2, seed: 53 },
            { y: 0.35 * S, r: 0.034 * S, rad: 0.075 * S, ang: 1.1, seed: 71 }
        ];
        for (const [idx, pf] of puffSpecs.entries()) {
            const puffGeo = makeSmoothBlob(pf.r, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.2, scaleY: 0.85, seed: pf.seed });
            const puff = makeMesh(`humidifier_mist_puff_${idx + 1}`, puffGeo, matMistPuff, false);
            puff.position.set(Math.cos(pf.ang) * pf.rad, pf.y, Math.sin(pf.ang) * pf.rad);
            puff.receiveShadow = false;
            puff.userData.allowFloat = true;
            mistPivot.add(puff);
        }
    }

    // ---- 9. Sockets & Analytical Collider ----
    const topAnchorY = hasMistPlume ? L.nozzleMouthY + 0.46 * S : L.lidTopY + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mist_fx', corePivot, [0, 0.046 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addAutoCollider(solidTargets, { name: 'col_humidifier_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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