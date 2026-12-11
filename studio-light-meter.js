// Asset: studio_light_meter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial handheld incident & 1-degree spot light meter with swiveling Lumisphere dome, backlit LCD & optional studio plinth.
export const meta = {
    id: 'studio_light_meter',
    name: 'Studio Pro Light Meter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'measurement_instrument'],
    sceneTags: ['photography', 'light_meter', 'camera_gear', 'ecommerce', 'product', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'classic_silver', 'cine_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.19, min: 0.15, max: 0.25, step: 0.02 },
        hasSpotViewfinder: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Graphite Pro', values: { colorway: 'studio_graphite', accentColor: '', bodyDepth: 0.19, hasSpotViewfinder: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Incident Meter', values: { colorway: 'classic_silver', accentColor: '', bodyDepth: 0.15, hasSpotViewfinder: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cine Titanium Master', values: { colorway: 'cine_titanium', accentColor: '#FF9E2C', bodyDepth: 0.25, hasSpotViewfinder: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Backlit Night Readout', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyDepth: 0.21, hasSpotViewfinder: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Silver Display', values: { colorway: 'classic_silver', accentColor: '#FF3B6B', bodyDepth: 0.19, hasSpotViewfinder: false, hasPedestal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cinema_prime_lens', 'vintage_rangefinder_camera', 'studio_softbox_keylight', 'color_checker_card'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'classic_silver', 'cine_titanium'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.15, 0.25, 0.19);
    const hasSpotViewfinder = options.hasSpotViewfinder !== undefined ? Boolean(options.hasSpotViewfinder) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasSpotViewfinder, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: { body: '#3A414A', grip: '#22262C', metal: '#B8C4D0', plinth: '#262B34', accent: '#FF6B35', lcdBg: '#0E1F28', lcdInk: '#6FF2FF' },
        classic_silver: { body: '#D4DCE4', grip: '#2B2F36', metal: '#9AA6B2', plinth: '#2A2F38', accent: '#E03C31', lcdBg: '#16261E', lcdInk: '#9AF5B4' },
        cine_titanium: { body: '#5A616A', grip: '#1E2126', metal: '#D4A24C', plinth: '#23201E', accent: '#FF9E2C', lcdBg: '#121822', lcdInk: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const accentHex = resolveHex(accentColor, pal.accent);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.135 * S : 0;
    const bodyH = 0.72 * S;
    const bodyW = 0.44 * S;
    const bodyD = bodyDepth * S;
    const bodyCenterY = (hasPedestal ? plinthH + 0.048 * S : 0.018 * S) + bodyH * 0.5;
    const sensorPivotY = bodyCenterY + bodyH * 0.5 - 0.012 * S;
    const headBaseH = 0.17 * S;
    const rDome = 0.112 * S;

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH,
        plinthD: 0.52 * S,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        sensorPivotY,
        headBaseH,
        rDome,
        rCollar: 0.124 * S,
        rDial: 0.056 * S,
        rSpotLens: 0.064 * S,
        lcdW: bodyW * 0.74,
        lcdH: bodyH * 0.38,
        lcdCenterY: bodyCenterY + bodyH * 0.13,
        topY: sensorPivotY + headBaseH + rDome
    });

    const matBody = makeMat('mat_lm_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_lm_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_lm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_lm_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDark = makeMat('mat_lm_dark', 'secondary_trim', {
        color: '#1A1E24', roughness: 0.76, metalness: 0.05, microKind: 'rubber'
    });
    const matDome = makeMat('mat_lm_dome', 'primary_surface', {
        color: '#F5F7FA', roughness: 0.34, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.22
    });
    const matGlass = makeMat('mat_lm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matAccent = makeMat('mat_lm_accent', 'emissive_core', {
        color: accentHex, roughness: 0.16, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_lm_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.lcdInk;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.fillStyle = pal.lcdInk;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('INCIDENT  AMBIENT', 34, 62, w - 140);
        ctx2d.fillText('BAT 96%', w - 148, 62, 120);

        ctx2d.fillStyle = 'rgba(255,255,255,0.14)';
        ctx2d.fillRect(30, 82, w - 60, 4);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 116px monospace';
        ctx2d.fillText('f/5.6', 36, 214, w - 72);

        ctx2d.fillStyle = pal.lcdInk;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('1/125 s', 36, 286, 220);
        ctx2d.fillText('ISO 400', 274, 286, 206);

        ctx2d.fillStyle = accentHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('EV 12.4   CINE 24fps', 36, 344, w - 72);

        for (let i = 0; i < 19; i++) {
            const tx = 40 + i * 24;
            const tall = i % 3 === 0 ? 34 : 18;
            ctx2d.fillStyle = i <= 11 ? pal.lcdInk : 'rgba(255,255,255,0.22)';
            ctx2d.fillRect(tx, 434 - tall, 12, tall);
        }
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(40 + 11 * 24 - 4, 386, 20, 12);
    }, {
        width: 512, height: 480, transparent: false, roughness: 0.22,
        dayEmissive: pal.lcdInk, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.lcdInk, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearPlate = makeCanvasDecal('mat_lm_rear_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B2';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LM-858 PRO METER', 32, 64, w - 64);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('INCIDENT / 1-DEG SPOT', 32, 114, w - 64);
        ctx2d.fillText('S/N: OP3D-2026-0858', 32, 158, w - 64);
        for (let i = 0; i < 28; i++) {
            ctx2d.fillStyle = '#D4DCE4';
            ctx2d.fillRect(32 + i * 16, 184, i % 3 === 0 ? 9 : 4, 42);
        }
    }, { width: 512, height: 256, transparent: false, roughness: 0.34 });

    const matPlaque = makeCanvasDecal('mat_lm_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('LM-858 STUDIO PRO', 36, 76, w - 72);
        ctx2d.fillStyle = accentHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('DIGITAL INCIDENT & SPOT METER', 36, 124, w - 72);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_lm_body) matByName.mat_lm_body.color.set(p.body);
        if (matByName.mat_lm_grip) matByName.mat_lm_grip.color.set(p.grip);
        if (matByName.mat_lm_metal) matByName.mat_lm_metal.color.set(p.metal);
        if (matByName.mat_lm_plinth) matByName.mat_lm_plinth.color.set(p.plinth);
        if (matByName.mat_lm_accent) {
            matByName.mat_lm_accent.color.set(aHex);
            setDayEmissive(matByName.mat_lm_accent, aHex, 0.28);
            setNightEmissive(matByName.mat_lm_accent, aHex, 1.45);
        }
        if (matByName.mat_lm_lcd_decal) {
            setDayEmissive(matByName.mat_lm_lcd_decal, p.lcdInk, 0.18);
            setNightEmissive(matByName.mat_lm_lcd_decal, aHex, 1.25);
        }
        if (matByName.mat_lm_plaque_decal) {
            setDayEmissive(matByName.mat_lm_plaque_decal, aHex, 0.22);
            setNightEmissive(matByName.mat_lm_plaque_decal, aHex, 1.20);
        }
    });

    let plinthBase = null;
    if (hasPedestal) {
        plinthBase = markNamedPart(makeMesh('lm_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthBase);

        const plinthDeck = makeMesh('lm_plinth_deck', makeRoundedBox(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.84, 0.012 * S, 2, 2.55), matMetal);
        plinthDeck.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthDeck);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lm_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleBase = makeMesh('lm_plinth_cradle_base', makeRoundedBox(L.bodyW * 0.72, 0.072 * S, L.bodyD * 1.18, 0.016 * S, 2, 2.5), matMetal);
        cradleBase.position.set(0, L.plinthH + 0.032 * S, 0);
        animGroup.add(cradleBase);

        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`lm_plinth_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.115 * S, L.bodyD * 0.92, 0.010 * S, 2, 2.5), matMetal);
            cheek.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.plinthH + 0.088 * S, 0);
            animGroup.add(cheek);
        }

        const plaqueBezel = markNamedPart(makeMesh('lm_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('lm_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const bodyMain = markNamedPart(makeMesh('lm_body_main', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 3, 2.6, 0.96), matBody));
    bodyMain.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyMain);

    const shoulderCap = markNamedPart(makeMesh('lm_shoulder_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.048 * S, L.bodyD * 0.88, 0.018 * S, 2, 2.5)), matMetal));
    shoulderCap.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - 0.014 * S, 0);
    animGroup.add(shoulderCap);

    const gripGeo = makeRoundedBox(0.034 * S, L.bodyH * 0.66, L.bodyD * 0.78, 0.014 * S, 2, 2.5);
    const ribGeo = makeRoundedBox(0.014 * S, 0.016 * S, L.bodyD * 0.58, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const grip = markNamedPart(makeMesh(`lm_side_grip_${tag}`, gripGeo, matGrip));
        grip.position.set(sx * (L.bodyW * 0.5 - 0.003 * S), L.bodyCenterY - 0.05 * S, 0);
        animGroup.add(grip);

        for (let r = 0; r < 4; r++) {
            const rib = makeMesh(`lm_grip_rib_${tag}_${r + 1}`, ribGeo, matDark);
            rib.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.bodyCenterY - 0.16 * S + r * 0.058 * S, 0);
            animGroup.add(rib);
        }
    }
    gripGeo.dispose();
    ribGeo.dispose();

    const lcdRecess = markNamedPart(makeMesh('lm_lcd_recess', makeRecessedPanel(L.lcdW, L.lcdH, 0.036 * S, 0.024 * S, 0.020 * S, 0.006 * S), matDark));
    lcdRecess.position.set(0, L.lcdCenterY, L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(lcdRecess);

    const lcdBacking = makeMesh('lm_lcd_backing', makeRoundedBox(L.lcdW - 0.044 * S, L.lcdH - 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4), matDark);
    lcdBacking.position.set(0, L.lcdCenterY, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(lcdBacking);
    mountSurfaceDecal('lm_lcd_screen', lcdBacking, matScreen, [L.lcdW - 0.052 * S, L.lcdH - 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const lcdGlass = makeMesh('lm_lcd_glass', makeRoundedBox(L.lcdW - 0.036 * S, L.lcdH - 0.036 * S, 0.008 * S, 0.004 * S, 2, 2.5), matGlass, false);
    lcdGlass.position.set(0, L.lcdCenterY, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(lcdGlass);

    const controlDeck = makeMesh('lm_control_deck', makeRoundedBox(L.bodyW * 0.74, L.bodyH * 0.24, 0.024 * S, 0.010 * S, 2, 2.5), matGrip);
    controlDeck.position.set(0, L.bodyCenterY - L.bodyH * 0.24, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(controlDeck);

    const btnGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const btnCoords = [
        ['mode', -0.092 * S, 0.036 * S],
        ['iso', 0.0 * S, 0.036 * S],
        ['ave', 0.092 * S, 0.036 * S],
        ['mem', -0.052 * S, -0.034 * S],
        ['power', 0.052 * S, -0.034 * S]
    ];
    for (const [bName, bx, by] of btnCoords) {
        const btn = makeMesh(`lm_btn_${bName}`, btnGeo, bName === 'power' ? matMetal : matDark);
        btn.position.set(bx, L.bodyCenterY - L.bodyH * 0.24 + by, L.bodyD * 0.5 + 0.012 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const statusLed = makeMesh('lm_status_led', new THREE.SphereGeometry(0.013 * S, 10, 8), matAccent, false);
    statusLed.position.set(L.bodyW * 0.30, L.lcdCenterY + L.lcdH * 0.5 + 0.028 * S, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(statusLed);

    const measureBezel = markNamedPart(makeMesh('lm_measure_bezel', makeLatheProfile([
        [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.044 * S, 0.008 * S], [0.038 * S, 0.014 * S], [0, 0.014 * S]
    ], 16), matMetal));
    measureBezel.rotation.z = -Math.PI * 0.5;
    measureBezel.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.14 * S, 0.010 * S);
    animGroup.add(measureBezel);

    const measureRing = makeMesh('lm_measure_ring', new THREE.TorusGeometry(0.035 * S, 0.006 * S, 8, 20), matAccent, false);
    measureRing.rotation.y = Math.PI * 0.5;
    measureRing.position.set(L.bodyW * 0.5 + 0.019 * S, L.bodyCenterY + 0.14 * S, 0.010 * S);
    animGroup.add(measureRing);

    const measureBtn = makeMesh('lm_measure_btn', makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.022 * S], [0.024 * S, 0.030 * S], [0, 0.032 * S]
    ], 16), matDark);
    measureBtn.rotation.z = -Math.PI * 0.5;
    measureBtn.position.set(L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY + 0.14 * S, 0.010 * S);
    animGroup.add(measureBtn);

    const jogPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', animGroup, [-L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY + 0.06 * S, 0.0], {
        role: 'control_dial', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const jogDrum = makeMesh('lm_jog_dial', makeLatheProfile([
        [0, -0.024 * S], [L.rDial, -0.024 * S], [L.rDial, 0.024 * S], [L.rDial * 0.88, 0.030 * S], [0, 0.030 * S]
    ], 20), matMetal);
    jogDrum.rotation.z = Math.PI * 0.5;
    jogPivot.add(jogDrum);

    const usbCap = makeMesh('lm_usb_port_cover', makeRoundedBox(0.020 * S, 0.088 * S, 0.044 * S, 0.006 * S, 2, 2.5), matDark);
    usbCap.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY - 0.14 * S, 0.0);
    animGroup.add(usbCap);

    const sensorHeadPivot = markNamedPart(mountPivotAtLocal('sensor_head_pivot', animGroup, [0, L.sensorPivotY, 0], {
        role: 'sensor_swivel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 180] }
    }));

    const sensorNeck = makeMesh('lm_sensor_neck', makeLatheProfile([
        [0, -0.020 * S], [L.rCollar * 0.78, -0.020 * S], [L.rCollar * 0.82, 0.034 * S], [L.rCollar * 0.92, 0.048 * S], [0, 0.048 * S]
    ], 20), matMetal);
    sensorHeadPivot.add(sensorNeck);

    const sensorHousing = markNamedPart(makeMesh('lm_sensor_housing', makeRoundedBox(L.rCollar * 2.02, L.headBaseH * 0.72, L.rCollar * 1.62, 0.032 * S, 3, 2.55), matBody));
    sensorHousing.position.set(0, L.headBaseH * 0.56, 0);
    sensorHeadPivot.add(sensorHousing);

    const domeBezel = makeMesh('lm_lumisphere_bezel', makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar, 0.038 * S], [L.rDome * 1.03, 0.050 * S], [0, 0.050 * S]
    ], 24), matMetal);
    domeBezel.position.set(0, L.headBaseH * 0.84, 0);
    sensorHeadPivot.add(domeBezel);

    const domePts = [[0, 0], [L.rDome, 0]];
    for (let i = 1; i <= 10; i++) {
        const theta = (i / 10) * (Math.PI * 0.5);
        domePts.push([Math.cos(theta) * L.rDome, Math.sin(theta) * L.rDome * 1.04]);
    }
    domePts.push([0, L.rDome * 1.04]);
    const lumisphereDome = markNamedPart(makeMesh('lm_lumisphere_dome', makeLatheProfile(domePts, 24), matDome));
    lumisphereDome.position.set(0, L.headBaseH * 0.84 + 0.042 * S, 0);
    sensorHeadPivot.add(lumisphereDome);

    const slideTab = makeMesh('lm_lumidisc_tab', makeRoundedBox(0.032 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, 2.5), matAccent);
    slideTab.position.set(L.rCollar * 1.02, L.headBaseH * 0.94, 0);
    sensorHeadPivot.add(slideTab);

    if (hasSpotViewfinder) {
        const spotX = -L.bodyW * 0.23;
        const spotY = L.bodyCenterY + L.bodyH * 0.39;
        const spotBarrel = markNamedPart(makeMesh('lm_spot_lens_barrel', makeLatheProfile([
            [0, -0.025 * S], [L.rSpotLens * 1.12, -0.025 * S], [L.rSpotLens * 1.12, 0.026 * S],
            [L.rSpotLens * 0.96, 0.042 * S], [L.rSpotLens * 0.86, 0.042 * S], [L.rSpotLens * 0.82, 0.022 * S], [0, 0.022 * S]
        ], 20), matMetal));
        spotBarrel.rotation.x = Math.PI * 0.5;
        spotBarrel.position.set(spotX, spotY, L.bodyD * 0.5 + 0.002 * S);
        animGroup.add(spotBarrel);

        const spotGlass = makeMesh('lm_spot_lens_glass', makeLatheProfile([
            [0, 0], [L.rSpotLens * 0.80, 0], [L.rSpotLens * 0.72, 0.012 * S], [0, 0.018 * S]
        ], 18), matGlass, false);
        spotGlass.rotation.x = Math.PI * 0.5;
        spotGlass.position.set(spotX, spotY, L.bodyD * 0.5 + 0.022 * S);
        animGroup.add(spotGlass);

        const eyepieceCup = markNamedPart(makeMesh('lm_spot_eyepiece', makeLatheProfile([
            [0, -0.020 * S], [L.rSpotLens * 0.92, -0.020 * S], [L.rSpotLens * 1.05, 0.032 * S],
            [L.rSpotLens * 0.84, 0.042 * S], [L.rSpotLens * 0.68, 0.024 * S], [0, 0.024 * S]
        ], 20), matGrip));
        eyepieceCup.rotation.x = -Math.PI * 0.5;
        eyepieceCup.position.set(spotX, spotY, -L.bodyD * 0.5 - 0.002 * S);
        animGroup.add(eyepieceCup);
    }

    const batteryDoor = markNamedPart(makeMesh('lm_rear_battery_door', makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.34, 0.022 * S, 0.010 * S, 2, 2.5), matGrip));
    batteryDoor.position.set(0, L.bodyCenterY - L.bodyH * 0.20, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(batteryDoor);

    const batteryLatch = makeMesh('lm_rear_battery_latch', makeRoundedBox(0.072 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal);
    batteryLatch.position.set(0, L.bodyCenterY - L.bodyH * 0.05, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(batteryLatch);

    const rearPlateHost = markNamedPart(makeMesh('lm_rear_spec_plate', makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.22, 0.018 * S, 0.006 * S, 2, 2.5), matDark));
    rearPlateHost.position.set(0, L.bodyCenterY + L.bodyH * 0.14, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rearPlateHost);
    mountSurfaceDecal('lm_rear_spec_decal', rearPlateHost, matRearPlate, [L.bodyW * 0.62, L.bodyH * 0.18], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const lanyardLoop = makeMesh('lm_lanyard_loop', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 18), matMetal);
    lanyardLoop.position.set(-L.bodyW * 0.44, L.bodyCenterY - L.bodyH * 0.42, -L.bodyD * 0.28);
    lanyardLoop.rotation.y = Math.PI * 0.25;
    animGroup.add(lanyardLoop);

    const tripodBoss = makeMesh('lm_tripod_boss', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.020 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 16), matMetal);
    tripodBoss.rotation.x = Math.PI;
    tripodBoss.position.set(0, L.bodyCenterY - L.bodyH * 0.5 + 0.008 * S, 0);
    animGroup.add(tripodBoss);

    addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(bodyMain, { name: 'col_lm_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(sensorHeadPivot, { name: 'col_lm_sensor_head', type: 'capsule', parentNode: sensorHeadPivot, layer: 'prop' });
    if (plinthBase) {
        addAutoCollider(plinthBase, { name: 'col_lm_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}