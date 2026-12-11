// Asset: barcode_scanner | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'barcode_scanner',
    name: 'Wireless Handheld Barcode Scanner',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_scanner', 'retail_pos'],
    sceneTags: ['barcode_scanner', 'pos', 'retail', 'warehouse', 'electronics', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retail_matte', options: ['retail_matte', 'warehouse_hazard', 'clinical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.03 },
        hasCradle: { type: 'boolean', group: 'structure', default: true },
        hasScanBeam: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retail Docked Scanner', values: { colorway: 'retail_matte', accentColor: '', headLength: 0.44, hasCradle: true, hasScanBeam: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinical Handheld', values: { colorway: 'clinical_white', accentColor: '', headLength: 0.36, hasCradle: false, hasScanBeam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Warehouse Dock', values: { colorway: 'warehouse_hazard', accentColor: '', headLength: 0.54, hasCradle: true, hasScanBeam: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Active Laser Night Scan', values: { colorway: 'retail_matte', accentColor: '#FF3B6B', headLength: 0.44, hasCradle: true, hasScanBeam: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cordless Field Scanner', values: { colorway: 'warehouse_hazard', accentColor: '#00E5FF', headLength: 0.48, hasCradle: false, hasScanBeam: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pos_cash_register', 'thermal_receipt_printer', 'card_payment_terminal', 'shipping_label_scale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retail_matte', 'warehouse_hazard', 'clinical_white'], 'retail_matte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headLength = clamp(options.headLength, 0.36, 0.54, 0.44);
    const hasCradle = options.hasCradle !== undefined ? Boolean(options.hasCradle) : true;
    const hasScanBeam = Boolean(options.hasScanBeam);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headLength, hasCradle, hasScanBeam, nightMode, scale: S });

    const PALETTES = {
        retail_matte: { body: '#2E3540', bumper: '#1C2026', grip: '#242932', metal: '#B8C4D0', trigger: '#2F6FD6', cradle: '#262C36', glow: '#FF3B6B' },
        warehouse_hazard: { body: '#E6A82E', bumper: '#242830', grip: '#1D2026', metal: '#9AA6B4', trigger: '#C93B4B', cradle: '#2C313A', glow: '#00E5FF' },
        clinical_white: { body: '#EDF2F7', bumper: '#7A8696', grip: '#5C6776', metal: '#C6D1DC', trigger: '#3B8C5A', cradle: '#D8E0E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.retail_matte;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cradleH = 0.14 * S;
    const headLenScaled = headLength * S;
    const L = strictLayout({
        S,
        hasCradle,
        hasScanBeam,
        cradleW: 0.52 * S,
        cradleH,
        cradleD: 0.62 * S,
        scannerBaseY: hasCradle ? (cradleH + 0.028 * S) : 0.0,
        heelW: 0.18 * S,
        heelH: 0.095 * S,
        heelD: 0.22 * S,
        gripMidY: 0.34 * S,
        gripMidZ: 0.01 * S,
        headLen: headLenScaled,
        headCenterY: 0.72 * S,
        headRearZ: -headLenScaled * 0.46,
        headFrontZ: headLenScaled * 0.54,
        rearW: 0.19 * S,
        rearH: 0.16 * S,
        midW: 0.23 * S,
        midH: 0.19 * S,
        frontW: 0.27 * S,
        frontH: 0.22 * S,
        headTopY: (hasCradle ? (cradleH + 0.028 * S) : 0.0) + 0.84 * S,
        rPin: 0.010 * S,
        rLens: 0.032 * S,
        rBolt: 0.011 * S,
        rCable: 0.018 * S
    });

    const makeSuperRect = (rx, ry, n = 16, p = 3.2, cw = false) => {
        const pts = [];
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 * (cw ? -1 : 1);
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            pts.push([
                Math.sign(ca) * Math.pow(Math.abs(ca), 2 / p) * rx,
                Math.sign(sa) * Math.pow(Math.abs(sa), 2 / p) * ry
            ]);
        }
        return pts;
    };

    const sHeadRear = makeSuperRect(L.rearW * 0.5, L.rearH * 0.5, 16, 3.0);
    const sHeadMid = makeSuperRect(L.midW * 0.5, L.midH * 0.5, 16, 3.2);
    const sHeadFront = makeSuperRect(L.frontW * 0.5, L.frontH * 0.5, 16, 3.4);

    const matBody = makeMat('mat_scanner_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.65,
        weathering: roleProfile.weatheringPreset
    });
    const matBumper = makeMat('mat_scanner_bumper', 'secondary_trim', {
        color: pal.bumper, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_scanner_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCradle = makeMat('mat_cradle_base', 'secondary_trim', {
        color: pal.cradle, roughness: 0.82, metalness: 0.05, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_scanner_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrigger = makeMat('mat_scanner_trigger', 'cloth_accent', {
        color: pal.trigger, roughness: 0.40, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_scanner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBeam = makeMat('mat_scanner_beam', 'glass_clear', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.28 : 0.18,
        depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.75 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        const bars = [12, 6, 18, 8, 6, 14, 10, 6, 16, 8, 12, 6];
        let bx = 34;
        for (let i = 0; i < bars.length; i++) {
            ctx2d.fillRect(bx, 32, bars[i], h - 64);
            bx += bars[i] + 8;
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SCAN-X9 PRO', 260, 74, w - 284);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('2D LASER · BT5', 260, 118, w - 284);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_scanner_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3A4E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(36, 36, 110, 32);
        ctx2d.fillStyle = '#0D131C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('READY', 50, 60, 90);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.fillRect(w - 110, 38, 68, 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('978-0201', 36, 136, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 168, w - 72, 16);
        ctx2d.fillStyle = '#9BB0C4';
        ctx2d.font = '26px monospace';
        ctx2d.fillText('SKU OK · 98%', 36, 224, w - 72);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retail_matte;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
        if (matByName.mat_scanner_bumper) matByName.mat_scanner_bumper.color.set(p.bumper);
        if (matByName.mat_scanner_grip) matByName.mat_scanner_grip.color.set(p.grip);
        if (matByName.mat_cradle_base) matByName.mat_cradle_base.color.set(p.cradle);
        if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
        if (matByName.mat_scanner_trigger) matByName.mat_scanner_trigger.color.set(p.trigger);
        if (matByName.mat_scanner_glow) {
            matByName.mat_scanner_glow.color.set(g);
            setDayEmissive(matByName.mat_scanner_glow, g, 0.35);
            setNightEmissive(matByName.mat_scanner_glow, g, 1.45);
        }
        if (matByName.mat_scanner_beam) {
            matByName.mat_scanner_beam.color.set(g);
            setDayEmissive(matByName.mat_scanner_beam, g, 0.25);
            setNightEmissive(matByName.mat_scanner_beam, g, 0.75);
        }
    });

    // ---- Charging Cradle / Desktop Pedestal (Optional Structure) ----
    let cradleGroup = null;
    if (L.hasCradle) {
        cradleGroup = markNamedPart(makeGroup('charging_cradle_group'));
        animGroup.add(cradleGroup);

        const cradleBase = markNamedPart(makeMesh(
            'cradle_base_plinth',
            makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.042 * S, 3, 2.55, 0.92),
            matCradle
        ));
        cradleBase.position.set(0, L.cradleH * 0.5 + 0.014 * S, -0.02 * S);
        cradleGroup.add(cradleBase);

        const footGeo = makeRoundedBox(0.09 * S, 0.026 * S, 0.09 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBumper);
                foot.position.set(sx * (L.cradleW * 0.36), 0.013 * S, -0.02 * S + sz * (L.cradleD * 0.36));
                cradleGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleTrim = makeMesh(
            'cradle_accent_collar',
            makeRoundedBox(L.cradleW * 0.88, 0.026 * S, L.cradleD * 0.88, 0.018 * S, 2, 2.5),
            matMetal
        );
        cradleTrim.position.set(0, L.cradleH + 0.018 * S, -0.02 * S);
        cradleGroup.add(cradleTrim);

        const cradlePocket = markNamedPart(makeMesh(
            'cradle_dock_well',
            makeRecessedPanel(0.24 * S, 0.08 * S, 0.28 * S, 0.028 * S, 0.048 * S, 0.008 * S, { upAxis: '+y' }),
            matBumper
        ));
        cradlePocket.position.set(0, L.cradleH + 0.044 * S, -0.04 * S);
        cradleGroup.add(cradlePocket);

        const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.024 * S], [L.rPin * 0.6, 0.032 * S], [0, 0.032 * S]], 10);
        for (const [i, px] of [-0.038 * S, 0, 0.038 * S].entries()) {
            const pin = makeMesh(`cradle_pogo_pin_${i + 1}`, pinGeo, matBrass);
            pin.position.set(px, L.cradleH + 0.024 * S, -0.04 * S);
            cradleGroup.add(pin);
        }
        pinGeo.dispose();

        const cradleBackArm = markNamedPart(makeMesh(
            'cradle_back_support_arm',
            makeTaperedTube(
                [[0, L.cradleH + 0.01 * S, -0.22 * S], [0, L.cradleH + 0.14 * S, -0.21 * S], [0, L.cradleH + 0.28 * S, -0.145 * S]],
                [0.056 * S, 0.048 * S, 0.042 * S],
                14, 12,
                { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] }
            ),
            matBody
        ));
        cradleGroup.add(cradleBackArm);

        const cradlePad = makeMesh(
            'cradle_back_cushion',
            makeRoundedBox(0.14 * S, 0.09 * S, 0.036 * S, 0.012 * S, 2, 2.4),
            matBumper
        );
        cradlePad.position.set(0, L.cradleH + 0.275 * S, -0.125 * S);
        cradleGroup.add(cradlePad);

        const plaqueHousing = markNamedPart(makeMesh(
            'cradle_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueHousing, cradleBase, '+z', 0.012 * S, [0, 0, 0], cradleGroup);
        mountSurfaceDecal('cradle_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: cradleGroup
        });

        const dockLed = makeMesh(
            'cradle_charge_led',
            makeRoundedBox(0.12 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4),
            matGlow, false
        );
        dockLed.position.set(0, L.cradleH + 0.028 * S, L.cradleD * 0.41);
        cradleGroup.add(dockLed);

        const usbCollar = makeMesh(
            'cradle_usb_port_collar',
            makeRoundedBox(0.08 * S, 0.046 * S, 0.042 * S, 0.010 * S, 2, 2.4),
            matMetal
        );
        usbCollar.position.set(0, L.cradleH * 0.48 + 0.014 * S, -0.02 * S - L.cradleD * 0.48);
        cradleGroup.add(usbCollar);

        const cordMesh = markNamedPart(makeMesh(
            'cradle_usb_power_cord',
            makeTaperedTube(
                [
                    [0, L.cradleH * 0.48 + 0.014 * S, -0.02 * S - L.cradleD * 0.48],
                    [0, L.cradleH * 0.36 + 0.014 * S, -0.02 * S - L.cradleD * 0.56],
                    [0.08 * S, 0.026 * S, -0.02 * S - L.cradleD * 0.60],
                    [0.18 * S, 0.024 * S, -0.02 * S - L.cradleD * 0.54]
                ],
                [L.rCable * 1.25, L.rCable, L.rCable, L.rCable * 0.9],
                16, 10, { capEnds: true }
            ),
            matBumper
        ));
        cradleGroup.add(cordMesh);
    }

    // ---- Handheld Barcode Scanner Body (Zeroed Rest Pose Pivot) ----
    const scannerPivot = markNamedPart(mountPivotAtLocal('scanner_pivot', animGroup, [0, L.scannerBaseY, 0], {
        role: 'scanner_body', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 25], y: [-30, 30] }
    }));

    const heelCap = markNamedPart(makeMesh(
        'scanner_heel_base',
        makeRoundedBox(L.heelW, L.heelH, L.heelD, 0.028 * S, 3, 2.55, 0.94),
        matBumper
    ));
    heelCap.position.set(0, L.heelH * 0.5, -0.04 * S);
    scannerPivot.add(heelCap);

    const lanyardLoop = makeMesh(
        'scanner_lanyard_ring',
        makeTaperedTube(
            [[-0.032 * S, 0.042 * S, -0.14 * S], [0, 0.036 * S, -0.175 * S], [0.032 * S, 0.042 * S, -0.14 * S]],
            0.011 * S, 10, 8, { capEnds: true }
        ),
        matMetal
    );
    scannerPivot.add(lanyardLoop);

    const gripPath = [
        [0, 0.07 * S, -0.04 * S],
        [0, 0.24 * S, -0.015 * S],
        [0, 0.42 * S, 0.025 * S],
        [0, 0.60 * S, 0.045 * S]
    ];
    const gripMesh = markNamedPart(makeMesh(
        'scanner_ergonomic_grip',
        makeLoftSurface(gripPath, [
            { t: 0.0, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.088 * S },
            { t: 0.35, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.078 * S },
            { t: 0.72, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.082 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.094 * S }
        ], { tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }),
        matBody
    ));
    scannerPivot.add(gripMesh);

    const gripSpine = makeMesh(
        'scanner_grip_rubber_spine',
        makeTaperedTube(
            [[0, 0.10 * S, -0.105 * S], [0, 0.26 * S, -0.078 * S], [0, 0.44 * S, -0.042 * S], [0, 0.56 * S, -0.025 * S]],
            [0.038 * S, 0.042 * S, 0.040 * S, 0.034 * S],
            14, 10, { profile: 'strap', aspect: 0.55, widthHint: [1, 0, 0] }
        ),
        matGrip
    );
    scannerPivot.add(gripSpine);

    const ribGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.076 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const [ri, ry] of [0.20 * S, 0.27 * S, 0.34 * S, 0.41 * S].entries()) {
            const rz = -0.015 * S + ri * 0.012 * S;
            const rib = makeMesh(`scanner_grip_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matGrip);
            rib.position.set(sx * 0.063 * S, ry, rz);
            scannerPivot.add(rib);
        }
    }
    ribGeo.dispose();

    const neckCollar = makeMesh(
        'scanner_neck_collar',
        makeRoundedBox(0.175 * S, 0.085 * S, 0.21 * S, 0.026 * S, 2, 2.5),
        matBumper
    );
    neckCollar.position.set(0, 0.595 * S, 0.04 * S);
    scannerPivot.add(neckCollar);

    // ---- Articulated Trigger (Zeroed Rest Pose Pivot) ----
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', scannerPivot, [0, 0.52 * S, 0.095 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    }));
    const triggerBtn = markNamedPart(makeMesh(
        'scanner_trigger_button',
        makeRoundedBox(0.058 * S, 0.118 * S, 0.052 * S, 0.018 * S, 2, 2.5),
        matTrigger
    ));
    triggerBtn.position.set(0, -0.048 * S, 0.018 * S);
    triggerBtn.rotation.x = 0.22;
    triggerPivot.add(triggerBtn);

    const triggerGuard = makeMesh(
        'scanner_trigger_collar',
        makeRoundedBox(0.084 * S, 0.145 * S, 0.044 * S, 0.014 * S, 2, 2.4),
        matBumper
    );
    triggerGuard.position.set(0, 0.475 * S, 0.085 * S);
    scannerPivot.add(triggerGuard);

    // ---- Sculpted Aerodynamic Scanner Head ----
    const headPath = [
        [0, L.headCenterY - 0.012 * S, L.headRearZ],
        [0, L.headCenterY, L.headRearZ + L.headLen * 0.34],
        [0, L.headCenterY + 0.008 * S, L.headRearZ + L.headLen * 0.72],
        [0, L.headCenterY + 0.004 * S, L.headFrontZ]
    ];
    const headHousing = markNamedPart(makeMesh(
        'scanner_head_housing',
        makeLoftSurface(headPath, [
            { t: 0.0, profile: sHeadRear, scale: 0.88 },
            { t: 0.22, profile: sHeadRear, scale: 1.0 },
            { t: 0.58, profile: sHeadMid, scale: 1.02 },
            { t: 0.88, profile: sHeadFront, scale: 1.0 },
            { t: 1.0, profile: sHeadFront, scale: 0.96 }
        ], { tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }),
        matBody
    ));
    scannerPivot.add(headHousing);

    const bumperOuter = makeSuperRect(L.frontW * 0.53, L.frontH * 0.53, 20, 3.4, false);
    const bumperInner = makeSuperRect(L.frontW * 0.41, L.frontH * 0.40, 20, 3.2, true);
    const frontBumper = markNamedPart(makeMesh(
        'scanner_front_bumper',
        makeBeveledExtrude(bumperOuter, 0.056 * S, 0.007 * S, {
            axis: 'z', holes: [bumperInner], cornerRadius: 0.006 * S, bevelSegments: 2
        }),
        matBumper
    ));
    frontBumper.position.set(0, L.headCenterY + 0.004 * S, L.headFrontZ - 0.022 * S);
    scannerPivot.add(frontBumper);

    const scanBay = markNamedPart(makeMesh(
        'scanner_optical_bay',
        makeRecessedPanel(L.frontW * 0.78, L.frontH * 0.72, 0.068 * S, 0.022 * S, 0.044 * S, 0.007 * S, { face: '+z' }),
        matBumper
    ));
    scanBay.position.set(0, L.headCenterY + 0.004 * S, L.headFrontZ - 0.024 * S);
    scannerPivot.add(scanBay);

    const lensBarrelGeo = makeLatheProfile([
        [0, 0], [L.rLens, 0], [L.rLens, 0.028 * S],
        [L.rLens * 0.76, 0.036 * S], [0, 0.036 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const lensBarrel = makeMesh(`scanner_collimator_${sx > 0 ? 'l' : 'r'}`, lensBarrelGeo, matMetal);
        lensBarrel.rotation.x = Math.PI * 0.5;
        lensBarrel.position.set(sx * 0.058 * S, L.headCenterY + 0.004 * S, L.headFrontZ - 0.042 * S);
        scannerPivot.add(lensBarrel);
    }
    lensBarrelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', scannerPivot, [0, L.headCenterY + 0.004 * S, L.headFrontZ - 0.030 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeMesh = makeMesh(
        'scanner_laser_diode',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))),
        matGlow, false
    );
    corePivot.add(diodeMesh);

    const scanWindow = markNamedPart(makeMesh(
        'scanner_optical_window',
        makeRoundedBox(L.frontW * 0.72, L.frontH * 0.64, 0.012 * S, 0.004 * S, 2, 2.4),
        matGlass, false
    ));
    scanWindow.position.set(0, L.headCenterY + 0.004 * S, L.headFrontZ - 0.004 * S);
    scannerPivot.add(scanWindow);

    // ---- Top Telemetry Console, Buttons & Status Lightbar ----
    const topDeck = markNamedPart(makeMesh(
        'scanner_top_console_bezel',
        makeRoundedBox(L.midW * 0.70, 0.034 * S, L.headLen * 0.44, 0.010 * S, 2, 2.5),
        matBumper
    ));
    topDeck.position.set(0, L.headCenterY + L.midH * 0.49, L.headRearZ + L.headLen * 0.56);
    scannerPivot.add(topDeck);

    mountSurfaceDecal('scanner_oled_screen', topDeck, matOled, [L.midW * 0.56, L.headLen * 0.34], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: scannerPivot
    });

    const btnGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.034 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const btn = makeMesh(`scanner_top_btn_${sx > 0 ? 'l' : 'r'}`, btnGeo, matMetal);
        btn.position.set(sx * 0.044 * S, L.headCenterY + L.midH * 0.48 + 0.008 * S, L.headRearZ + L.headLen * 0.24);
        scannerPivot.add(btn);
    }
    btnGeo.dispose();

    const statusBar = markNamedPart(makeMesh(
        'scanner_status_led_bar',
        makeRoundedBox(L.rearW * 0.66, 0.020 * S, 0.032 * S, 0.007 * S, 2, 2.4),
        matGlow, false
    ));
    statusBar.position.set(0, L.headCenterY + L.rearH * 0.49, L.headRearZ + 0.048 * S);
    scannerPivot.add(statusBar);

    // ---- Side Accent Plates & Hex Fasteners ----
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    for (const sx of [-1, 1]) {
        const sidePlate = makeMesh(
            `scanner_side_plate_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, L.midH * 0.42, L.headLen * 0.46, 0.008 * S, 2, 2.5),
            matMetal
        );
        sidePlate.position.set(sx * (L.midW * 0.49), L.headCenterY + 0.002 * S, L.headRearZ + L.headLen * 0.52);
        scannerPivot.add(sidePlate);

        for (const [bi, bz] of [L.headRearZ + L.headLen * 0.36, L.headRearZ + L.headLen * 0.68].entries()) {
            const bolt = makeMesh(`scanner_side_bolt_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, boltGeo, matBumper);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.midW * 0.52 + 0.006 * S), L.headCenterY + 0.002 * S, bz);
            scannerPivot.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- Rear Acoustic Beeper Vent & Battery Indicator (Back 3/4 Polish) ----
    const rearVent = markNamedPart(makeMesh(
        'scanner_rear_beeper_vent',
        makeRecessedPanel(L.rearW * 0.64, L.rearH * 0.56, 0.044 * S, 0.018 * S, 0.024 * S, 0.006 * S, { face: '-z' }),
        matBumper
    ));
    rearVent.position.set(0, L.headCenterY - 0.010 * S, L.headRearZ + 0.018 * S);
    scannerPivot.add(rearVent);

    const slatGeo = makeRoundedBox(L.rearW * 0.44, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const [si, sy] of [-0.024 * S, 0, 0.024 * S].entries()) {
        const slat = makeMesh(`scanner_rear_slat_${si + 1}`, slatGeo, matMetal);
        slat.position.set(0, L.headCenterY - 0.010 * S + sy, L.headRearZ + 0.006 * S);
        scannerPivot.add(slat);
    }
    slatGeo.dispose();

    // ---- Optional Active Laser Scan Fan (Structure Knob) ----
    if (L.hasScanBeam) {
        const beamLen = 0.42 * S;
        const beamPts = [
            [-0.045 * S, 0],
            [0.045 * S, 0],
            [0.24 * S, beamLen],
            [-0.24 * S, beamLen]
        ];
        const beamFan = markNamedPart(makeMesh(
            'scanner_laser_fan',
            makeBeveledExtrude(beamPts, 0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }),
            matBeam, false
        ));
        beamFan.rotation.x = Math.PI * 0.5;
        beamFan.position.set(0, L.headCenterY + 0.004 * S, L.headFrontZ - 0.008 * S);
        scannerPivot.add(beamFan);

        const beamLine = makeMesh(
            'scanner_laser_reticle_line',
            makeRoundedBox(0.46 * S, 0.010 * S, 0.010 * S, 0.004 * S, 2, 2.2),
            matGlow, false
        );
        beamLine.position.set(0, L.headCenterY + 0.004 * S, L.headFrontZ + beamLen - 0.010 * S);
        scannerPivot.add(beamLine);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.headTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', scannerPivot, [0, L.headCenterY + 0.004 * S, L.headFrontZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('grip', scannerPivot, [0, L.gripMidY, L.gripMidZ], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(scannerPivot, { name: 'col_scanner_body', type: 'box', parentNode: scannerPivot, layer: 'equipment' });
    if (cradleGroup) {
        addAutoCollider(cradleGroup, { name: 'col_scanner_cradle', type: 'box', parentNode: animGroup, layer: 'prop' });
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