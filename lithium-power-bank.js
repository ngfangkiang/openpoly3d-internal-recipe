// Asset: lithium_power_bank | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial 140W Smart Lithium Power Bank with OLED Telemetry, 21700 Cell Window & Magnetic Dock
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'lithium_power_bank',
    name: 'Lithium Power Bank',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'charging_telemetry'],
    sceneTags: ['power_bank', 'lithium', 'battery', 'charger', 'usb_c', 'electronics', 'ecommerce', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_pro', options: ['graphite_pro', 'cyber_yellow', 'arctic_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        hasChargingCable: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite 140W Pro',
            values: { colorway: 'graphite_pro', accentColor: '', bodyThickness: 0.24, hasChargingCable: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Pocket 10K',
            values: { colorway: 'arctic_silver', accentColor: '', bodyThickness: 0.18, hasChargingCable: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition 27K Max',
            values: { colorway: 'cyber_yellow', accentColor: '', bodyThickness: 0.34, hasChargingCable: true, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Fast-Charge',
            values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyThickness: 0.26, hasChargingCable: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dock-Only Yellow',
            values: { colorway: 'cyber_yellow', accentColor: '#FF9E2C', bodyThickness: 0.30, hasChargingCable: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wireless_charging_pad', 'usb_c_gan_adapter', 'portable_ssd_drive', 'noise_cancelling_headphones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_pro', 'cyber_yellow', 'arctic_silver'], 'graphite_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.18, 0.34, 0.24);
    const hasChargingCable = options.hasChargingCable !== undefined ? Boolean(options.hasChargingCable) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasChargingCable, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        graphite_pro: { body: '#3B424D', metal: '#B8C4D0', rubber: '#22262E', cell: '#2F6FD6', cable: '#2E3440', glow: '#00E5FF' },
        cyber_yellow: { body: '#E5A91A', metal: '#3A414A', rubber: '#23262B', cell: '#C93B4B', cable: '#333842', glow: '#FF9E2C' },
        arctic_silver: { body: '#D8E0E8', metal: '#8E9AA8', rubber: '#333B46', cell: '#3B8C5A', cable: '#4A5568', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const bankFootH = 0.022 * S;
    const bankW = 0.62 * S;
    const bankH = 0.94 * S;
    const bankD = bodyThickness * S;
    const bankBaseY = hasPedestal ? plinthH - 0.012 * S : bankFootH;
    const bankCenterY = bankBaseY + bankH * 0.5;

    const L = strictLayout({
        S,
        plinthW: 0.84 * S,
        plinthH,
        plinthD: 0.62 * S,
        bankW,
        bankH,
        bankD,
        bankFootH,
        bankBaseY,
        bankCenterY,
        bankTopY: bankBaseY + bankH,
        bumperH: 0.095 * S,
        oledY: bankCenterY + bankH * 0.20,
        cellBayY: bankCenterY - bankH * 0.21,
        rCell: Math.min(0.058 * S, bankD * 0.24),
        rPin: 0.014 * S,
        rScrew: 0.015 * S,
        rCable: 0.019 * S,
        rLed: 0.012 * S
    });

    const matBody = makeMat('mat_pb_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_pb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pb_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_pb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_pb_grip', 'secondary_trim', {
        color: '#2B303A', roughness: 0.76, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matCell = makeMat('mat_pb_cell', 'cloth_accent', {
        color: pal.cell, roughness: 0.40, metalness: 0.14, hdrClearcoat: 0.50
    });
    const matCable = makeMat('mat_pb_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_pb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pb_body) matByName.mat_pb_body.color.set(p.body);
        if (matByName.mat_pb_metal) matByName.mat_pb_metal.color.set(p.metal);
        if (matByName.mat_pb_rubber) matByName.mat_pb_rubber.color.set(p.rubber);
        if (matByName.mat_pb_cell) matByName.mat_pb_cell.color.set(p.cell);
        if (matByName.mat_pb_cable) matByName.mat_pb_cable.color.set(p.cable);
        if (matByName.mat_pb_glow) {
            matByName.mat_pb_glow.color.set(g);
            setDayEmissive(matByName.mat_pb_glow, g, 0.38);
            setNightEmissive(matByName.mat_pb_glow, g, 1.55);
        }
    });

    // 1. Optional Magnetic Showcase Charging Dock Pedestal
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'pb_dock_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const dockTrim = makeMesh(
            'pb_dock_rim',
            makeRoundedBox(L.plinthW * 0.94, 0.024 * S, L.plinthD * 0.92, 0.012 * S, 2, 2.5),
            matMetal
        );
        dockTrim.position.set(0, L.plinthH - 0.018 * S, 0);
        animGroup.add(dockTrim);

        const dockCradle = makeMesh(
            'pb_dock_cradle',
            makeRecessedPanel(L.bankW + 0.08 * S, 0.036 * S, L.bankD + 0.08 * S, 0.028 * S, 0.024 * S, 0.006 * S, { face: '+y' }),
            matGrip
        );
        dockCradle.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(dockCradle);

        const pogoGeo = makeLatheProfile([
            [0, 0], [L.rPin * 1.1, 0], [L.rPin * 1.1, 0.016 * S], [L.rPin * 0.65, 0.028 * S], [0, 0.032 * S]
        ], 10);
        for (const px of [-0.07 * S, 0, 0.07 * S]) {
            const pogo = makeMesh(`pb_dock_pogo_${px < 0 ? 'l' : px > 0 ? 'r' : 'c'}`, pogoGeo, matBrass);
            pogo.position.set(px, L.plinthH - 0.018 * S, 0);
            animGroup.add(pogo);
        }
        pogoGeo.dispose();

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`pb_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'pb_dock_plaque_bezel',
            makeRoundedBox(0.38 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pb_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('140W PD · 27000mAh', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('MAGNETIC DOCK READY', w * 0.5, h * 0.76, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('pb_dock_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Primary Anodized Power Bank Chassis & Protective Bumpers
    const bankCore = markNamedPart(makeMesh(
        'pb_chassis_body',
        makeRoundedBox(L.bankW, L.bankH - L.bumperH * 1.4, L.bankD, 0.056 * S, 3, 2.6),
        matBody
    ));
    bankCore.position.set(0, L.bankCenterY, 0);
    animGroup.add(bankCore);

    const bumperGeo = makeRoundedBox(L.bankW + 0.016 * S, L.bumperH, L.bankD + 0.016 * S, 0.044 * S, 3, 2.55);
    const topBumper = markNamedPart(makeMesh('pb_top_bumper', bumperGeo, matRubber));
    topBumper.position.set(0, L.bankTopY - L.bumperH * 0.5, 0);
    const botBumper = markNamedPart(makeMesh('pb_bot_bumper', bumperGeo, matRubber));
    botBumper.position.set(0, L.bankBaseY + L.bumperH * 0.5, 0);
    animGroup.add(topBumper, botBumper);
    bumperGeo.dispose();

    const trimRingGeo = makeRoundedBox(L.bankW + 0.022 * S, 0.022 * S, L.bankD + 0.022 * S, 0.012 * S, 2, 2.5);
    const topRing = makeMesh('pb_collar_top', trimRingGeo, matMetal);
    topRing.position.set(0, L.bankTopY - L.bumperH - 0.004 * S, 0);
    const botRing = makeMesh('pb_collar_bot', trimRingGeo, matMetal);
    botRing.position.set(0, L.bankBaseY + L.bumperH + 0.004 * S, 0);
    animGroup.add(topRing, botRing);
    trimRingGeo.dispose();

    const bankFootGeo = makeRoundedBox(0.08 * S, L.bankFootH, 0.06 * S, 0.008 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`pb_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bankFootGeo, matGrip);
            pad.position.set(sx * (L.bankW * 0.34), L.bankBaseY - L.bankFootH * 0.35, sz * (L.bankD * 0.28));
            animGroup.add(pad);
        }
    }
    bankFootGeo.dispose();

    // 3. Front Upper Smart OLED Telemetry Display Bay
    const oledW = L.bankW * 0.78;
    const oledH = L.bankH * 0.34;
    const oledBay = markNamedPart(makeMesh(
        'pb_oled_bezel',
        makeRecessedPanel(oledW, oledH, 0.044 * S, 0.028 * S, 0.024 * S, 0.007 * S, { face: '+z' }),
        matRubber
    ));
    oledBay.position.set(0, L.oledY, L.bankD * 0.5 - 0.014 * S);
    animGroup.add(oledBay);

    const screenBack = makeMesh(
        'pb_oled_backing',
        makeRoundedBox(oledW - 0.052 * S, oledH - 0.052 * S, 0.012 * S, 0.005 * S, 2, 2.4),
        matGrip
    );
    screenBack.position.set(0, L.oledY, L.bankD * 0.5 - 0.008 * S);
    animGroup.add(screenBack);

    const matOled = makeCanvasDecal('mat_pb_oled_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A0F18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E2A3A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', 34, h * 0.36, w * 0.56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('140W', w - 34, h * 0.28, w * 0.34);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('20.0V · 7.0A', w - 34, h * 0.46, w * 0.38);
        const barW = (w - 88) / 4;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#283548';
            ctx2d.fillRect(34 + i * (barW + 8), h * 0.68, barW, 44);
        }
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LI-ION PD 3.1 · TEMP 31C', 34, h * 0.90, w - 68);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    mountSurfaceDecal('pb_oled_screen_face', screenBack, matOled, [oledW - 0.064 * S, oledH - 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const oledGlass = makeMesh(
        'pb_oled_glass',
        makeRoundedBox(oledW - 0.040 * S, oledH - 0.040 * S, 0.010 * S, 0.004 * S, 2, 2.5),
        matGlass,
        false
    );
    oledGlass.position.set(0, L.oledY, L.bankD * 0.5 + 0.009 * S);
    animGroup.add(oledGlass);

    // 4. Front Lower Transparent 21700 Lithium Cell Window & Core Pivot
    const bayW = L.bankW * 0.78;
    const bayH = L.bankH * 0.30;
    const cellBay = markNamedPart(makeMesh(
        'pb_cell_window_bezel',
        makeRecessedPanel(bayW, bayH, 0.056 * S, 0.028 * S, 0.036 * S, 0.007 * S, { face: '+z' }),
        matMetal
    ));
    cellBay.position.set(0, L.cellBayY, L.bankD * 0.5 - 0.018 * S);
    animGroup.add(cellBay);

    const cellH = bayH * 0.72;
    const cellGeo = makeLatheProfile([
        [0, -cellH * 0.5],
        [L.rCell * 0.90, -cellH * 0.5],
        [L.rCell, -cellH * 0.44],
        [L.rCell, cellH * 0.42],
        [L.rCell * 0.86, cellH * 0.48],
        [L.rCell * 0.48, cellH * 0.48],
        [L.rCell * 0.48, cellH * 0.54],
        [0, cellH * 0.54]
    ], 14);

    for (const sx of [-1, 1]) {
        const cellMesh = makeMesh(`pb_cell_21700_${sx > 0 ? 'l' : 'r'}`, cellGeo, matCell);
        cellMesh.position.set(sx * (L.rCell * 2.35), L.cellBayY, L.bankD * 0.5 - 0.022 * S);
        animGroup.add(cellMesh);
    }
    cellGeo.dispose();

    const busbarGeo = makeRoundedBox(L.rCell * 5.6, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const busTop = makeMesh('pb_cell_busbar_top', busbarGeo, matBrass);
    busTop.position.set(0, L.cellBayY + cellH * 0.50, L.bankD * 0.5 - 0.016 * S);
    const busBot = makeMesh('pb_cell_busbar_bot', busbarGeo, matBrass);
    busBot.position.set(0, L.cellBayY - cellH * 0.50, L.bankD * 0.5 - 0.016 * S);
    animGroup.add(busTop, busBot);
    busbarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cellBayY, L.bankD * 0.5 - 0.018 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.7 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCell * 0.82, 0)));
    coreGeo.scale(0.85, 1.45, 0.85);
    corePivot.add(makeMesh('pb_energy_core_cell', coreGeo, matGlow, false));

    const cellGlass = makeMesh(
        'pb_cell_window_glass',
        makeRoundedBox(bayW - 0.044 * S, bayH - 0.044 * S, 0.010 * S, 0.004 * S, 2, 2.5),
        matGlass,
        false
    );
    cellGlass.position.set(0, L.cellBayY, L.bankD * 0.5 + 0.012 * S);
    animGroup.add(cellGlass);

    // 5. Top Deck: USB-C PD Ports, USB-A Port & 4 LED Status Pips
    const portDeck = markNamedPart(makeMesh(
        'pb_top_port_deck',
        makeRecessedPanel(L.bankW * 0.80, 0.036 * S, L.bankD * 0.68, 0.022 * S, 0.020 * S, 0.005 * S, { face: '+y' }),
        matMetal
    ));
    portDeck.position.set(0, L.bankTopY - 0.010 * S, 0);
    animGroup.add(portDeck);

    const usbcCollarGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.040 * S, 0.014 * S, 2, 2.5);
    const usbcTongueGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (const [idx, px] of [-0.14 * S, -0.02 * S].entries()) {
        const collar = makeMesh(`pb_usbc_port_${idx + 1}`, usbcCollarGeo, matGrip);
        collar.position.set(px, L.bankTopY + 0.001 * S, 0.012 * S);
        const tongue = makeMesh(`pb_usbc_tongue_${idx + 1}`, usbcTongueGeo, matBrass);
        tongue.position.set(px, L.bankTopY + 0.005 * S, 0.012 * S);
        animGroup.add(collar, tongue);
    }
    usbcCollarGeo.dispose();
    usbcTongueGeo.dispose();

    const usbaCollar = makeMesh('pb_usba_port', makeRoundedBox(0.115 * S, 0.020 * S, 0.056 * S, 0.008 * S, 2, 2.4), matGrip);
    usbaCollar.position.set(0.13 * S, L.bankTopY + 0.001 * S, 0.010 * S);
    const usbaTongue = makeMesh('pb_usba_tongue', makeRoundedBox(0.088 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.2), matCell);
    usbaTongue.position.set(0.13 * S, L.bankTopY + 0.005 * S, 0.022 * S);
    animGroup.add(usbaCollar, usbaTongue);

    const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
    for (let i = 0; i < 4; i++) {
        const lx = (-0.075 + i * 0.050) * S;
        const pip = makeMesh(`pb_status_led_${i + 1}`, ledGeo, matGlow, false);
        pip.position.set(lx, L.bankTopY + 0.004 * S, -L.bankD * 0.22);
        animGroup.add(pip);
    }
    ledGeo.dispose();

    // 6. Side Controls: Tactile Power Button, Knurled Grip & Capacity Plate
    const btnCollar = makeMesh(
        'pb_power_btn_collar',
        makeRoundedBox(0.026 * S, 0.135 * S, 0.072 * S, 0.010 * S, 2, 2.5),
        matMetal
    );
    btnCollar.position.set(L.bankW * 0.5 + 0.004 * S, L.oledY, 0);
    const powerBtn = markNamedPart(makeMesh(
        'pb_power_button',
        makeRoundedBox(0.026 * S, 0.098 * S, 0.046 * S, 0.010 * S, 2, 2.5),
        matCell
    ));
    powerBtn.position.set(L.bankW * 0.5 + 0.014 * S, L.oledY, 0);

    const sideGripR = makeMesh(
        'pb_side_grip_l',
        makeRoundedBox(0.020 * S, L.bankH * 0.42, L.bankD * 0.56, 0.008 * S, 2, 2.4),
        matGrip
    );
    sideGripR.position.set(L.bankW * 0.5 + 0.002 * S, L.cellBayY, 0);

    const sideBadge = makeMesh(
        'pb_side_spec_plate',
        makeRoundedBox(0.022 * S, L.bankH * 0.54, L.bankD * 0.58, 0.008 * S, 2, 2.4),
        matMetal
    );
    sideBadge.position.set(-L.bankW * 0.5 - 0.003 * S, L.bankCenterY, 0);
    animGroup.add(btnCollar, powerBtn, sideGripR, sideBadge);

    // 7. Back 3/4 Polish: Thermal Heatsink Bay, Fins, Hex Screws & Certification Decal
    const rearW = L.bankW * 0.78;
    const rearH = L.bankH * 0.44;
    const rearBay = markNamedPart(makeMesh(
        'pb_rear_heatsink_bay',
        makeRecessedPanel(rearW, rearH, 0.044 * S, 0.028 * S, 0.024 * S, 0.006 * S, { face: '-z' }),
        matRubber
    ));
    rearBay.position.set(0, L.bankCenterY + L.bankH * 0.14, -L.bankD * 0.5 + 0.014 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(rearW - 0.076 * S, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const fy = (L.bankCenterY + L.bankH * 0.14) + (-0.13 + i * 0.065) * S;
        const fin = makeMesh(`pb_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, fy, -L.bankD * 0.5 + 0.004 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.014 * S, 6);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`pb_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
            screw.position.set(sx * (L.bankW * 0.40), L.bankCenterY + sy * (L.bankH * 0.36), -L.bankD * 0.5 - 0.004 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    const rearPlate = makeMesh(
        'pb_rear_cert_plate',
        makeRoundedBox(L.bankW * 0.68, L.bankH * 0.22, 0.018 * S, 0.008 * S, 2, 2.4),
        matRubber
    );
    rearPlate.position.set(0, L.bankCenterY - L.bankH * 0.23, -L.bankD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);

    const matCert = makeCanvasDecal('mat_pb_cert_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#64748B';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('99.9Wh · AIRLINE SAFE', w * 0.5, h * 0.35, w - 48);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('CE · FCC · RoHS · UN38.3', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 180, transparent: false });
    mountSurfaceDecal('pb_rear_cert_face', rearPlate, matCert, [L.bankW * 0.62, L.bankH * 0.18], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Optional Integrated Braided USB-C Lanyard Charging Cable
    if (hasChargingCable) {
        const lugTop = makeMesh('pb_cable_lug_top', makeRoundedBox(0.056 * S, 0.072 * S, 0.056 * S, 0.014 * S, 2, 2.5), matMetal);
        lugTop.position.set(-L.bankW * 0.5 - 0.020 * S, L.bankTopY - 0.12 * S, 0);
        const lugBot = makeMesh('pb_cable_lug_bot', makeRoundedBox(0.056 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.5), matMetal);
        lugBot.position.set(-L.bankW * 0.5 - 0.020 * S, L.bankCenterY - 0.18 * S, 0);
        const plugBoot = markNamedPart(makeMesh('pb_usbc_plug_boot', makeRoundedBox(0.044 * S, 0.076 * S, 0.042 * S, 0.012 * S, 2, 2.5), matCell));
        plugBoot.position.set(-L.bankW * 0.5 - 0.022 * S, L.bankCenterY - 0.12 * S, 0);
        const clasp = makeMesh('pb_cable_clasp', makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.4), matBrass);
        clasp.position.set(-L.bankW * 0.5 - 0.135 * S, L.bankCenterY + 0.12 * S, 0.03 * S);
        animGroup.add(lugTop, lugBot, plugBoot, clasp);

        const cablePts = [
            [-L.bankW * 0.5 - 0.018 * S, L.bankTopY - 0.12 * S, 0],
            [-L.bankW * 0.5 - 0.11 * S, L.bankTopY - 0.06 * S, 0.02 * S],
            [-L.bankW * 0.5 - 0.15 * S, L.bankCenterY + 0.18 * S, 0.04 * S],
            [-L.bankW * 0.5 - 0.14 * S, L.bankCenterY - 0.02 * S, 0.03 * S],
            [-L.bankW * 0.5 - 0.08 * S, L.bankCenterY - 0.15 * S, 0.01 * S],
            [-L.bankW * 0.5 - 0.022 * S, L.bankCenterY - 0.14 * S, 0]
        ];
        const cableGeo = makeTaperedTube(cablePts, L.rCable, 24, 10, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('pb_braided_usbc_cable', cableGeo, matCable)));
    }

    // 9. Standard Socket & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, L.bankTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_power_bank_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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