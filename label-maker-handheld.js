// Asset: label_maker_handheld | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'label_maker_handheld',
    name: 'Handheld Thermal Label Maker',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool', 'backlit_display'],
    sceneTags: ['label_maker', 'handheld', 'office', 'electronics', 'product', 'printer', 'ecommerce'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_slate', options: ['studio_slate', 'industrial_amber', 'clinical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        hasDock: { type: 'boolean', group: 'structure', default: true },
        tapeLength: { type: 'number', group: 'structure', default: 0.26, min: 0.0, max: 0.44, step: 0.11 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Slate Pro', values: { colorway: 'studio_slate', accentColor: '', bodyDepth: 0.22, hasDock: true, tapeLength: 0.26, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clinical Pocket Unit', values: { colorway: 'clinical_white', accentColor: '', bodyDepth: 0.18, hasDock: false, tapeLength: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Industrial Heavy Kit', values: { colorway: 'industrial_amber', accentColor: '', bodyDepth: 0.28, hasDock: true, tapeLength: 0.44, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Backlit Night Mode', values: { colorway: 'studio_slate', accentColor: '#00E5FF', bodyDepth: 0.22, hasDock: true, tapeLength: 0.33, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Amber Handheld', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', bodyDepth: 0.24, hasDock: false, tapeLength: 0.22, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['barcode_scanner_handheld', 'thermal_receipt_printer', 'desk_label_tape_cartridge', 'portable_document_scanner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_slate', 'industrial_amber', 'clinical_white'], 'studio_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.18, 0.28, 0.22);
    const hasDock = options.hasDock !== undefined ? Boolean(options.hasDock) : true;
    const tapeLength = clamp(options.tapeLength, 0.0, 0.44, 0.26);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasDock, tapeLength, nightMode, scale: S });

    const PALETTES = {
        studio_slate: {
            body: '#3C4654',
            grip: '#1E232B',
            metal: '#B8C4D0',
            keys: '#272D36',
            action: '#2F6FD6',
            led: '#00E5FF',
            lcdBg: '#9CB8A6',
            lcdInk: '#16241C',
            tapeBg: '#F6F4EC',
            tapeInk: '#1B2028'
        },
        industrial_amber: {
            body: '#D88A24',
            grip: '#23262B',
            metal: '#8F9AA6',
            keys: '#2B2F36',
            action: '#C93B4B',
            led: '#FF9E2C',
            lcdBg: '#B8C6A0',
            lcdInk: '#1E2614',
            tapeBg: '#F7D24C',
            tapeInk: '#1A1C20'
        },
        clinical_white: {
            body: '#E4E9F0',
            grip: '#424B57',
            metal: '#C2CDD8',
            keys: '#363E4A',
            action: '#3B8C5A',
            led: '#3FB950',
            lcdBg: '#B5D2E0',
            lcdInk: '#122633',
            tapeBg: '#FFFFFF',
            tapeInk: '#1A2430'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_slate;
    const accentHex = resolveHex(accentColor, pal.led);
    const actionHex = resolveHex(accentColor, pal.action);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const dockH = hasDock ? 0.14 * S : 0;
    const L = strictLayout({
        S,
        dockW: 0.70 * S,
        dockH,
        dockD: 0.44 * S,
        baseY: hasDock ? 0.105 * S : 0,
        headW: 0.56 * S,
        headH: 0.50 * S,
        headD: bodyDepth * S,
        gripW: 0.46 * S,
        gripH: 0.58 * S,
        gripD: bodyDepth * 0.90 * S,
        tapeLen: tapeLength * S,
        tapeW: 0.135 * S,
        smooth: roleProfile.smoothness
    });

    const gripCenterY = L.baseY + L.gripH * 0.5;
    const headCenterY = L.baseY + L.gripH + L.headH * 0.5 - 0.04 * S;
    const crownTopY = headCenterY + L.headH * 0.5;
    const headFrontZ = L.headD * 0.5;
    const gripFrontZ = L.gripD * 0.5;

    const matBody = makeMat('mat_lm_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.34,
        metalness: 0.06,
        hdrClearcoat: 0.45,
        hdrClearcoatRoughness: 0.22
    });
    const matGrip = makeMat('mat_lm_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_lm_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matKeys = makeMat('mat_lm_keys', 'secondary_trim', {
        color: pal.keys,
        roughness: 0.70,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matAction = makeMat('mat_lm_action', 'cloth_accent', {
        color: actionHex,
        roughness: 0.42,
        metalness: 0.05
    });
    const matGlass = makeMat('mat_lm_glass', 'glass_clear', {
        color: '#CFE8F5',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.28,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLed = makeMat('mat_lm_led', 'emissive_core', {
        color: accentHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matLcd = makeCanvasDecal('mat_lm_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.lcdInk;
        ctx2d.fillRect(16, 16, w - 32, 34);
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('12mm  AUTO  AA  [||||]', 28, 40, w - 56);
        ctx2d.fillStyle = pal.lcdInk;
        ctx2d.font = 'bold 52px monospace';
        ctx2d.fillText('ASSET-04', 28, 128, w - 56);
        ctx2d.fillRect(28, 152, w - 56, 4);
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('COPY:01  READY', 28, 198, w - 56);
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(w - 54, 88, 14, 46);
    }, {
        width: 512,
        height: 224,
        transparent: false,
        roughness: 0.22,
        metalness: 0.04,
        dayEmissive: pal.lcdBg,
        dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matTape = makeCanvasDecal('mat_lm_tape', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tapeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.tapeInk;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.tapeInk;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('ASSET-04', 28, 86, w - 56);
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx2d.fillRect(30 + i * 24, 104, bw, 36);
        }
    }, {
        width: 512,
        height: 160,
        transparent: false,
        roughness: 0.30,
        metalness: 0.02
    });

    const matRearSpec = makeCanvasDecal('mat_lm_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('OP-LM120 PRO', 30, 62, w - 60);
        ctx2d.font = '22px monospace';
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.fillText('INPUT: 5V == 2A USB-C', 30, 106, w - 60);
        ctx2d.fillText('TAPE: 6/9/12MM THERMAL', 30, 140, w - 60);
        ctx2d.fillText('SN: OP3D-2026-00419', 30, 174, w - 60);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CE   FC   RoHS', 30, 224, w - 60);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.54,
        metalness: 0.08
    });

    const matPlaque = makeCanvasDecal('mat_lm_dock_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('LABEL MAKER PRO', 32, 74, w - 64);
        ctx2d.fillStyle = accentHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('THERMAL 12MM · FAST DOCK', 32, 122, w - 64);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        roughness: 0.28,
        metalness: 0.06,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
        const g = rHex(applied.accentColor, p.led);
        const a = rHex(applied.accentColor, p.action);
        if (matByName.mat_lm_body) matByName.mat_lm_body.color.set(p.body);
        if (matByName.mat_lm_grip) matByName.mat_lm_grip.color.set(p.grip);
        if (matByName.mat_lm_metal) matByName.mat_lm_metal.color.set(p.metal);
        if (matByName.mat_lm_keys) matByName.mat_lm_keys.color.set(p.keys);
        if (matByName.mat_lm_action) matByName.mat_lm_action.color.set(a);
        if (matByName.mat_lm_led) {
            matByName.mat_lm_led.color.set(g);
            setDayEmissive(matByName.mat_lm_led, g, 0.35);
            setNightEmissive(matByName.mat_lm_led, g, 1.50);
        }
        if (matByName.mat_lm_lcd) {
            setDayEmissive(matByName.mat_lm_lcd, p.lcdBg, 0.22);
            setNightEmissive(matByName.mat_lm_lcd, g, 1.15);
        }
        if (matByName.mat_lm_dock_plaque) {
            setDayEmissive(matByName.mat_lm_dock_plaque, g, 0.26);
            setNightEmissive(matByName.mat_lm_dock_plaque, g, 1.25);
        }
    });

    // Optional Showcase & Charging Dock
    if (hasDock) {
        const dockBase = markNamedPart(makeMesh(
            'dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.028 * S, 3, 2.6, 0.94),
            matGrip
        ));
        dockBase.position.set(0, L.dockH * 0.5 + 0.014 * S, 0);
        animGroup.add(dockBase);

        const dockTrim = makeMesh(
            'dock_trim_ring',
            makeRoundedBox(L.dockW * 0.94, 0.024 * S, L.dockD * 0.92, 0.010 * S, 2, 2.5),
            matMetal
        );
        dockTrim.position.set(0, L.dockH + 0.012 * S, 0);
        animGroup.add(dockTrim);

        const dockCradle = markNamedPart(makeMesh(
            'dock_cradle_well',
            makeRecessedPanel(L.gripW + 0.07 * S, 0.048 * S, L.gripD + 0.07 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }),
            matBody
        ));
        dockCradle.position.set(0, L.dockH + 0.018 * S, 0);
        animGroup.add(dockCradle);

        const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.dockW * 0.38, 0.011 * S, sz * L.dockD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockPlaqueBezel = markNamedPart(makeMesh(
            'dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(dockPlaqueBezel, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('dock_plaque_face', dockPlaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const dockUsb = makeMesh(
            'dock_rear_usb_port',
            makeRecessedPanel(0.11 * S, 0.046 * S, 0.028 * S, 0.014 * S, 0.018 * S, 0.005 * S),
            matMetal
        );
        dockUsb.rotation.y = Math.PI;
        dockUsb.position.set(0, L.dockH * 0.5 + 0.014 * S, -L.dockD * 0.5 + 0.006 * S);
        animGroup.add(dockUsb);
    }

    // Primary Sculpted Handheld Chassis
    const chassisGrip = markNamedPart(makeMesh(
        'chassis_lower_grip',
        makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.052 * S, 3, 2.55, 1.07),
        matBody
    ));
    chassisGrip.position.set(0, gripCenterY, 0);
    animGroup.add(chassisGrip);

    const chassisHead = markNamedPart(makeMesh(
        'chassis_upper_head',
        makeRoundedBox(L.headW, L.headH, L.headD, 0.062 * S, 3, 2.6, 0.93),
        matBody
    ));
    chassisHead.position.set(0, headCenterY, 0);
    animGroup.add(chassisHead);

    const waistCollar = makeMesh(
        'chassis_waist_collar',
        makeRoundedBox(L.gripW * 1.08, 0.055 * S, L.headD * 0.96, 0.018 * S, 2, 2.5),
        matGrip
    );
    waistCollar.position.set(0, L.baseY + L.gripH - 0.03 * S, 0);
    animGroup.add(waistCollar);

    // Rubberized Side Grip Bumpers & Tactile Ribs
    const ribGeo = makeRoundedBox(0.022 * S, 0.018 * S, L.gripD * 0.56, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bumperPts = [
            [sx * (L.gripW * 0.46), L.baseY + 0.06 * S, 0],
            [sx * (L.gripW * 0.49), L.baseY + L.gripH * 0.48, 0],
            [sx * (L.headW * 0.48), headCenterY - 0.06 * S, 0],
            [sx * (L.headW * 0.45), crownTopY - 0.08 * S, 0]
        ];
        const bumper = markNamedPart(makeMesh(
            `chassis_bumper_${tag}`,
            makeTaperedTube(bumperPts, [0.026 * S, 0.030 * S, 0.032 * S, 0.026 * S], 16, 8, {
                profile: 'strap',
                aspect: 0.58,
                widthHint: [0, 0, 1]
            }),
            matGrip
        ));
        animGroup.add(bumper);

        for (let r = 0; r < 4; r++) {
            const rib = makeMesh(`grip_rib_${tag}_${r}`, ribGeo, matGrip);
            rib.position.set(sx * (L.gripW * 0.50 + 0.008 * S), L.baseY + (0.14 + r * 0.075) * S, 0);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Front Recessed LCD Display & Backlit Screen
    const lcdW = L.headW * 0.78;
    const lcdH = L.headH * 0.46;
    const lcdY = headCenterY + 0.045 * S;
    const lcdBezel = markNamedPart(makeMesh(
        'lcd_bezel_frame',
        makeRecessedPanel(lcdW, lcdH, 0.038 * S, 0.026 * S, 0.024 * S, 0.007 * S),
        matGrip
    ));
    lcdBezel.position.set(0, lcdY, headFrontZ - 0.004 * S);
    animGroup.add(lcdBezel);

    const lcdBackPlate = makeMesh(
        'lcd_screen_backing',
        makeRoundedBox(lcdW - 0.056 * S, lcdH - 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.2),
        matGrip
    );
    lcdBackPlate.position.set(0, lcdY, headFrontZ - 0.007 * S);
    animGroup.add(lcdBackPlate);

    mountSurfaceDecal('lcd_screen_face', lcdBackPlate, matLcd, [lcdW - 0.064 * S, lcdH - 0.064 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const lcdGlass = makeMesh(
        'lcd_glass_lens',
        makeRoundedBox(lcdW - 0.048 * S, lcdH - 0.048 * S, 0.006 * S, 0.003 * S, 1, 2.4),
        matGlass,
        false
    );
    lcdGlass.position.set(0, lcdY, headFrontZ + 0.009 * S);
    animGroup.add(lcdGlass);

    // Status Power LED (core_pivot)
    const ledX = -lcdW * 0.36;
    const ledY = lcdY - lcdH * 0.5 - 0.048 * S;
    const ledBezel = makeMesh(
        'status_led_bezel',
        makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.015 * S, 0.016 * S], [0, 0.016 * S]], 14),
        matMetal
    );
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.position.set(ledX, ledY, headFrontZ - 0.002 * S);
    animGroup.add(ledBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [ledX, ledY, headFrontZ + 0.014 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z']
    }));
    const rLed = 0.013 * S;
    corePivot.add(makeMesh('status_led_core', new THREE.SphereGeometry(rLed, 10, 8), matLed, false));

    // Top Function Keys + Hero Print Button + Nav Pad
    const funcY = lcdY - lcdH * 0.5 - 0.052 * S;
    const funcGeo = makeRoundedBox(0.066 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const fx = (-0.06 + i * 0.088) * S;
        const isPrint = i === 2;
        const fKey = markNamedPart(makeMesh(isPrint ? 'key_print_hero' : `key_func_${i}`, funcGeo, isPrint ? matAction : matKeys));
        fKey.position.set(fx, funcY, headFrontZ + 0.004 * S);
        animGroup.add(fKey);
    }
    funcGeo.dispose();

    const navY = L.baseY + L.gripH - 0.115 * S;
    const rNav = 0.064 * S;
    const navRing = markNamedPart(makeMesh(
        'keypad_nav_ring',
        makeLatheProfile([[0, 0], [rNav, 0], [rNav, 0.016 * S], [rNav * 0.88, 0.022 * S], [0, 0.022 * S]], 18),
        matGrip
    ));
    navRing.rotation.x = Math.PI * 0.5;
    navRing.position.set(0, navY, gripFrontZ - 0.002 * S);
    animGroup.add(navRing);

    const navOk = makeMesh(
        'keypad_nav_ok',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 14),
        matMetal
    );
    navOk.rotation.x = Math.PI * 0.5;
    navOk.position.set(0, navY, gripFrontZ + 0.004 * S);
    animGroup.add(navOk);

    // Side Action Keys Flanking Nav Ring
    const sideBtnGeo = makeRoundedBox(0.078 * S, 0.038 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sBtn = makeMesh(`key_nav_side_${sx > 0 ? 'l' : 'r'}`, sideBtnGeo, matKeys);
        sBtn.position.set(sx * 0.135 * S, navY, gripFrontZ + 0.002 * S);
        animGroup.add(sBtn);
    }
    sideBtnGeo.dispose();

    // QWERTY Tactile Keypad Deck (3 Rows x 6 Keys + Spacebar)
    const keyDeckPlate = makeMesh(
        'keypad_recess_deck',
        makeRoundedBox(L.gripW * 0.84, 0.30 * S, 0.018 * S, 0.014 * S, 2, 2.4),
        matGrip
    );
    keyDeckPlate.position.set(0, L.baseY + 0.22 * S, gripFrontZ - 0.003 * S);
    animGroup.add(keyDeckPlate);

    const qwertyGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.007 * S, 1, 2.3);
    const keyCols = 6;
    const keyRows = 3;
    for (let r = 0; r < keyRows; r++) {
        for (let c = 0; c < keyCols; c++) {
            const kx = (c - (keyCols - 1) * 0.5) * 0.058 * S;
            const ky = L.baseY + (0.315 - r * 0.062) * S;
            const keyMesh = makeMesh(`key_qwerty_${r}_${c}`, qwertyGeo, matKeys);
            keyMesh.position.set(kx, ky, gripFrontZ + 0.007 * S);
            animGroup.add(keyMesh);
        }
    }
    qwertyGeo.dispose();

    const spacebar = markNamedPart(makeMesh(
        'key_spacebar',
        makeRoundedBox(0.18 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matKeys
    ));
    spacebar.position.set(0, L.baseY + 0.125 * S, gripFrontZ + 0.008 * S);
    animGroup.add(spacebar);

    // Top Print Crown, Recessed Tape Exit Slot & Articulated Cutter Lever
    const tapeSlotBezel = markNamedPart(makeMesh(
        'tape_exit_bezel',
        makeRecessedPanel(L.tapeW + 0.08 * S, 0.042 * S, 0.088 * S, 0.020 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }),
        matMetal
    ));
    tapeSlotBezel.position.set(0, crownTopY - 0.008 * S, 0);
    animGroup.add(tapeSlotBezel);

    const cutterPivot = markNamedPart(mountPivotAtLocal('cutter_pivot', animGroup, [L.headW * 0.44, crownTopY - 0.06 * S, 0], {
        role: 'trigger_lever',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-18, 0] }
    }));
    const cutterArm = makeMesh(
        'cutter_lever_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.095 * S, 0.014 * S, 2, 2.5)),
        matMetal
    );
    cutterArm.position.set(0.032 * S, 0.012 * S, 0);
    const cutterPad = makeMesh(
        'cutter_thumb_pad',
        makeRoundedBox(0.032 * S, 0.072 * S, 0.082 * S, 0.008 * S, 2, 2.4),
        matAction
    );
    cutterPad.position.set(0.072 * S, 0.016 * S, 0);
    cutterPivot.add(cutterArm, cutterPad);

    // Emerging Printed Thermal Label Tape (Structure Knob: tapeLength)
    if (L.tapeLen > 0.02 * S) {
        const tapeSheet = markNamedPart(makeMesh(
            'printed_label_tape',
            makeSubdividedSheet(L.tapeW, L.tapeLen, 0.007 * S, {
                segX: 4,
                segY: 10,
                curveZ: 0.035 * S,
                centered: false
            }),
            matTape
        ));
        tapeSheet.position.set(0, crownTopY - 0.016 * S, 0);
        animGroup.add(tapeSheet);

        const tapeGuideClip = makeMesh(
            'tape_exit_roller',
            makeRoundedBox(L.tapeW + 0.02 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4),
            matGrip
        );
        tapeGuideClip.position.set(0, crownTopY + 0.012 * S, -0.016 * S);
        animGroup.add(tapeGuideClip);
    }

    // Back 3/4 Polish: Recessed Tape Cartridge Bay, Spools, Articulated Hatch & Spec Plate
    const rearBay = markNamedPart(makeMesh(
        'rear_cartridge_bay',
        makeRecessedPanel(L.headW * 0.72, L.headH * 0.62, 0.044 * S, 0.026 * S, 0.030 * S, 0.006 * S),
        matGrip
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, headCenterY, -L.headD * 0.5 + 0.010 * S);
    animGroup.add(rearBay);

    const rSpool = 0.056 * S;
    const spoolGeo = makeLatheProfile([
        [0, 0], [rSpool, 0], [rSpool, 0.010 * S], [rSpool * 0.62, 0.010 * S],
        [rSpool * 0.62, 0.024 * S], [rSpool, 0.024 * S], [rSpool, 0.032 * S], [0, 0.032 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const spool = makeMesh(`cartridge_spool_${sx > 0 ? 'l' : 'r'}`, spoolGeo, sx > 0 ? matMetal : matAction);
        spool.rotation.x = -Math.PI * 0.5;
        spool.position.set(sx * 0.088 * S, headCenterY, -L.headD * 0.5 + 0.022 * S);
        animGroup.add(spool);
    }
    spoolGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [0, headCenterY - L.headH * 0.30, -L.headD * 0.5 - 0.004 * S], {
        role: 'hatch_door',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 55] }
    }));
    const hatchDoor = makeMesh(
        'rear_hatch_cover',
        makeRoundedBox(L.headW * 0.68, L.headH * 0.56, 0.018 * S, 0.012 * S, 2, 2.5),
        matBody
    );
    hatchDoor.position.set(0, L.headH * 0.30, -0.006 * S);
    const hatchWindow = makeMesh(
        'rear_hatch_window',
        makeRoundedBox(L.headW * 0.38, L.headH * 0.18, 0.012 * S, 0.008 * S, 2, 2.4),
        matGlass,
        false
    );
    hatchWindow.position.set(0, L.headH * 0.33, -0.012 * S);
    const hatchLatch = makeMesh(
        'rear_hatch_latch',
        makeRoundedBox(0.11 * S, 0.028 * S, 0.020 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    hatchLatch.position.set(0, L.headH * 0.55, -0.010 * S);
    hatchPivot.add(hatchDoor, hatchWindow, hatchLatch);

    const rearBatteryCover = markNamedPart(makeMesh(
        'rear_battery_cover',
        makeRoundedBox(L.gripW * 0.72, L.gripH * 0.64, 0.020 * S, 0.014 * S, 2, 2.5),
        matGrip
    ));
    rearBatteryCover.position.set(0, gripCenterY - 0.02 * S, -L.gripD * 0.5 - 0.003 * S);
    animGroup.add(rearBatteryCover);

    mountSurfaceDecal('rear_spec_plate', rearBatteryCover, matRearSpec, [L.gripW * 0.56, L.gripH * 0.38], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Corner Wrist Lanyard Loop
    const lanyardLoop = makeMesh(
        'lanyard_corner_loop',
        makeTaperedTube([
            [-L.gripW * 0.44, L.baseY + 0.09 * S, 0],
            [-L.gripW * 0.54, L.baseY + 0.075 * S, 0],
            [-L.gripW * 0.54, L.baseY + 0.035 * S, 0],
            [-L.gripW * 0.44, L.baseY + 0.045 * S, 0]
        ], 0.011 * S, 12, 8),
        matMetal
    );
    animGroup.add(lanyardLoop);

    // Hardware Sockets & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, crownTopY + L.tapeLen + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, gripCenterY, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_label_maker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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