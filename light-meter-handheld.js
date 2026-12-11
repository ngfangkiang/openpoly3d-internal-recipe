// Asset: light_meter_handheld | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Handheld Incident & 1-Degree Spot Photography Light Meter (Web3D Commercial Showcase)
export const meta = {
    id: 'light_meter_handheld',
    name: 'Handheld Incident Light Meter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_meter', 'camera_gear'],
    sceneTags: ['light_meter', 'photography', 'cinema', 'handheld', 'gadget', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_pro', options: ['graphite_pro', 'silver_classic', 'cinema_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        hasSpotFinder: { type: 'boolean', group: 'structure', default: true },
        hasDeskCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite Pro Studio',
            values: { colorway: 'graphite_pro', accentColor: '', bodyThickness: 0.22, hasSpotFinder: true, hasDeskCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Classic Meter',
            values: { colorway: 'silver_classic', accentColor: '', bodyThickness: 0.18, hasSpotFinder: false, hasDeskCradle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Cinema Master Kit',
            values: { colorway: 'cinema_amber', accentColor: '', bodyThickness: 0.28, hasSpotFinder: true, hasDeskCradle: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Backlit Night Set',
            values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyThickness: 0.24, hasSpotFinder: true, hasDeskCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Silver Incident Desk',
            values: { colorway: 'silver_classic', accentColor: '#FF9E2C', bodyThickness: 0.20, hasSpotFinder: false, hasDeskCradle: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cinema_prime_lens', 'vintage_rangefinder_camera', 'studio_led_panel', 'color_checker_slate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_pro', 'silver_classic', 'cinema_amber'], 'graphite_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.18, 0.28, 0.22);
    const hasSpotFinder = options.hasSpotFinder !== undefined ? Boolean(options.hasSpotFinder) : true;
    const hasDeskCradle = options.hasDeskCradle !== undefined ? Boolean(options.hasDeskCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasSpotFinder, hasDeskCradle, nightMode, scale: S });

    const PALETTES = {
        graphite_pro: { body: '#3B424D', grip: '#22262D', metal: '#B8C4D0', trim: '#2A3038', accent: '#E0483E', glow: '#00E5FF', lcdBg: '#1B2826', lcdFg: '#9CEBD4' },
        silver_classic: { body: '#CFD6DE', grip: '#2D3138', metal: '#DCE4EC', trim: '#4A525E', accent: '#D97724', glow: '#FF9E2C', lcdBg: '#232B24', lcdFg: '#C5E8A6' },
        cinema_amber: { body: '#2F343B', grip: '#1D2026', metal: '#D4A24C', trim: '#3D352E', accent: '#F29F38', glow: '#FF9E2C', lcdBg: '#241E18', lcdFg: '#FFD18A' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cradleH = hasDeskCradle ? 0.14 * S : 0;
    const meterBotY = hasDeskCradle ? cradleH - 0.018 * S : 0.018 * S;
    const bodyW = 0.50 * S;
    const bodyH = 0.86 * S;
    const bodyD = bodyThickness * S;
    const bodyCenterY = meterBotY + bodyH * 0.5;
    const turretBaseY = meterBotY + bodyH - 0.018 * S;
    const turretH = 0.25 * S;
    const topY = turretBaseY + turretH + 0.04 * S;

    const L = strictLayout({
        S,
        cradleW: 0.72 * S,
        cradleH,
        cradleD: 0.52 * S,
        meterBotY,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        turretBaseY,
        turretH,
        turretX: -0.065 * S,
        rTurret: 0.145 * S,
        rDome: 0.118 * S,
        rDial: 0.095 * S,
        rLens: 0.092 * S,
        rPort: 0.024 * S,
        rScrew: 0.014 * S,
        rEyelet: 0.032 * S,
        topY
    });

    const matBody = makeMat('mat_meter_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.12, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_meter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_meter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_meter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matDome = makeMat('mat_lumisphere_dome', 'primary_surface', {
        color: '#F7F9FC', roughness: 0.34, metalness: 0.02, hdrClearcoat: 0.55
    });
    const matAccent = makeMat('mat_meter_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.40
    });
    const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matLed = makeMat('mat_meter_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_meter_body) matByName.mat_meter_body.color.set(p.body);
        if (matByName.mat_meter_grip) matByName.mat_meter_grip.color.set(p.grip);
        if (matByName.mat_meter_metal) matByName.mat_meter_metal.color.set(p.metal);
        if (matByName.mat_meter_trim) matByName.mat_meter_trim.color.set(p.trim);
        if (matByName.mat_meter_accent) matByName.mat_meter_accent.color.set(p.accent);
        if (matByName.mat_meter_led) {
            matByName.mat_meter_led.color.set(g);
            setDayEmissive(matByName.mat_meter_led, g, 0.35);
            setNightEmissive(matByName.mat_meter_led, g, 1.55);
        }
    });

    if (hasDeskCradle) {
        const cradlePlinth = markNamedPart(makeMesh(
            'meter_desk_cradle',
            makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.036 * S, 3, roleProfile.smoothness),
            matGrip
        ));
        cradlePlinth.position.set(0, L.cradleH * 0.5, 0);
        animGroup.add(cradlePlinth);

        const cradlePocket = makeMesh(
            'meter_cradle_pocket',
            makeRecessedPanel(L.bodyW + 0.055 * S, 0.036 * S, L.bodyD + 0.055 * S, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        );
        cradlePocket.position.set(0, L.cradleH + 0.004 * S, 0);
        animGroup.add(cradlePocket);

        const footGeo = makeRoundedBox(0.105 * S, 0.024 * S, 0.105 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.cradleW * 0.38), 0.012 * S, sz * (L.cradleD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'cradle_spec_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, cradlePlinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_meter_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#13171F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F5FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('L-858 PRO METER', 36, 72, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('INCIDENT · 1° SPOT · EV/LUX', 36, 124, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
        });
        mountSurfaceDecal('cradle_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const mainBody = markNamedPart(makeMesh(
        'meter_chassis_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.062 * S, 3, 2.55, 1.05),
        matBody
    ));
    mainBody.position.set(0, L.bodyCenterY, 0);
    animGroup.add(mainBody);

    const shoulderCap = makeMesh(
        'meter_top_shoulder',
        makeRoundedBox(L.bodyW * 0.86, 0.072 * S, L.bodyD * 0.88, 0.028 * S, 2, 2.5),
        matTrim
    );
    shoulderCap.position.set(0, L.turretBaseY - 0.004 * S, 0);
    animGroup.add(shoulderCap);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const gripPad = makeMesh(
            `meter_side_grip_${tag}`,
            makeRoundedBox(0.036 * S, L.bodyH * 0.56, L.bodyD * 0.72, 0.014 * S, 2, 2.4),
            matGrip
        );
        gripPad.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY - L.bodyH * 0.10, 0);
        animGroup.add(gripPad);

        for (let r = 0; r < 4; r++) {
            const rib = makeMesh(
                `meter_grip_rib_${tag}_${r}`,
                makeRoundedBox(0.014 * S, 0.016 * S, L.bodyD * 0.54, 0.005 * S, 2, 2.3),
                matTrim
            );
            rib.position.set(
                sx * (L.bodyW * 0.5 + 0.012 * S),
                L.bodyCenterY - L.bodyH * 0.24 + r * 0.072 * S,
                0
            );
            animGroup.add(rib);
        }
        if (idx === 0) {
            const syncCap = makeMesh(
                'meter_pc_sync_port',
                makeLatheProfile([
                    [0, 0], [L.rPort * 1.15, 0], [L.rPort * 1.15, 0.016 * S],
                    [L.rPort * 0.82, 0.022 * S], [L.rPort * 0.82, 0.036 * S], [0, 0.036 * S]
                ], 14),
                matMetal
            );
            syncCap.rotation.z = Math.PI * 0.5;
            syncCap.position.set(-L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY + L.bodyH * 0.18, 0);
            animGroup.add(syncCap);
        }
    }

    const lcdW = L.bodyW * 0.78;
    const lcdH = L.bodyH * 0.39;
    const lcdY = L.bodyCenterY + L.bodyH * 0.21;
    const lcdBayD = 0.044 * S;
    const lcdBezel = markNamedPart(makeMesh(
        'meter_lcd_bezel',
        makeRecessedPanel(lcdW, lcdH, lcdBayD, 0.030 * S, 0.020 * S, 0.008 * S, { face: '+z' }),
        matTrim
    ));
    lcdBezel.position.set(0, lcdY, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(lcdBezel);

    const lcdPlate = makeMesh(
        'meter_lcd_screen_plate',
        makeRoundedBox(lcdW - 0.068 * S, lcdH - 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4),
        matGrip
    );
    lcdPlate.position.set(0, lcdY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(lcdPlate);

    const matLcdDecal = makeCanvasDecal('mat_meter_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
        ctx2d.fillRect(16, 16, w - 32, 62);
        ctx2d.fillStyle = pal.lcdFg;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('INCIDENT  T-PRI', 28, 56, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 110, 28, 76, 36);
        ctx2d.fillStyle = '#0D1317';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ISO', w - 98, 55, 64);

        ctx2d.fillStyle = pal.lcdFg;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.fillText('f/5.6', 28, 212, w - 130);
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('.4', w - 102, 166, 80);

        ctx2d.font = 'bold 38px monospace';
        ctx2d.fillText('1/125s   ISO 400', 28, 276, w - 56);

        ctx2d.strokeStyle = pal.lcdFg;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(28, 326);
        ctx2d.lineTo(w - 28, 326);
        ctx2d.stroke();
        for (let i = 0; i <= 12; i++) {
            const tx = 28 + (i / 12) * (w - 56);
            const th = i % 3 === 0 ? 22 : 12;
            ctx2d.fillStyle = i === 8 ? glowHex : pal.lcdFg;
            ctx2d.fillRect(tx - 3, 326 - th, 6, th);
        }
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillStyle = pal.lcdFg;
        ctx2d.fillText('-3     0     +3 EV', 32, 362, w - 64);
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('meter_lcd_readout', lcdPlate, matLcdDecal, [lcdW - 0.080 * S, lcdH - 0.080 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lcdGlass = makeMesh(
        'meter_lcd_glass',
        makeRoundedBox(lcdW - 0.056 * S, lcdH - 0.056 * S, 0.008 * S, 0.004 * S, 2, 2.4),
        matGlass,
        false
    );
    lcdGlass.position.set(0, lcdY, L.bodyD * 0.5 + 0.022 * S);
    animGroup.add(lcdGlass);

    const deckY = L.bodyCenterY - L.bodyH * 0.17;
    const controlDeck = makeMesh(
        'meter_control_deck',
        makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.34, 0.032 * S, 0.022 * S, 0.012 * S, 0.006 * S, { face: '+z' }),
        matTrim
    );
    controlDeck.position.set(0, deckY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(controlDeck);

    for (const [idx, bx] of [-0.11 * S, 0, 0.11 * S].entries()) {
        const btn = makeMesh(
            `meter_func_btn_${idx}`,
            makeRoundedBox(0.068 * S, 0.038 * S, 0.024 * S, 0.010 * S, 2, 2.4),
            idx === 1 ? matMetal : matGrip
        );
        btn.position.set(bx, deckY + 0.095 * S, L.bodyD * 0.5 + 0.016 * S);
        animGroup.add(btn);
    }

    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, deckY - 0.032 * S, L.bodyD * 0.5 + 0.016 * S], {
        role: 'rotary_dial', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const dialWheel = makeMesh(
        'meter_jog_dial',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rDial, L.rDial * 0.89, 0.48), 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 })),
        matMetal
    );
    const dialCap = makeMesh(
        'meter_jog_dial_cap',
        makeLatheProfile([
            [0, 0], [L.rDial * 0.66, 0], [L.rDial * 0.68, 0.014 * S], [L.rDial * 0.58, 0.022 * S], [0, 0.022 * S]
        ], 18),
        matGrip
    );
    dialCap.rotation.x = Math.PI * 0.5;
    dialCap.position.set(0, 0, 0.008 * S);
    const dialPip = makeMesh('meter_jog_dial_pip', new THREE.SphereGeometry(0.011 * S, 8, 6), matAccent);
    dialPip.position.set(0, L.rDial * 0.45, 0.028 * S);
    dialPivot.add(dialWheel, dialCap, dialPip);

    const triggerCollar = makeMesh(
        'meter_measure_collar',
        makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.044 * S, 0.024 * S], [0, 0.024 * S]
        ], 16),
        matMetal
    );
    triggerCollar.rotation.z = -Math.PI * 0.5;
    triggerCollar.position.set(L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY + L.bodyH * 0.05, 0.025 * S);
    const triggerCap = markNamedPart(makeMesh(
        'meter_measure_button',
        makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.042 * S, 0.024 * S], [0.032 * S, 0.036 * S], [0, 0.038 * S]
        ], 16),
        matAccent
    ));
    triggerCap.rotation.z = -Math.PI * 0.5;
    triggerCap.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyCenterY + L.bodyH * 0.05, 0.025 * S);
    animGroup.add(triggerCollar, triggerCap);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', animGroup, [L.turretX, L.turretBaseY, 0], {
        role: 'sensor_turret', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turretNeck = makeMesh(
        'meter_turret_neck',
        makeLatheProfile([
            [0, -0.018 * S], [L.rTurret * 0.86, -0.018 * S], [L.rTurret * 0.90, 0.024 * S],
            [L.rTurret * 0.80, 0.048 * S], [0, 0.048 * S]
        ], 20),
        matMetal
    );
    const turretHead = markNamedPart(makeMesh(
        'meter_turret_housing',
        makeRoundedBox(L.rTurret * 1.92, L.turretH * 0.86, L.bodyD * 0.82, 0.055 * S, 3, 2.55),
        matBody
    ));
    turretHead.position.set(0, L.turretH * 0.52, 0);

    const domeBezel = makeMesh(
        'meter_lumisphere_bezel',
        makeLatheProfile([
            [0, 0], [L.rDome * 1.18, 0], [L.rDome * 1.20, 0.024 * S], [L.rDome * 1.06, 0.038 * S], [0, 0.038 * S]
        ], 24),
        matMetal
    );
    domeBezel.rotation.x = Math.PI * 0.5;
    domeBezel.position.set(0, L.turretH * 0.52, L.bodyD * 0.41 - 0.010 * S);

    const domePts = [[0, 0], [L.rDome, 0]];
    for (let i = 1; i <= 10; i++) {
        const a = (i / 10) * (Math.PI * 0.5);
        domePts.push([Math.cos(a) * L.rDome, Math.sin(a) * L.rDome * 0.96]);
    }
    const lumisphereDome = markNamedPart(makeMesh('meter_lumisphere_dome', makeLatheProfile(domePts, 24), matDome));
    lumisphereDome.rotation.x = Math.PI * 0.5;
    lumisphereDome.position.set(0, L.turretH * 0.52, L.bodyD * 0.41 + 0.016 * S);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretPivot, [0, L.turretH * 0.52, L.bodyD * 0.41 + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRing = makeMesh('meter_status_led_ring', new THREE.TorusGeometry(L.rDome * 1.10, 0.010 * S, 8, 24), matLed, false);
    corePivot.add(ledRing);

    const turretRearPlate = makeMesh(
        'meter_turret_rear_cap',
        makeRoundedBox(L.rTurret * 1.24, L.turretH * 0.56, 0.024 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    turretRearPlate.position.set(0, L.turretH * 0.52, -L.bodyD * 0.41 - 0.004 * S);
    turretPivot.add(turretNeck, turretHead, domeBezel, lumisphereDome, turretRearPlate);

    if (hasSpotFinder) {
        const finderX = L.bodyW * 0.5 + L.rLens * 0.52;
        const finderY = L.turretBaseY + L.turretH * 0.28;
        const finderBridge = makeMesh(
            'spot_finder_bridge',
            makeRoundedBox(0.11 * S, 0.14 * S, L.bodyD * 0.72, 0.024 * S, 2, 2.5),
            matBody
        );
        finderBridge.position.set(L.bodyW * 0.46, finderY, 0);

        const barrelLen = L.bodyD + 0.12 * S;
        const finderBarrel = markNamedPart(makeMesh(
            'spot_finder_barrel',
            makeLatheProfile([
                [0, -barrelLen * 0.5], [L.rLens * 0.86, -barrelLen * 0.5],
                [L.rLens * 0.94, -barrelLen * 0.35], [L.rLens * 0.96, barrelLen * 0.28],
                [L.rLens * 1.06, barrelLen * 0.36], [L.rLens * 1.06, barrelLen * 0.5],
                [0, barrelLen * 0.5]
            ], 22),
            matTrim
        ));
        finderBarrel.rotation.x = Math.PI * 0.5;
        finderBarrel.position.set(finderX, finderY, 0.012 * S);

        const lensTrimRing = makeMesh(
            'spot_finder_front_ring',
            new THREE.TorusGeometry(L.rLens * 0.98, 0.012 * S, 8, 22),
            matMetal
        );
        lensTrimRing.position.set(finderX, finderY, barrelLen * 0.5 + 0.010 * S);

        const objectiveLens = makeMesh(
            'spot_finder_objective_glass',
            makeLatheProfile([
                [0, 0], [L.rLens * 0.84, 0], [L.rLens * 0.80, 0.016 * S], [0, 0.024 * S]
            ], 20),
            matGlass,
            false
        );
        objectiveLens.rotation.x = Math.PI * 0.5;
        objectiveLens.position.set(finderX, finderY, barrelLen * 0.5 - 0.008 * S);

        const rearEyecup = makeMesh(
            'spot_finder_eyecup',
            makeLatheProfile([
                [0, 0], [L.rLens * 0.72, 0], [L.rLens * 0.86, 0.036 * S], [L.rLens * 0.74, 0.044 * S], [0, 0.044 * S]
            ], 18),
            matGrip
        );
        rearEyecup.rotation.x = -Math.PI * 0.5;
        rearEyecup.position.set(finderX, finderY, -barrelLen * 0.5 + 0.016 * S);

        animGroup.add(finderBridge, finderBarrel, lensTrimRing, objectiveLens, rearEyecup);
    }

    const batteryDoor = markNamedPart(makeMesh(
        'meter_rear_battery_door',
        makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.44, 0.030 * S, 0.020 * S, 0.012 * S, 0.006 * S, { face: '+z' }),
        matTrim
    ));
    batteryDoor.rotation.y = Math.PI;
    batteryDoor.position.set(0, L.bodyCenterY - L.bodyH * 0.14, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(batteryDoor);

    const batteryLatch = makeMesh(
        'meter_battery_latch',
        makeRoundedBox(0.11 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3),
        matMetal
    );
    batteryLatch.position.set(0, L.bodyCenterY + L.bodyH * 0.04, -L.bodyD * 0.5 - 0.016 * S);
    animGroup.add(batteryLatch);

    const rearLabelPlate = makeMesh(
        'meter_rear_spec_plate',
        makeRoundedBox(L.bodyW * 0.62, L.bodyH * 0.18, 0.016 * S, 0.008 * S, 2, 2.4),
        matGrip
    );
    rearLabelPlate.position.set(0, L.bodyCenterY + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(rearLabelPlate);

    const matRearLabel = makeCanvasDecal('mat_meter_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#8F9AA8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6ECF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CAL CERT · ISO 2720', 28, 66, w - 56);
        ctx2d.fillStyle = '#9BA7B6';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('S/N OP3D-858 · 2xAA 3V', 28, 114, w - 56);
    }, { width: 512, height: 160, transparent: false });
    mountSurfaceDecal('meter_rear_spec_decal', rearLabelPlate, matRearLabel, [L.bodyW * 0.54, L.bodyH * 0.14], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.014 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`meter_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            screw.position.set(sx * (L.bodyW * 0.39), L.bodyCenterY + sy * (L.bodyH * 0.39), -L.bodyD * 0.5 - 0.003 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    const tripodRing = makeMesh(
        'meter_tripod_socket_ring',
        makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]
        ], 16),
        matMetal
    );
    tripodRing.position.set(0, L.meterBotY - 0.006 * S, 0);
    animGroup.add(tripodRing);

    const lanyardLoop = makeMesh(
        'meter_lanyard_eyelet',
        new THREE.TorusGeometry(L.rEyelet, 0.008 * S, 8, 16),
        matMetal
    );
    lanyardLoop.position.set(-L.bodyW * 0.5 - 0.012 * S, L.meterBotY + 0.085 * S, 0);
    animGroup.add(lanyardLoop);

    addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tripod_mount', animGroup, [0, L.meterBotY, 0], [Math.PI, 0, 0], { provides: 'prop_small', accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_light_meter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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