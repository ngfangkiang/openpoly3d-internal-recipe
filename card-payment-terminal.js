// Asset: card_payment_terminal | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Countertop & handheld contactless POS card payment terminal with OLED screen, tactile PIN pad,
// charging dock cradle, thermal receipt printer, EMV chip card, and animated NFC signal core.

export const meta = {
    id: 'card_payment_terminal',
    name: 'Card Payment Terminal',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'fintech_terminal', 'contactless_nfc'],
    sceneTags: ['fintech', 'payment', 'terminal', 'pos', 'card', 'nfc', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fintech_slate', options: ['fintech_slate', 'pearl_mint', 'executive_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasDock: { type: 'boolean', group: 'structure', default: true },
        hasReceiptAndCard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Countertop Fintech POS', values: { colorway: 'fintech_slate', accentColor: '', bodyThickness: 1.0, hasDock: true, hasReceiptAndCard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handheld Pocket Reader', values: { colorway: 'pearl_mint', accentColor: '', bodyThickness: 0.85, hasDock: false, hasReceiptAndCard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Executive Docked Pro', values: { colorway: 'executive_gold', accentColor: '', bodyThickness: 1.25, hasDock: true, hasReceiptAndCard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Express Tap', values: { colorway: 'fintech_slate', accentColor: '#00E5FF', bodyThickness: 1.05, hasDock: true, hasReceiptAndCard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Docked Clean Terminal', values: { colorway: 'pearl_mint', accentColor: '#3FB950', bodyThickness: 0.95, hasDock: true, hasReceiptAndCard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['contactless_credit_card', 'smart_pos_register', 'nfc_tap_stand', 'digital_wallet_vault'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeSubdividedSheet,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fintech_slate', 'pearl_mint', 'executive_gold'], 'fintech_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.85, 1.25, 1.0);
    const hasDock = options.hasDock !== undefined ? Boolean(options.hasDock) : true;
    const hasReceiptAndCard = options.hasReceiptAndCard !== undefined ? Boolean(options.hasReceiptAndCard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasDock, hasReceiptAndCard, nightMode, scale: S });

    const PALETTES = {
        fintech_slate: { body: '#DCE3EC', trim: '#2A313D', metal: '#B8C4D0', dock: '#222730', key: '#3A4250', card: '#2F6FD6', glow: '#00E5FF' },
        pearl_mint: { body: '#EFF5F2', trim: '#2E3B3E', metal: '#C6D4D0', dock: '#263236', key: '#435256', card: '#2D9B6E', glow: '#3FB950' },
        executive_gold: { body: '#2B2F38', trim: '#1C1F26', metal: '#D4A24C', dock: '#1E2026', key: '#3A3E48', card: '#1B1F29', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.fintech_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyThickness,
        dockW: 0.64 * S,
        dockH: 0.15 * S,
        dockD: 0.56 * S,
        bodyW: 0.50 * S,
        bodyH: 0.88 * S,
        bodyD: 0.17 * bodyThickness * S,
        screenW: 0.39 * S,
        screenH: 0.31 * S,
        keypadW: 0.39 * S,
        keypadH: 0.34 * S,
        hoodH: 0.13 * S,
        hoodD: 0.21 * bodyThickness * S,
        tiltRad: hasDock ? 0.32 : 0.12,
        rLed: 0.011 * S,
        rFoot: 0.042 * S
    });

    const matBody = makeMat('mat_pos_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_pos_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.06
    });
    const matMetal = makeMat('mat_pos_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDock = makeMat('mat_pos_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matKey = makeMat('mat_pos_key', 'secondary_trim', {
        color: pal.key, roughness: 0.74, metalness: 0.02, microKind: 'rubber'
    });
    const matBezel = makeMat('mat_pos_bezel', 'glass_clear', {
        color: '#11161F', roughness: 0.12, metalness: 0.12
    });
    const matPaper = makeMat('mat_pos_paper', 'cloth_accent', {
        color: '#F7F5EE', roughness: 0.90, metalness: 0.0
    });
    const matCard = makeMat('mat_pos_card', 'primary_surface', {
        color: pal.card, roughness: 0.26, metalness: 0.28, hdrClearcoat: 0.72
    });
    const matCancel = makeMat('mat_pos_key_cancel', 'cloth_accent', {
        color: '#D9434E', roughness: 0.58, metalness: 0.04
    });
    const matClear = makeMat('mat_pos_key_clear', 'cloth_accent', {
        color: '#E8A334', roughness: 0.58, metalness: 0.04
    });
    const matConfirm = makeMat('mat_pos_key_confirm', 'cloth_accent', {
        color: '#36A85C', roughness: 0.58, metalness: 0.04
    });
    const matGlow = makeMat('mat_pos_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1420';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#162234';
        ctx2d.fillRect(0, 0, w, 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('NFC READY', 26, 42, 220);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('98%', w - 26, 42, 100);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        for (let i = 0; i < 3; i++) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, 134, 18 + i * 16, -Math.PI * 0.78, -Math.PI * 0.22);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('$48.50', w * 0.5, 228, w - 56);

        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('TAP OR INSERT CARD', w * 0.5, 286, w - 64);

        ctx2d.fillStyle = '#1E2D42';
        ctx2d.fillRect(44, 322, w - 88, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(44, 322, (w - 88) * 0.68, 22);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.14, metalness: 0.06,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matRearLabel = makeCanvasDecal('mat_pos_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E7A8A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('OPENPAY POS-V1', 26, 52, w - 52);
        ctx2d.fillStyle = '#8FA0B5';
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('5V DC  •  NFC / EMV', 26, 92, w - 52);
        for (let i = 0; i < 18; i++) {
            ctx2d.fillStyle = '#D6DEE8';
            ctx2d.fillRect(26 + i * 18, 114, (i % 3 === 0 ? 9 : 4), 30);
        }
    }, { width: 384, height: 168, transparent: false, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fintech_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pos_body) matByName.mat_pos_body.color.set(p.body);
        if (matByName.mat_pos_trim) matByName.mat_pos_trim.color.set(p.trim);
        if (matByName.mat_pos_metal) matByName.mat_pos_metal.color.set(p.metal);
        if (matByName.mat_pos_dock) matByName.mat_pos_dock.color.set(p.dock);
        if (matByName.mat_pos_key) matByName.mat_pos_key.color.set(p.key);
        if (matByName.mat_pos_card) matByName.mat_pos_card.color.set(p.card);
        if (matByName.mat_pos_glow) {
            matByName.mat_pos_glow.color.set(g);
            setDayEmissive(matByName.mat_pos_glow, g, 0.42);
            setNightEmissive(matByName.mat_pos_glow, g, 1.55);
        }
        if (matByName.mat_pos_screen_decal) {
            setDayEmissive(matByName.mat_pos_screen_decal, '#FFFFFF', 0.36);
            setNightEmissive(matByName.mat_pos_screen_decal, '#FFFFFF', 1.15);
        }
    });

    let dockBase = null;
    if (hasDock) {
        dockBase = markNamedPart(makeMesh(
            'pos_dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, roleProfile.smoothness),
            matDock
        ));
        dockBase.position.set(0, L.dockH * 0.5 + 0.018 * S, 0);
        animGroup.add(dockBase);

        const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`pos_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.38), 0.014 * S, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockBackSupport = markNamedPart(makeMesh(
            'pos_dock_cradle_back',
            makeRoundedBox(L.bodyW * 0.92, 0.24 * S, 0.14 * S, 0.028 * S, 2, 2.5),
            matDock
        ));
        dockBackSupport.position.set(0, L.dockH + 0.08 * S, -0.14 * S);
        dockBackSupport.rotation.x = -0.22;
        animGroup.add(dockBackSupport);

        for (const sx of [-1, 1]) {
            const cheek = makeMesh(
                `pos_dock_cheek_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.055 * S, 0.19 * S, 0.34 * S, 0.016 * S, 2, 2.5),
                matTrim
            );
            cheek.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.dockH + 0.06 * S, -0.02 * S);
            animGroup.add(cheek);
        }

        const dockLed = makeMesh('pos_dock_led_strip', makeRoundedBox(L.dockW * 0.52, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4), matGlow, false);
        dockLed.position.set(0, L.dockH * 0.36 + 0.018 * S, L.dockD * 0.5 - 0.002 * S);
        animGroup.add(dockLed);

        const dockPlaque = markNamedPart(makeMesh('pos_dock_plaque_bezel', makeRoundedBox(0.24 * S, 0.058 * S, 0.028 * S, 0.008 * S, 2, 2.5), matMetal));
        mountOnBounds(dockPlaque, dockBase, '+z', 0.008 * S, [0, 0.022 * S, 0], animGroup);
        const matDockPlaque = makeCanvasDecal('mat_pos_dock_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SMART DOCK', w * 0.5, h * 0.65, w - 32);
        }, { width: 320, height: 84, transparent: false, roughness: 0.25, metalness: 0.10 });
        mountSurfaceDecal('pos_dock_plaque_face', dockPlaque, matDockPlaque, [0.20 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPortRecess = makeMesh('pos_dock_usb_port', makeRecessedPanel(0.18 * S, 0.068 * S, 0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S), matTrim);
        rearPortRecess.rotation.y = Math.PI;
        rearPortRecess.position.set(0, L.dockH * 0.52 + 0.018 * S, -L.dockD * 0.5 + 0.012 * S);
        const cableCollar = makeMesh('pos_dock_cable_collar', makeRoundedBox(0.054 * S, 0.036 * S, 0.062 * S, 0.010 * S, 2, 2.4), matMetal);
        cableCollar.position.set(0, L.dockH * 0.52 + 0.018 * S, -L.dockD * 0.5 - 0.018 * S);
        animGroup.add(rearPortRecess, cableCollar);
    }

    const baseLiftY = hasDock ? (L.dockH + 0.08 * S) : (0.04 * S);
    const terminalPivot = markNamedPart(mountPivotAtLocal('terminal_pivot', animGroup, [0, baseLiftY, hasDock ? 0.02 * S : 0], {
        role: 'showcase_body', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-45, 45] }
    }));
    const terminalHost = makeOffsetGroup(terminalPivot, 'terminal_tilt_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const bodyCenterY = L.bodyH * 0.5;
    const bodyShell = markNamedPart(makeMesh(
        'pos_chassis_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 3, 2.6, 0.96),
        matBody
    ));
    bodyShell.position.set(0, bodyCenterY, 0);
    terminalHost.add(bodyShell);

    const midBand = markNamedPart(makeMesh(
        'pos_metal_midframe',
        makeRoundedBox(L.bodyW + 0.014 * S, L.bodyH - 0.05 * S, L.bodyD * 0.34, 0.038 * S, 2, 2.5, 0.96),
        matMetal
    ));
    midBand.position.set(0, bodyCenterY, -0.008 * S);
    terminalHost.add(midBand);

    const printerHood = markNamedPart(makeMesh(
        'pos_printer_hood',
        makeRoundedBox(L.bodyW * 0.92, L.hoodH, L.hoodD, 0.042 * S, 3, 2.5),
        matTrim
    ));
    printerHood.position.set(0, L.bodyH - 0.02 * S, -0.018 * S);
    const tearBar = makeMesh('pos_printer_tear_bar', makeRoundedBox(L.bodyW * 0.64, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.4), matMetal);
    tearBar.position.set(0, L.bodyH + L.hoodH * 0.44, 0.028 * S);
    const paperSlot = makeMesh('pos_printer_slot', makeRecessedPanel(L.bodyW * 0.66, 0.032 * S, 0.046 * S, 0.012 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' }), matBezel);
    paperSlot.position.set(0, L.bodyH + L.hoodH * 0.34, 0.006 * S);
    terminalHost.add(printerHood, tearBar, paperSlot);

    const swipeSlot = makeMesh('pos_magstripe_channel', makeRecessedPanel(0.038 * S, L.bodyH * 0.72, 0.056 * S, 0.012 * S, 0.024 * S, 0.005 * S, { upAxis: '+x' }), matTrim);
    swipeSlot.position.set(L.bodyW * 0.5 - 0.004 * S, bodyCenterY, 0.012 * S);
    const powerBtn = makeMesh('pos_power_button', makeRoundedBox(0.022 * S, 0.068 * S, 0.028 * S, 0.007 * S, 2, 2.4), matMetal);
    powerBtn.position.set(-L.bodyW * 0.5 - 0.006 * S, bodyCenterY + 0.16 * S, 0.0);
    const feedBtn = makeMesh('pos_feed_button', makeRoundedBox(0.022 * S, 0.052 * S, 0.026 * S, 0.007 * S, 2, 2.4), matTrim);
    feedBtn.position.set(-L.bodyW * 0.5 - 0.006 * S, bodyCenterY + 0.06 * S, 0.0);
    terminalHost.add(swipeSlot, powerBtn, feedBtn);

    const rearHump = makeMesh('pos_rear_printer_hump', makeRoundedBox(L.bodyW * 0.84, 0.30 * S, 0.085 * S, 0.030 * S, 2, 2.5), matBody);
    rearHump.position.set(0, L.bodyH - 0.16 * S, -L.bodyD * 0.5 - 0.016 * S);
    const rearBatteryBay = makeMesh('pos_rear_battery_cover', makeRecessedPanel(L.bodyW * 0.74, 0.36 * S, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S), matTrim);
    rearBatteryBay.rotation.y = Math.PI;
    rearBatteryBay.position.set(0, 0.27 * S, -L.bodyD * 0.5 + 0.008 * S);
    terminalHost.add(rearHump, rearBatteryBay);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`pos_rear_vent_${i + 1}`, makeRoundedBox(L.bodyW * 0.46, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal);
        louver.position.set(0, L.bodyH - 0.12 * S - i * 0.034 * S, -L.bodyD * 0.5 - 0.055 * S);
        terminalHost.add(louver);
    }
    const rearLabelPlate = makeMesh('pos_rear_spec_plate', makeRoundedBox(0.28 * S, 0.125 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
    rearLabelPlate.position.set(0, 0.27 * S, -L.bodyD * 0.5 - 0.004 * S);
    terminalHost.add(rearLabelPlate);
    mountSurfaceDecal('pos_rear_label_face', rearLabelPlate, matRearLabel, [0.25 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: terminalHost
    });

    const screenY = L.bodyH * 0.66;
    const screenBezel = markNamedPart(makeMesh(
        'pos_screen_bezel',
        makeRecessedPanel(L.screenW + 0.045 * S, L.screenH + 0.045 * S, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matBezel
    ));
    screenBezel.position.set(0, screenY, L.bodyD * 0.5 - 0.006 * S);
    const screenBacking = makeMesh('pos_screen_glass_slab', makeRoundedBox(L.screenW, L.screenH, 0.018 * S, 0.006 * S, 2, 2.5), matBezel);
    screenBacking.position.set(0, screenY, L.bodyD * 0.5 + 0.004 * S);
    terminalHost.add(screenBezel, screenBacking);
    mountSurfaceDecal('pos_screen_oled_face', screenBacking, matScreen, [L.screenW * 0.96, L.screenH * 0.95], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: terminalHost
    });

    const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
    for (let i = 0; i < 4; i++) {
        const lx = (-1.5 + i) * 0.056 * S;
        const ledMat = i < 2 ? matGlow : matBezel;
        const led = makeMesh(`pos_nfc_led_${i + 1}`, ledGeo, ledMat, false);
        led.position.set(lx, screenY + L.screenH * 0.5 + 0.038 * S, L.bodyD * 0.5 + 0.006 * S);
        terminalHost.add(led);
    }
    ledGeo.dispose();

    const keypadY = L.bodyH * 0.255;
    const keypadWell = markNamedPart(makeMesh(
        'pos_keypad_well',
        makeRecessedPanel(L.keypadW + 0.032 * S, L.keypadH + 0.032 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S),
        matTrim
    ));
    keypadWell.position.set(0, keypadY, L.bodyD * 0.5 - 0.006 * S);
    terminalHost.add(keypadWell);

    const keyW = 0.095 * S;
    const keyH = 0.048 * S;
    const keyD = 0.026 * S;
    const keyGeo = makeRoundedBox(keyW, keyH, keyD, 0.009 * S, 2, 2.5);
    const colGap = 0.118 * S;
    const rowGap = 0.064 * S;
    const topKeyY = keypadY + 0.112 * S;
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 3; c++) {
            const key = makeMesh(`pos_num_key_${r * 3 + c + 1}`, keyGeo, matKey);
            key.position.set((c - 1) * colGap, topKeyY - r * rowGap, L.bodyD * 0.5 + 0.009 * S);
            terminalHost.add(key);
        }
    }
    keyGeo.dispose();

    const homePip = makeMesh('pos_key5_tactile_pip', new THREE.SphereGeometry(0.007 * S, 6, 6), matMetal);
    homePip.position.set(0, topKeyY - rowGap, L.bodyD * 0.5 + 0.023 * S);
    terminalHost.add(homePip);

    const actionMats = [matCancel, matClear, matConfirm];
    const actionNames = ['cancel', 'clear', 'confirm'];
    const actionKeyGeo = makeRoundedBox(keyW, keyH * 1.12, keyD * 1.15, 0.010 * S, 2, 2.5);
    for (let c = 0; c < 3; c++) {
        const aKey = makeMesh(`pos_action_key_${actionNames[c]}`, actionKeyGeo, actionMats[c]);
        aKey.position.set((c - 1) * colGap, topKeyY - 4 * rowGap - 0.006 * S, L.bodyD * 0.5 + 0.011 * S);
        terminalHost.add(aKey);
    }
    actionKeyGeo.dispose();

    const emvSlotBezel = markNamedPart(makeMesh('pos_emv_slot_bezel', makeRoundedBox(0.32 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.4), matTrim));
    emvSlotBezel.position.set(0, 0.018 * S, L.bodyD * 0.5 - 0.006 * S);
    const emvGuideGlow = makeMesh('pos_emv_slot_glow', makeRoundedBox(0.24 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4), matGlow, false);
    emvGuideGlow.position.set(0, 0.036 * S, L.bodyD * 0.5 + 0.018 * S);
    terminalHost.add(emvSlotBezel, emvGuideGlow);

    if (hasReceiptAndCard) {
        const receiptPivot = markNamedPart(mountPivotAtLocal('receipt_pivot', terminalHost, [0, L.bodyH + L.hoodH * 0.42, 0.008 * S], {
            role: 'prismatic_receipt', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.18 * S] }
        }));
        const receiptGeo = makeSubdividedSheet(0.27 * S, 0.22 * S, 0.008 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.98, curveZ: 0.045 * S, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
        });
        const receiptMesh = makeMesh('pos_thermal_receipt', receiptGeo, matPaper);
        receiptMesh.rotation.z = Math.PI;
        receiptMesh.position.set(0, 0.20 * S, 0);
        receiptPivot.add(receiptMesh);

        const receiptFaceBacking = makeMesh('pos_receipt_header_strip', makeRoundedBox(0.22 * S, 0.14 * S, 0.008 * S, 0.002 * S, 2, 2.4), matPaper);
        receiptFaceBacking.position.set(0, 0.11 * S, 0.022 * S);
        receiptPivot.add(receiptFaceBacking);
        const matReceiptText = makeCanvasDecal('mat_pos_receipt_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7F5EE';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E242D';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('APPROVED', w * 0.5, 44, w - 32);
            ctx2d.fillStyle = '#525E6E';
            ctx2d.fillRect(28, 66, w - 56, 4);
            ctx2d.font = '22px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('TOTAL', 28, 108, 110);
            ctx2d.textAlign = 'right';
            ctx2d.fillText('$48.50', w - 28, 108, 110);
            ctx2d.fillStyle = '#36A85C';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('THANK YOU', w * 0.5, 152, w - 32);
        }, { width: 256, height: 180, transparent: false, roughness: 0.88, metalness: 0.0 });
        mountSurfaceDecal('pos_receipt_print_face', receiptFaceBacking, matReceiptText, [0.20 * S, 0.125 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: receiptPivot
        });

        const cardPivot = markNamedPart(mountPivotAtLocal('card_pivot', terminalHost, [0, 0.012 * S, L.bodyD * 0.5 + 0.012 * S], {
            role: 'prismatic_card', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, 0.14 * S] }
        }));
        const cardMesh = makeMesh('pos_emv_card_body', makeRoundedBox(0.24 * S, 0.014 * S, 0.22 * S, 0.006 * S, 2, 2.5), matCard);
        cardMesh.position.set(0, 0, 0.095 * S);
        const cardChip = makeMesh('pos_emv_gold_chip', makeRoundedBox(0.052 * S, 0.006 * S, 0.044 * S, 0.002 * S, 2, 2.4), matMetal);
        cardChip.position.set(-0.055 * S, 0.006 * S, 0.065 * S);
        cardPivot.add(cardMesh, cardChip);
        const matCardTop = makeCanvasDecal('mat_pos_card_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.card;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'right';
            ctx2d.fillText('OPENPAY', w - 26, 56, 220);
            ctx2d.fillStyle = 'rgba(255,255,255,0.82)';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('•••• 4820', 26, h - 38, w - 52);
        }, { width: 320, height: 220, transparent: false, roughness: 0.24, metalness: 0.20 });
        mountSurfaceDecal('pos_emv_card_face', cardMesh, matCardTop, [0.22 * S, 0.18 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: cardPivot
        });
    }

    terminalHost.rotation.x = -L.tiltRad;

    const coreY = baseLiftY + L.bodyH + (hasReceiptAndCard ? 0.34 * S : 0.22 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, -0.06 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.85 }
    }));
    const nfcGem = makeMesh('pos_nfc_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))), matGlow, false);
    nfcGem.userData.allowFloat = true;
    const nfcRingGeo = new THREE.TorusGeometry(0.115 * S, 0.011 * S, 8, 24);
    const nfcRing = makeMesh('pos_nfc_signal_ring', nfcRingGeo, matMetal, false);
    nfcRing.rotation.x = Math.PI * 0.35;
    nfcRing.userData.allowFloat = true;
    corePivot.add(nfcGem, nfcRing);
    nfcRingGeo.dispose();

    addSocket('label_anchor', animGroup, [0, coreY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(terminalPivot, { name: 'col_terminal_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (dockBase) {
        addAutoCollider(dockBase, { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}