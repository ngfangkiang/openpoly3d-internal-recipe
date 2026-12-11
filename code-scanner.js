// Asset: code_scanner | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Handheld Barcode & QR Code Scanner with Charging Dock & Laser Scan Fan
export const meta = {
    id: 'code_scanner',
    name: 'Handheld Code Scanner',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'table', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'barcode_scanner', 'retail_pos'],
    sceneTags: ['ecommerce', 'retail', 'pos', 'scanner', 'barcode', 'qr', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_white', options: ['studio_white', 'industrial_yellow', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.04 },
        hasDock: { type: 'boolean', group: 'structure', default: true },
        hasScanBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio White Docked', values: { colorway: 'studio_white', accentColor: '', headLength: 0.42, hasDock: true, hasScanBeam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Handheld Unit', values: { colorway: 'stealth_slate', accentColor: '', headLength: 0.34, hasDock: false, hasScanBeam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Industrial Warehouse Pro', values: { colorway: 'industrial_yellow', accentColor: '', headLength: 0.50, hasDock: true, hasScanBeam: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Laser Active', values: { colorway: 'stealth_slate', accentColor: '#00E5FF', headLength: 0.42, hasDock: true, hasScanBeam: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Standby Docked Scanner', values: { colorway: 'industrial_yellow', accentColor: '#FF3B6B', headLength: 0.46, hasDock: true, hasScanBeam: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pos_payment_terminal', 'shipping_label_printer', 'smart_parcel_scale', 'inventory_tablet_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_white', 'industrial_yellow', 'stealth_slate'], 'studio_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headLength = clamp(options.headLength, 0.34, 0.50, 0.42);
    const hasDock = options.hasDock !== undefined ? Boolean(options.hasDock) : true;
    const hasScanBeam = options.hasScanBeam !== undefined ? Boolean(options.hasScanBeam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headLength, hasDock, hasScanBeam, nightMode, scale: S });

    const PALETTES = {
        studio_white: { body: '#EEF2F6', grip: '#2B313B', metal: '#B8C4D0', trigger: '#2F6FD6', glow: '#FF3B6B' },
        industrial_yellow: { body: '#F2B830', grip: '#252930', metal: '#9AA6B4', trigger: '#D94B2B', glow: '#FF5A1F' },
        stealth_slate: { body: '#3B4452', grip: '#1D222A', metal: '#C4CED9', trigger: '#00B8D4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasDock ? 0.135 * S : 0;
    const L = strictLayout({
        S,
        dockW: 0.54 * S,
        dockH,
        dockD: 0.52 * S,
        baseY: hasDock ? 0.115 * S : 0.02 * S,
        handleH: 0.44 * S,
        headLen: headLength * S,
        headW: 0.27 * S,
        headH: 0.23 * S,
        headY: (hasDock ? 0.115 * S : 0.02 * S) + 0.51 * S,
        headRearZ: -headLength * 0.40 * S,
        headFrontZ: headLength * 0.60 * S,
        rBolt: 0.013 * S,
        rLens: 0.036 * S,
        rPin: 0.009 * S,
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_scanner_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matGrip = makeMat('mat_scanner_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matDark = makeMat('mat_scanner_chamber', 'secondary_trim', {
        color: '#171B22', roughness: 0.80, metalness: 0.08
    });
    const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrigger = makeMat('mat_scanner_trigger', 'cloth_accent', {
        color: pal.trigger, roughness: 0.44, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matEmissive = makeMat('mat_scanner_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeam = makeMat('mat_scanner_beam', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.38 : 0.22, depthWrite: false, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
        if (matByName.mat_scanner_grip) matByName.mat_scanner_grip.color.set(p.grip);
        if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
        if (matByName.mat_scanner_trigger) matByName.mat_scanner_trigger.color.set(p.trigger);
        if (matByName.mat_scanner_emissive) {
            matByName.mat_scanner_emissive.color.set(g);
            setDayEmissive(matByName.mat_scanner_emissive, g, 0.45);
            setNightEmissive(matByName.mat_scanner_emissive, g, 1.55);
        }
        if (matByName.mat_scanner_beam) {
            matByName.mat_scanner_beam.color.set(g);
            matByName.mat_scanner_beam.opacity = applied.nightMode ? 0.38 : 0.22;
            setDayEmissive(matByName.mat_scanner_beam, g, 0.55);
            setNightEmissive(matByName.mat_scanner_beam, g, 1.45);
        }
    });

    // ---- 1. Optional Charging Cradle / Pedestal ----
    if (hasDock) {
        const dockBase = markNamedPart(makeMesh('scanner_dock_base', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, 2.6, 0.92), matGrip));
        dockBase.position.set(0, L.dockH * 0.5 + 0.012 * S, -0.02 * S);
        animGroup.add(dockBase);

        const dockTrim = makeMesh('scanner_dock_trim', makeRoundedBox(L.dockW * 0.90, 0.026 * S, L.dockD * 0.88, 0.012 * S, 2, 2.5), matBody);
        dockTrim.position.set(0, L.dockH + 0.008 * S, -0.02 * S);
        animGroup.add(dockTrim);

        const dockPocket = makeMesh('scanner_dock_pocket', makeRecessedPanel(0.24 * S, 0.044 * S, 0.24 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matDark);
        dockPocket.position.set(0, L.dockH + 0.014 * S, -0.04 * S);
        animGroup.add(dockPocket);

        const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.022 * S], [L.rPin * 0.65, 0.028 * S], [0, 0.028 * S]], 10);
        for (const ix of [-1, 0, 1]) {
            const pin = makeMesh(`scanner_dock_pin_${ix + 2}`, pinGeo, matMetal);
            pin.position.set(ix * 0.028 * S, L.dockH - 0.004 * S, -0.04 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        const footGeo = makeRoundedBox(0.09 * S, 0.022 * S, 0.09 * S, 0.008 * S, 2, L.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`scanner_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.37), 0.011 * S, -0.02 * S + sz * (L.dockD * 0.35));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockLed = makeMesh('scanner_dock_led', makeRoundedBox(0.14 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4), matEmissive, false);
        dockLed.position.set(0, L.dockH + 0.016 * S, L.dockD * 0.36);
        animGroup.add(dockLed);

        const plaqueHousing = markNamedPart(makeMesh('scanner_dock_plaque_bezel', makeRoundedBox(0.28 * S, 0.076 * S, 0.036 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matDockDecal = makeCanvasDecal('mat_scanner_dock_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            const bars = [14, 6, 10, 4, 16, 6, 8, 12, 4, 14, 8, 6];
            let bx = 28;
            ctx2d.fillStyle = '#FFFFFF';
            for (let i = 0; i < bars.length; i++) {
                ctx2d.fillRect(bx, 30, bars[i], h - 60);
                bx += bars[i] + 7;
            }
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('SCAN-PRO X1', 228, 72, 256);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('USB-C // READY', 228, 114, 256);
        }, { width: 512, height: 150, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
        mountSurfaceDecal('scanner_dock_plaque_face', plaqueHousing, matDockDecal, [0.24 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPort = makeMesh('scanner_dock_usbc_bay', makeRecessedPanel(0.11 * S, 0.052 * S, 0.028 * S, 0.012 * S, 0.016 * S, 0.005 * S), matDark);
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.dockH * 0.45 + 0.012 * S, -0.02 * S - L.dockD * 0.5 + 0.006 * S);
        animGroup.add(rearPort);

        const usbCollar = makeMesh('scanner_dock_usbc_collar', makeRoundedBox(0.052 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal);
        usbCollar.position.set(0, L.dockH * 0.45 + 0.012 * S, -0.02 * S - L.dockD * 0.5 - 0.004 * S);
        animGroup.add(usbCollar);
    }

    // ---- 2. Main Scanner Pivot & Ergonomic Handle ----
    const scannerPivot = markNamedPart(mountPivotAtLocal('scanner_pivot', animGroup, [0, L.baseY, -0.04 * S], {
        role: 'scanner_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 22] }
    }));
    const scannerHost = makeOffsetGroup(scannerPivot, 'scanner_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const heelCap = markNamedPart(makeMesh('scanner_handle_heel', makeRoundedBox(0.155 * S, 0.052 * S, 0.165 * S, 0.020 * S, 3, 2.5), matGrip));
    heelCap.position.set(0, 0.022 * S, 0);
    scannerHost.add(heelCap);

    const handlePath = [
        [0, 0.03 * S, 0],
        [0, 0.16 * S, 0.018 * S],
        [0, 0.30 * S, 0.036 * S],
        [0, 0.44 * S, 0.048 * S]
    ];
    const handleStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.074 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.068 * S },
        { t: 0.72, profile: 'circle', scaleX: 0.066 * S, scaleY: 0.074 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.078 * S, scaleY: 0.088 * S }
    ];
    const handleCore = markNamedPart(makeMesh('scanner_handle_core', makeLoftSurface(handlePath, handleStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), matBody));
    scannerHost.add(handleCore);

    const gripBackPad = makeMesh('scanner_grip_back_pad', makeRoundedBox(0.115 * S, 0.28 * S, 0.052 * S, 0.020 * S, 3, 2.5), matGrip);
    gripBackPad.position.set(0, 0.22 * S, -0.022 * S);
    gripBackPad.rotation.x = 0.11;
    scannerHost.add(gripBackPad);

    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`scanner_grip_rib_${i + 1}`, makeRoundedBox(0.092 * S, 0.016 * S, 0.020 * S, 0.006 * S, 2, 2.4), matMetal);
        rib.position.set(0, (0.14 + i * 0.062) * S, -0.044 * S + i * 0.007 * S);
        scannerHost.add(rib);
    }

    const lanyardLoop = makeMesh('scanner_lanyard_loop', makeTaperedTube([
        [-0.028 * S, 0.018 * S, -0.068 * S],
        [-0.032 * S, 0.004 * S, -0.105 * S],
        [0, -0.002 * S, -0.118 * S],
        [0.032 * S, 0.004 * S, -0.105 * S],
        [0.028 * S, 0.018 * S, -0.068 * S]
    ], 0.009 * S, 12, 8), matMetal);
    scannerHost.add(lanyardLoop);

    const neckCollar = makeMesh('scanner_neck_collar', makeRoundedBox(0.185 * S, 0.056 * S, 0.195 * S, 0.020 * S, 2, 2.5), matMetal);
    neckCollar.position.set(0, 0.42 * S, 0.048 * S);
    scannerHost.add(neckCollar);

    // ---- 3. Articulated Prismatic Trigger ----
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', scannerHost, [0, 0.345 * S, 0.104 * S], {
        role: 'trigger_pull', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'], limitsMeters: { z: [-0.024 * S, 0] }
    }));
    const triggerBtn = makeMesh('scanner_trigger_button', makeRoundedBox(0.064 * S, 0.108 * S, 0.052 * S, 0.016 * S, 3, 2.5), matTrigger);
    triggerBtn.rotation.x = -0.14;
    triggerPivot.add(triggerBtn);

    // ---- 4. Sculpted Optical Scanner Head ----
    const headLocalY = L.headY - L.baseY;
    const headPath = [
        [0, headLocalY - 0.012 * S, L.headRearZ + 0.04 * S],
        [0, headLocalY + 0.004 * S, 0.02 * S],
        [0, headLocalY + 0.012 * S, L.headFrontZ - 0.07 * S],
        [0, headLocalY + 0.008 * S, L.headFrontZ]
    ];
    const headStations = [
        { t: 0.0, profile: 'rect', scaleX: L.headW * 0.36, scaleY: L.headH * 0.36 },
        { t: 0.38, profile: 'rect', scaleX: L.headW * 0.46, scaleY: L.headH * 0.45 },
        { t: 0.78, profile: 'rect', scaleX: L.headW * 0.50, scaleY: L.headH * 0.50 },
        { t: 1.0, profile: 'rect', scaleX: L.headW * 0.48, scaleY: L.headH * 0.48 }
    ];
    const headShell = markNamedPart(makeMesh('scanner_head_shell', makeLoftSurface(headPath, headStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matBody));
    scannerHost.add(headShell);

    const frontHood = markNamedPart(makeMesh('scanner_optical_hood', makeRecessedPanel(
        L.headW * 1.04, L.headH * 1.04, 0.095 * S, 0.032 * S, 0.056 * S, 0.016 * S
    ), matGrip));
    frontHood.position.set(0, headLocalY + 0.008 * S, L.headFrontZ + 0.022 * S);
    scannerHost.add(frontHood);

    const chamberBack = makeMesh('scanner_optical_chamber', makeRoundedBox(L.headW * 0.72, L.headH * 0.68, 0.024 * S, 0.008 * S, 2, 2.4), matDark);
    chamberBack.position.set(0, headLocalY + 0.008 * S, L.headFrontZ + 0.010 * S);
    scannerHost.add(chamberBack);

    const lensBarrelGeo = makeLatheProfile([
        [0, 0], [L.rLens, 0], [L.rLens, 0.022 * S], [L.rLens * 0.74, 0.028 * S], [0, 0.028 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const lens = makeMesh(`scanner_optic_lens_${sx > 0 ? 'l' : 'r'}`, lensBarrelGeo, matMetal);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(sx * 0.052 * S, headLocalY + 0.008 * S, L.headFrontZ + 0.018 * S);
        scannerHost.add(lens);
    }
    lensBarrelGeo.dispose();

    const opticGlass = markNamedPart(makeMesh('scanner_optic_glass', makeRoundedBox(L.headW * 0.74, L.headH * 0.68, 0.014 * S, 0.005 * S, 2, 2.5), matGlass, false));
    opticGlass.position.set(0, headLocalY + 0.008 * S, L.headFrontZ + 0.056 * S);
    scannerHost.add(opticGlass);

    // Top telemetry screen + status LEDs (top_down polish)
    const topScreenHousing = markNamedPart(makeMesh('scanner_top_display_bezel', makeRoundedBox(0.165 * S, 0.026 * S, 0.145 * S, 0.008 * S, 2, 2.5), matGrip));
    topScreenHousing.position.set(0, headLocalY + L.headH * 0.49 + 0.008 * S, 0.04 * S);
    scannerHost.add(topScreenHousing);

    const matTopScreen = makeCanvasDecal('mat_scanner_top_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        const qr = [
            [1, 1, 1, 0, 1, 0, 1],
            [1, 0, 1, 1, 0, 1, 0],
            [1, 1, 1, 0, 1, 1, 1],
            [0, 1, 0, 1, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1]
        ];
        for (let r = 0; r < qr.length; r++) {
            for (let c = 0; c < qr[r].length; c++) {
                if (qr[r][c]) ctx2d.fillRect(46 + c * 22, 42 + r * 22, 18, 18);
            }
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('OK 99%', 232, 92, 236);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('2D QR/BAR', 232, 142, 236);
    }, { width: 512, height: 220, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('scanner_top_display_face', topScreenHousing, matTopScreen, [0.140 * S, 0.118 * S], { face: '+y', surfaceOffset: 0.0045 * S, parent: scannerHost });

    const topLedBar = makeMesh('scanner_top_led_bar', makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4), matEmissive, false);
    topLedBar.position.set(0, headLocalY + L.headH * 0.49 + 0.010 * S, L.headFrontZ - 0.042 * S);
    scannerHost.add(topLedBar);

    // Side speaker vents & chunky hardware bolts
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.013 * S], [0, 0.013 * S]
    ], 8), 0.14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const vent = makeMesh(`scanner_side_vent_${tag}`, makeRecessedPanel(
            0.024 * S, 0.062 * S, 0.115 * S, 0.011 * S, 0.012 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }
        ), matGrip);
        vent.position.set(sx * (L.headW * 0.47), headLocalY + 0.002 * S, 0.03 * S);
        scannerHost.add(vent);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`scanner_cheek_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sx * (L.headW * 0.48), headLocalY + 0.056 * S, 0.03 * S + sz * 0.072 * S);
            scannerHost.add(bolt);
        }
    }
    boltGeo.dispose();

    // Rear head cap & status pip (back_34 polish)
    const rearCap = markNamedPart(makeMesh('scanner_rear_cap', makeRoundedBox(L.headW * 0.74, L.headH * 0.72, 0.054 * S, 0.022 * S, 3, 2.5), matGrip));
    rearCap.position.set(0, headLocalY - 0.010 * S, L.headRearZ + 0.024 * S);
    scannerHost.add(rearCap);

    const rearPip = makeMesh('scanner_rear_status_pip', makeRoundedBox(0.062 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4), matEmissive, false);
    rearPip.position.set(0, headLocalY + 0.024 * S, L.headRearZ - 0.002 * S);
    scannerHost.add(rearPip);

    // ---- 5. Energy Core Pivot & Optional Laser Scan Fan ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', scannerHost, [0, headLocalY + 0.008 * S, L.headFrontZ + 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 1.5 }
    }));
    const emitterDiode = makeMesh('scanner_laser_diode', makeRoundedBox(0.034 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4), matEmissive, false);
    corePivot.add(emitterDiode);

    if (hasScanBeam) {
        const fanGeo = makeBeveledExtrude([
            [-0.036 * S, 0.022 * S],
            [0.036 * S, 0.022 * S],
            [0.185 * S, 0.285 * S],
            [-0.185 * S, 0.285 * S]
        ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S });
        const scanFan = markNamedPart(makeMesh('scanner_laser_fan', fanGeo, matBeam, false));
        scanFan.rotation.x = Math.PI * 0.5;
        scanFan.userData.allowFloat = true;
        corePivot.add(scanFan);

        const scanLine = makeMesh('scanner_laser_reticle', makeRoundedBox(0.36 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matEmissive, false);
        scanLine.position.set(0, 0, 0.285 * S);
        scanLine.userData.allowFloat = true;
        corePivot.add(scanLine);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.headY + L.headH * 0.5 + 0.14 * S, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', scannerHost, [0, headLocalY + 0.008 * S, L.headFrontZ + 0.068 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_scanner_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}