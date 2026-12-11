// Asset: sonic_brush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Smart Sonic Electric Toothbrush with magnetic inductive dock, OLED mode display, ergonomic grip & optional frosted travel cap.

export const meta = {
    id: 'sonic_brush',
    name: 'Smart Sonic Toothbrush',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'consumer_product', 'charging_dock'],
    sceneTags: ['sonic', 'brush', 'toothbrush', 'ecommerce', 'product', 'personal_care', 'apple_minimal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'midnight_obsidian', 'rose_quartz', 'mint_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleSlimness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasTravelCap: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ceramic White + Dock', values: { colorway: 'ceramic_white', accentColor: '', handleSlimness: 1.0, hasChargingDock: true, hasTravelCap: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Travel Brush', values: { colorway: 'mint_sage', accentColor: '', handleSlimness: 0.85, hasChargingDock: false, hasTravelCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Pro + Cap', values: { colorway: 'midnight_obsidian', accentColor: '#FF9E2C', handleSlimness: 1.15, hasChargingDock: true, hasTravelCap: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Dock Glow', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', handleSlimness: 1.0, hasChargingDock: true, hasTravelCap: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rose Quartz Capped', values: { colorway: 'rose_quartz', accentColor: '#FF3B6B', handleSlimness: 0.95, hasChargingDock: false, hasTravelCap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wireless_earbuds_case', 'smart_water_bottle', 'minimal_desk_lamp', 'ergonomic_hair_dryer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'midnight_obsidian', 'rose_quartz', 'mint_sage'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleSlimness = clamp(options.handleSlimness, 0.85, 1.18, 1.0);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasTravelCap = options.hasTravelCap !== undefined ? Boolean(options.hasTravelCap) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleSlimness, hasChargingDock, hasTravelCap, nightMode, scale: S });

    const PALETTES = {
        ceramic_white: { body: '#F2F5F8', grip: '#D4DCE4', metal: '#B8C4D0', dock: '#2A303B', bristleAccent: '#2F6FD6', glow: '#00E5FF' },
        midnight_obsidian: { body: '#272D37', grip: '#1A1F27', metal: '#D4A24C', dock: '#1E232C', bristleAccent: '#00E5FF', glow: '#FF9E2C' },
        rose_quartz: { body: '#F2CFD4', grip: '#D9ABB4', metal: '#D4A28A', dock: '#3B2D32', bristleAccent: '#C93B4B', glow: '#FF3B6B' },
        mint_sage: { body: '#CFE8DF', grip: '#A9CEC2', metal: '#B8C4D0', dock: '#263434', bristleAccent: '#3B8C5A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockHVal = hasChargingDock ? 0.125 * S : 0;
    const handleY0Val = hasChargingDock ? dockHVal - 0.022 * S : 0;
    const handleHVal = 0.78 * S;
    const handleY1Val = handleY0Val + handleHVal;
    const rHandleBotVal = 0.094 * S * handleSlimness;
    const rHandleMidVal = 0.106 * S * handleSlimness;
    const rHandleTopVal = 0.078 * S * handleSlimness;
    const neckBaseYVal = handleY1Val + 0.036 * S;
    const neckLenVal = 0.25 * S;
    const headPadHVal = 0.195 * S;
    const headCenterYVal = neckBaseYVal + neckLenVal + headPadHVal * 0.42;
    const topYVal = headCenterYVal + headPadHVal * 0.5 + (hasTravelCap ? 0.055 * S : 0.015 * S);

    const L = strictLayout({
        S,
        handleSlimness,
        dockH: dockHVal,
        rDockBot: 0.245 * S,
        rDockTop: 0.210 * S,
        handleY0: handleY0Val,
        handleH: handleHVal,
        handleY1: handleY1Val,
        rHandleBot: rHandleBotVal,
        rHandleMid: rHandleMidVal,
        rHandleTop: rHandleTopVal,
        pressureRingY: handleY1Val - 0.028 * S,
        neckBaseY: neckBaseYVal,
        neckLen: neckLenVal,
        headPadW: 0.072 * S,
        headPadH: headPadHVal,
        headPadD: 0.036 * S,
        headCenterY: headCenterYVal,
        topY: topYVal
    });

    const matBody = makeMat('mat_brush_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.20
    });
    const matGrip = makeMat('mat_brush_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matDock = makeMat('mat_brush_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_brush_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkTrim = makeMat('mat_brush_dark', 'metal_hardware', {
        color: '#222730', roughness: 0.38, metalness: 0.32, hdrMetalness: 0.55
    });
    const matBristleWhite = makeMat('mat_brush_bristle_white', 'cloth_accent', {
        color: '#F7FAFC', roughness: 0.74, metalness: 0.0, microKind: 'cloth'
    });
    const matBristleAccent = makeMat('mat_brush_bristle_accent', 'secondary_trim', {
        color: pal.bristleAccent, roughness: 0.64, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_brush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCapGlass = makeMat('mat_brush_cap_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brush_body) matByName.mat_brush_body.color.set(p.body);
        if (matByName.mat_brush_grip) matByName.mat_brush_grip.color.set(p.grip);
        if (matByName.mat_brush_dock) matByName.mat_brush_dock.color.set(p.dock);
        if (matByName.mat_brush_metal) matByName.mat_brush_metal.color.set(p.metal);
        if (matByName.mat_brush_bristle_accent) matByName.mat_brush_bristle_accent.color.set(p.bristleAccent);
        if (matByName.mat_brush_glow) {
            matByName.mat_brush_glow.color.set(g);
            setDayEmissive(matByName.mat_brush_glow, g, 0.35);
            setNightEmissive(matByName.mat_brush_glow, g, 1.45);
        }
    });

    const latheSeg = lodSeg(24, 14);
    const sm = roleProfile.smoothness;
    let dockBaseMesh = null;

    // ---- 1. Optional Magnetic Inductive Charging Dock ----
    if (hasChargingDock) {
        const dockGeo = makeLatheProfile([
            [0, 0],
            [L.rDockBot * 0.92, 0],
            [L.rDockBot, 0.018 * S],
            [L.rDockBot * 0.98, L.dockH * 0.55],
            [L.rDockTop, L.dockH - 0.012 * S],
            [L.rDockTop - 0.016 * S, L.dockH],
            [L.rHandleBot * 1.18, L.dockH],
            [L.rHandleBot * 1.10, L.dockH - 0.030 * S],
            [0, L.dockH - 0.030 * S]
        ], latheSeg);
        dockBaseMesh = markNamedPart(makeMesh('sonic_charging_dock', dockGeo, matDock));
        animGroup.add(dockBaseMesh);

        const dockFootGeo = makeLatheProfile([
            [0, 0], [L.rDockBot * 0.90, 0], [L.rDockBot * 0.92, 0.012 * S], [0, 0.012 * S]
        ], latheSeg);
        const dockFoot = makeMesh('dock_rubber_foot', dockFootGeo, matDarkTrim);
        dockFoot.position.y = -0.004 * S;
        animGroup.add(dockFoot);

        const dockTrimGeo = new THREE.TorusGeometry(L.rDockTop - 0.008 * S, 0.008 * S, 8, latheSeg);
        const dockTrim = makeMesh('dock_metal_trim_ring', dockTrimGeo, matMetal);
        dockTrim.rotation.x = Math.PI * 0.5;
        dockTrim.position.y = L.dockH - 0.005 * S;
        animGroup.add(dockTrim);

        const dockLedGeo = new THREE.TorusGeometry(L.rHandleBot * 1.16, 0.0065 * S, 8, latheSeg);
        const dockLed = markNamedPart(makeMesh('dock_inductive_led_ring', dockLedGeo, matGlow, false));
        dockLed.rotation.x = Math.PI * 0.5;
        dockLed.position.y = L.dockH + 0.002 * S;
        animGroup.add(dockLed);

        // Front Dock Telemetry Plaque (Zero burial via mountOnBounds + mountSurfaceDecal)
        const plaqueHousing = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.22 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, sm), matMetal));
        mountOnBounds(plaqueHousing, dockBaseMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

        const matDockPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('SONIC PRO', 28, 66, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('42,000 VPM  •  QI', 28, 118, w - 160);
            ctx2d.fillStyle = '#263244';
            ctx2d.fillRect(w - 118, 42, 84, 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w - 110, 50, 68, 56);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matDockPlaque, [0.185 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rear USB-C Port Bay & Cord Strain Relief (BACK 3/4 detail)
        const rearUsbBay = makeMesh('dock_rear_usbc_bay', makeRecessedPanel(0.085 * S, 0.042 * S, 0.030 * S, 0.012 * S, 0.018 * S, 0.004 * S), matDarkTrim);
        rearUsbBay.rotation.y = Math.PI;
        rearUsbBay.position.set(0, L.dockH * 0.42, -L.rDockBot + 0.008 * S);
        animGroup.add(rearUsbBay);

        const usbCollar = makeMesh('dock_rear_cord_collar', makeRoundedBox(0.036 * S, 0.022 * S, 0.038 * S, 0.006 * S, 2, sm), matMetal);
        usbCollar.position.set(0, L.dockH * 0.42, -L.rDockBot - 0.010 * S);
        animGroup.add(usbCollar);
    }

    // ---- 2. Main Sculpted Ergonomic Brush Handle ----
    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBot * 0.86, 0],
        [L.rHandleBot, 0.022 * S],
        [L.rHandleMid * 0.96, L.handleH * 0.24],
        [L.rHandleMid, L.handleH * 0.56],
        [L.rHandleMid * 0.94, L.handleH * 0.80],
        [L.rHandleTop, L.handleH - 0.020 * S],
        [L.rHandleTop * 0.82, L.handleH],
        [0, L.handleH]
    ], latheSeg, [1.0, 1.0, 1.08]);
    const handleMesh = markNamedPart(makeMesh('sonic_handle_body', handleGeo, matBody));
    handleMesh.position.y = L.handleY0;
    animGroup.add(handleMesh);

    const botCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBot * 0.82, 0],
        [L.rHandleBot * 0.96, 0.014 * S],
        [L.rHandleBot * 0.98, 0.030 * S],
        [0, 0.030 * S]
    ], latheSeg, [1.0, 1.0, 1.08]);
    const botCap = makeMesh('handle_bottom_metal_cap', botCapGeo, matMetal);
    botCap.position.y = L.handleY0 - 0.002 * S;
    animGroup.add(botCap);

    const botRingGeo = makeLatheProfile([
        [0, 0], [L.rHandleBot * 0.62, 0], [L.rHandleBot * 0.66, 0.008 * S], [0, 0.008 * S]
    ], latheSeg);
    const botRing = makeMesh('handle_bottom_contact_pad', botRingGeo, matDarkTrim);
    botRing.position.y = L.handleY0 - 0.005 * S;
    animGroup.add(botRing);

    // ---- 3. Front Control Bay: Power Button, OLED Display & Mode Rocker (+Z) ----
    const frontZ = L.rHandleMid * 1.08;
    const ctrlCenterY = L.handleY0 + L.handleH * 0.54;
    const frontBezel = markNamedPart(makeMesh('handle_control_bezel', makeRoundedBox(0.088 * S, 0.42 * S, 0.034 * S, 0.022 * S, 3, 2.6), matGrip));
    frontBezel.position.set(0, ctrlCenterY, frontZ - 0.012 * S);
    animGroup.add(frontBezel);

    // Power Button Assembly
    const pwrY = ctrlCenterY + 0.125 * S;
    const pwrRingGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.012 * S], [0.030 * S, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(18, 12));
    const pwrRing = markNamedPart(makeMesh('handle_power_bezel', pwrRingGeo, matMetal));
    pwrRing.rotation.x = Math.PI * 0.5;
    pwrRing.position.set(0, pwrY, frontZ + 0.001 * S);
    animGroup.add(pwrRing);

    const pwrBtn = makeMesh('handle_power_button', makeRoundedBox(0.048 * S, 0.048 * S, 0.018 * S, 0.014 * S, 2, 2.6), matBody);
    pwrBtn.position.set(0, pwrY, frontZ + 0.014 * S);
    animGroup.add(pwrBtn);

    const pwrLed = makeMesh('handle_power_led', new THREE.SphereGeometry(0.008 * S, 10, 8), matGlow, false);
    pwrLed.position.set(0, pwrY, frontZ + 0.022 * S);
    animGroup.add(pwrLed);

    // OLED Telemetry Screen Housing + 512px Decal
    const oledY = ctrlCenterY - 0.020 * S;
    const oledHousing = markNamedPart(makeMesh('handle_oled_housing', makeRecessedPanel(0.068 * S, 0.145 * S, 0.022 * S, 0.008 * S, 0.008 * S, 0.003 * S), matDarkTrim));
    oledHousing.position.set(0, oledY, frontZ + 0.002 * S);
    animGroup.add(oledHousing);

    const matOled = makeCanvasDecal('mat_handle_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLEAN', w * 0.5, 84, w - 36);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('2:00', w * 0.5, 176, w - 36);
        // Mode dots
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i === 0 ? glowHex : '#2E3A4D';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.24 + i * (w * 0.173), 240, 11, 0, Math.PI * 2);
            ctx2d.fill();
        }
        // Battery bar
        ctx2d.strokeStyle = '#6B7D96';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(42, 300, w - 84, 46);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(50, 308, (w - 100) * 0.88, 30);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('94%  SONIC', w * 0.5, 405, w - 36);
    }, {
        width: 256, height: 460, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('handle_oled_screen', oledHousing, matOled, [0.054 * S, 0.125 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Intensity Rocker Button
    const rockerY = ctrlCenterY - 0.135 * S;
    const modeRocker = makeMesh('handle_mode_rocker', makeRoundedBox(0.044 * S, 0.064 * S, 0.018 * S, 0.012 * S, 2, 2.6), matMetal);
    modeRocker.position.set(0, rockerY, frontZ + 0.008 * S);
    animGroup.add(modeRocker);

    // ---- 4. Rear Ergonomic Silicone Grip Inlay & Tactile Ribs (-Z for BACK 3/4 Polish) ----
    const rearZ = -L.rHandleMid * 1.06;
    const rearGripPad = markNamedPart(makeMesh('handle_rear_grip_pad', makeRoundedBox(0.082 * S, 0.44 * S, 0.028 * S, 0.020 * S, 3, 2.5), matGrip));
    rearGripPad.position.set(0, ctrlCenterY - 0.02 * S, rearZ + 0.010 * S);
    animGroup.add(rearGripPad);

    const ribGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const rib = makeMesh(`handle_rear_grip_rib_${i}`, ribGeo, matBody);
        rib.position.set(0, ctrlCenterY - 0.14 * S + i * 0.062 * S, rearZ - 0.003 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 5. Pressure Sensor LED Ring (ring_1_pivot) & Upper Drive Collar ----
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.pressureRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pressureRingGeo = new THREE.TorusGeometry(L.rHandleTop * 1.02, 0.0075 * S, 8, latheSeg);
    const pressureRing = makeMesh('handle_pressure_led_ring', pressureRingGeo, matGlow, false);
    pressureRing.rotation.x = Math.PI * 0.5;
    pressureRing.scale.set(1.0, 1.08, 1.0);
    ringPivot.add(pressureRing);

    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleTop * 0.84, 0],
        [L.rHandleTop * 0.86, 0.018 * S],
        [0.056 * S, 0.036 * S],
        [0, 0.036 * S]
    ], latheSeg, [1.0, 1.0, 1.06]);
    const neckCollar = markNamedPart(makeMesh('handle_upper_collar', neckCollarGeo, matMetal));
    neckCollar.position.y = L.handleY1 - 0.004 * S;
    animGroup.add(neckCollar);

    const driveShaftGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.020 * S, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(14, 10));
    const driveShaft = makeMesh('sonic_motor_drive_shaft', driveShaftGeo, matMetal);
    driveShaft.position.y = L.handleY1 + 0.024 * S;
    animGroup.add(driveShaft);

    // ---- 6. Sonic Transducer / Detachable Brush Head Assembly (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckBaseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 3.0, swayAmpDeg: 3.5, swayHz: 5.0 }
    }));

    // Identification Ring at base of detachable head
    const idRingGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.052 * S, 0.024 * S], [0, 0.024 * S]
    ], latheSeg, [1.0, 1.0, 1.06]);
    const idRing = makeMesh('brush_head_id_ring', idRingGeo, matBristleAccent);
    idRing.position.y = -0.004 * S;
    corePivot.add(idRing);

    // Tapered Ergonomic Neck Stem
    const neckPts = [
        [0, 0.012 * S, 0],
        [0, L.neckLen * 0.35, -0.006 * S],
        [0, L.neckLen * 0.72, -0.010 * S],
        [0, L.neckLen + 0.020 * S, -0.006 * S]
    ];
    const neckRadii = [0.052 * S, 0.036 * S, 0.028 * S, 0.025 * S];
    const neckStem = markNamedPart(makeMesh('brush_neck_stem', makeTaperedTube(neckPts, neckRadii, lodSeg(16, 10), lodSeg(14, 10), {
        profile: 'round', capEnds: true
    }), matBody));
    corePivot.add(neckStem);

    // Sculpted Brush Head Backing Pad
    const headLocalY = L.neckLen + L.headPadH * 0.42;
    const headPad = markNamedPart(makeMesh('brush_head_pad', makeRoundedBox(L.headPadW, L.headPadH, L.headPadD, 0.016 * S, 3, 2.55, 0.82), matBody));
    headPad.position.set(0, headLocalY, -0.006 * S);
    corePivot.add(headPad);

    // Rear Silicone Tongue Cleaner Ribs (-Z of Brush Head)
    const tongueRibGeo = makeRoundedBox(L.headPadW * 0.62, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const tRib = makeMesh(`brush_tongue_rib_${i}`, tongueRibGeo, matGrip);
        tRib.position.set(0, headLocalY - 0.048 * S + i * 0.030 * S, -0.006 * S - L.headPadD * 0.5 - 0.001 * S);
        corePivot.add(tRib);
    }
    tongueRibGeo.dispose();

    // Multi-Zone Sculpted W-Contour Bristle Clusters (+Z of Brush Head)
    const bristleBaseZ = -0.006 * S + L.headPadD * 0.5 - 0.006 * S;
    const rowCount = 7;
    for (let i = 0; i < rowCount; i++) {
        const u = i / (rowCount - 1);
        const yOff = (u - 0.5) * (L.headPadH * 0.72);
        const widthFactor = 1.0 - 0.30 * Math.pow((u - 0.45) * 1.6, 2);
        const wContour = 0.056 * S + 0.012 * S * Math.cos(u * Math.PI * 2.0);
        const isAccentRow = i === 2 || i === 4 || i === rowCount - 1;
        const tuftW = L.headPadW * 0.72 * widthFactor;
        const tuftH = 0.018 * S;
        const tuftGeo = makeRoundedBox(tuftW, tuftH, wContour, 0.0045 * S, 2, 2.3);
        const tuft = makeMesh(`brush_bristle_row_${i}`, tuftGeo, isAccentRow ? matBristleAccent : matBristleWhite);
        tuft.position.set(0, headLocalY + yOff, bristleBaseZ + wContour * 0.5);
        corePivot.add(tuft);
    }

    // Power-Tip Angled Crown Tuft & Lower Bristle Collar Guard
    const tipTuft = makeMesh('brush_bristle_power_tip', makeRoundedBox(L.headPadW * 0.46, 0.022 * S, 0.068 * S, 0.005 * S, 2, 2.3), matBristleAccent);
    tipTuft.position.set(0, headLocalY + L.headPadH * 0.42, bristleBaseZ + 0.032 * S);
    tipTuft.rotation.x = -0.18;
    corePivot.add(tipTuft);

    const bristleGuard = makeMesh('brush_bristle_base_guard', makeRoundedBox(L.headPadW * 0.78, L.headPadH * 0.80, 0.012 * S, 0.005 * S, 2, 2.4), matGrip);
    bristleGuard.position.set(0, headLocalY, bristleBaseZ + 0.004 * S);
    corePivot.add(bristleGuard);

    // ---- 7. Optional Frosted Hygienic Travel Cap ----
    if (hasTravelCap) {
        const capH = L.neckLen + L.headPadH + 0.065 * S;
        const rCapBase = 0.072 * S;
        const rCapTop = 0.062 * S;
        const capGeo = makeLatheProfile([
            [0, 0],
            [rCapBase, 0],
            [rCapBase * 1.04, capH * 0.55],
            [rCapTop, capH - 0.028 * S],
            [rCapTop * 0.72, capH],
            [0, capH]
        ], latheSeg, [0.95, 1.0, 1.32]);
        const capShell = markNamedPart(makeMesh('brush_travel_cap_shell', capGeo, matCapGlass, false));
        capShell.position.set(0, L.neckBaseY - 0.010 * S, 0.016 * S);
        animGroup.add(capShell);

        const capCollarGeo = new THREE.TorusGeometry(rCapBase * 0.99, 0.008 * S, 8, latheSeg);
        const capCollar = makeMesh('brush_travel_cap_collar', capCollarGeo, matMetal);
        capCollar.rotation.x = Math.PI * 0.5;
        capCollar.scale.set(0.95, 1.32, 1.0);
        capCollar.position.set(0, L.neckBaseY - 0.008 * S, 0.016 * S);
        animGroup.add(capCollar);

        const capTopRingGeo = new THREE.TorusGeometry(rCapTop * 0.58, 0.006 * S, 8, lodSeg(18, 12));
        const capTopRing = makeMesh('brush_travel_cap_top_ring', capTopRingGeo, matMetal);
        capTopRing.rotation.x = Math.PI * 0.5;
        capTopRing.scale.set(0.95, 1.25, 1.0);
        capTopRing.position.set(0, L.neckBaseY - 0.010 * S + capH - 0.003 * S, 0.016 * S);
        animGroup.add(capTopRing);

        const capVentBar = makeMesh('brush_travel_cap_vent_bar', makeRoundedBox(0.056 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.4), matDarkTrim);
        capVentBar.position.set(0, L.neckBaseY - 0.010 * S + capH + 0.001 * S, 0.016 * S);
        animGroup.add(capVentBar);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(handleMesh, { name: 'col_sonic_handle', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_sonic_head', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (dockBaseMesh) {
        addAutoCollider(dockBaseMesh, { name: 'col_sonic_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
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