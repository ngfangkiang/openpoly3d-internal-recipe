// Asset: barcode_scanner_gun | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Industrial cordless barcode scanner gun with optional desktop USB charging cradle,
// recessed optical laser emitter, articulated trigger, and rear OLED telemetry screen.

export const meta = {
    id: 'barcode_scanner_gun',
    name: 'Cordless Barcode Scanner Gun',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_scanner', 'laser_emitter'],
    sceneTags: ['retail', 'ecommerce', 'barcode', 'scanner', 'hardware', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retail_slate', options: ['retail_slate', 'warehouse_amber', 'clinical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.70, step: 0.04 },
        hasCradle: { type: 'boolean', group: 'structure', default: true },
        hasGuardBumper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retail Pro Docked', values: { colorway: 'retail_slate', accentColor: '', headLength: 0.58, hasCradle: true, hasGuardBumper: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Handheld', values: { colorway: 'clinical_white', accentColor: '', headLength: 0.48, hasCradle: false, hasGuardBumper: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Logistics Rig', values: { colorway: 'warehouse_amber', accentColor: '', headLength: 0.70, hasCradle: true, hasGuardBumper: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Laser Scan', values: { colorway: 'retail_slate', accentColor: '#FF3B6B', headLength: 0.58, hasCradle: true, hasGuardBumper: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rugged Cordless Unit', values: { colorway: 'warehouse_amber', accentColor: '#00E5FF', headLength: 0.62, hasCradle: false, hasGuardBumper: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pos_checkout_terminal', 'receipt_thermal_printer', 'nfc_payment_reader', 'warehouse_label_printer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retail_slate', 'warehouse_amber', 'clinical_white'], 'retail_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headLength = clamp(options.headLength, 0.48, 0.70, 0.58);
    const hasCradle = options.hasCradle !== undefined ? Boolean(options.hasCradle) : true;
    const hasGuardBumper = options.hasGuardBumper !== undefined ? Boolean(options.hasGuardBumper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headLength, hasCradle, hasGuardBumper, nightMode, scale: S });

    const PALETTES = {
        retail_slate: { body: '#3A4352', trigger: '#E0483E', rubber: '#22262E', metal: '#B8C4D0', cradle: '#2A303B', glow: '#FF3B5C' },
        warehouse_amber: { body: '#E59A24', trigger: '#262B33', rubber: '#1F232A', metal: '#9AA6B4', cradle: '#2B2F38', glow: '#FF453A' },
        clinical_white: { body: '#E9EEF4', trigger: '#2F6FD6', rubber: '#39424E', metal: '#C6D0DC', cradle: '#CFD8E3', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.retail_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const yBase = hasCradle ? 0.115 * S : 0;
    const L = strictLayout({
        S,
        yBase,
        cradleW: 0.52 * S,
        cradleH: 0.135 * S,
        cradleD: 0.64 * S,
        heelW: 0.21 * S,
        heelH: 0.088 * S,
        heelD: 0.26 * S,
        gripW: 0.165 * S,
        gripD: 0.205 * S,
        gripTopY: yBase + 0.56 * S,
        headLen: headLength * S,
        headFrontW: 0.295 * S,
        headFrontH: 0.255 * S,
        headRearW: 0.215 * S,
        headRearH: 0.185 * S,
        headY: yBase + 0.72 * S,
        headZMid: 0.10 * S,
        sm: roleProfile.smoothness
    });

    const matBody = makeMat('mat_scanner_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matCradle = makeMat('mat_scanner_cradle', 'primary_surface', {
        color: pal.cradle, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.35
    });
    const matRubber = makeMat('mat_scanner_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_scanner_grip_knurl', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matTrigger = makeMat('mat_scanner_trigger', 'secondary_trim', {
        color: pal.trigger, roughness: 0.32, metalness: 0.14
    });
    const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_scanner_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matLaser = makeMat('mat_scanner_laser', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retail_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
        if (matByName.mat_scanner_cradle) matByName.mat_scanner_cradle.color.set(p.cradle);
        if (matByName.mat_scanner_rubber) matByName.mat_scanner_rubber.color.set(p.rubber);
        if (matByName.mat_scanner_grip_knurl) matByName.mat_scanner_grip_knurl.color.set(p.rubber);
        if (matByName.mat_scanner_trigger) matByName.mat_scanner_trigger.color.set(p.trigger);
        if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
        if (matByName.mat_scanner_laser) {
            matByName.mat_scanner_laser.color.set(g);
            setDayEmissive(matByName.mat_scanner_laser, g, 0.45);
            setNightEmissive(matByName.mat_scanner_laser, g, 1.65);
        }
    });

    const cradleGroup = makeGroup('cradle_group');
    const scannerGroup = makeGroup('scanner_group');
    animGroup.add(cradleGroup, scannerGroup);

    // ---- 1. Optional Desktop Charging Cradle ----
    if (hasCradle) {
        const cradleBase = markNamedPart(makeMesh(
            'cradle_base',
            makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.036 * S, 3, L.sm, 0.90),
            matCradle
        ));
        cradleBase.position.set(0, L.cradleH * 0.5, 0.02 * S);
        cradleGroup.add(cradleBase);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, L.sm);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.cradleW * 0.37), 0.012 * S, 0.02 * S + sz * (L.cradleD * 0.37));
                cradleGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockWell = markNamedPart(makeMesh(
            'cradle_dock_well',
            makeRecessedPanel(L.heelW + 0.075 * S, 0.068 * S, L.heelD + 0.075 * S, 0.026 * S, 0.044 * S, 0.008 * S, { upAxis: '+y' }),
            matRubber
        ));
        dockWell.position.set(0, L.cradleH + 0.012 * S, -0.05 * S);
        cradleGroup.add(dockWell);

        const backStop = makeMesh(
            'cradle_heel_backstop',
            makeRoundedBox(L.heelW + 0.06 * S, 0.14 * S, 0.065 * S, 0.018 * S, 2, L.sm),
            matCradle
        );
        backStop.position.set(0, L.cradleH + 0.055 * S, -0.195 * S);
        cradleGroup.add(backStop);

        const pinGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.024 * S], [0.006 * S, 0.032 * S], [0, 0.032 * S]], 10);
        for (let i = -1; i <= 1; i++) {
            const pin = makeMesh(`cradle_pogo_pin_${i + 2}`, pinGeo, matBrass);
            pin.position.set(i * 0.038 * S, L.cradleH - 0.012 * S, -0.02 * S);
            cradleGroup.add(pin);
        }
        pinGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'cradle_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, L.sm),
            matMetal
        ));
        mountOnBounds(plaqueBezel, cradleBase, '+z', 0.010 * S, [0, -0.004 * S, 0], cradleGroup);

        const matCradleDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            const barX = 34;
            const widths = [8, 4, 12, 4, 6, 10, 4, 8, 6, 12, 4, 8];
            let cx = barX;
            for (const bw of widths) {
                ctx2d.fillRect(cx, 28, bw, h - 56);
                cx += bw + 7;
            }
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillStyle = '#E8F0F8';
            ctx2d.fillText('USB-C DOCK', 238, 68, w - 260);
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillStyle = glowHex;
            ctx2d.fillText('SYNC · 5V FAST', 238, 110, w - 260);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('cradle_plaque_face', plaqueBezel, matCradleDecal, [0.24 * S, 0.058 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: cradleGroup
        });

        const chargeLed = makeMesh('cradle_charge_led', makeRoundedBox(0.14 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4), matLaser, false);
        chargeLed.position.set(0, L.cradleH + 0.004 * S, 0.27 * S);
        cradleGroup.add(chargeLed);

        const usbPort = makeMesh(
            'cradle_rear_usbc_bay',
            makeRecessedPanel(0.11 * S, 0.052 * S, 0.036 * S, 0.014 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
            matMetal
        );
        usbPort.position.set(0, L.cradleH * 0.48, 0.02 * S - L.cradleD * 0.5 + 0.006 * S);
        cradleGroup.add(usbPort);
    }

    // ---- 2. Scanner Grip Heel, Ergonomic Handle & Trigger ----
    const gripHeel = markNamedPart(makeMesh(
        'scanner_grip_heel',
        makeRoundedBox(L.heelW, L.heelH, L.heelD, 0.026 * S, 3, L.sm, 0.92),
        matRubber
    ));
    gripHeel.position.set(0, L.yBase + L.heelH * 0.5, -0.055 * S);
    scannerGroup.add(gripHeel);

    const heelPlate = makeMesh(
        'scanner_heel_contact_plate',
        makeRoundedBox(L.heelW * 0.62, 0.016 * S, 0.055 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    heelPlate.position.set(0, L.yBase + 0.022 * S, -0.055 * S - L.heelD * 0.45);
    scannerGroup.add(heelPlate);

    const gripPath = [
        [0, L.yBase + 0.06 * S, -0.055 * S],
        [0, L.yBase + 0.24 * S, -0.020 * S],
        [0, L.yBase + 0.42 * S, 0.018 * S],
        [0, L.gripTopY + 0.03 * S, 0.045 * S]
    ];
    const gripStations = [
        { t: 0.0, profile: 'rect', scaleX: L.gripW * 0.54, scaleY: L.gripD * 0.54 },
        { t: 0.35, profile: 'rect', scaleX: L.gripW * 0.48, scaleY: L.gripD * 0.48 },
        { t: 0.72, profile: 'rect', scaleX: L.gripW * 0.50, scaleY: L.gripD * 0.52 },
        { t: 1.0, profile: 'rect', scaleX: L.gripW * 0.58, scaleY: L.gripD * 0.58 }
    ];
    const gripCore = markNamedPart(makeMesh(
        'scanner_grip_handle',
        makeLoftSurface(gripPath, gripStations, { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }),
        matBody
    ));
    scannerGroup.add(gripCore);

    const backstrapGeo = makeTaperedTube(
        [
            [0, L.yBase + 0.11 * S, -0.145 * S],
            [0, L.yBase + 0.28 * S, -0.115 * S],
            [0, L.yBase + 0.46 * S, -0.075 * S]
        ],
        [0.058 * S, 0.064 * S, 0.056 * S],
        12, 12,
        { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1], capEnds: true }
    );
    const gripBackstrap = markNamedPart(makeMesh('scanner_grip_backstrap', backstrapGeo, matGrip));
    scannerGroup.add(gripBackstrap);

    const fingerRibGeo = makeRoundedBox(L.gripW * 0.74, 0.028 * S, 0.042 * S, 0.010 * S, 2, L.sm);
    for (let i = 0; i < 3; i++) {
        const u = i / 2;
        const rib = makeMesh(`scanner_finger_rib_${i + 1}`, fingerRibGeo, matRubber);
        rib.position.set(0, L.yBase + (0.17 + u * 0.17) * S, (0.048 + u * 0.036) * S);
        rib.rotation.x = -0.22;
        scannerGroup.add(rib);
    }
    fingerRibGeo.dispose();

    const neckCollar = markNamedPart(makeMesh(
        'scanner_neck_collar',
        makeRoundedBox(L.gripW * 1.18, 0.10 * S, L.gripD * 1.24, 0.024 * S, 2, L.sm),
        matRubber
    ));
    neckCollar.position.set(0, L.gripTopY + 0.025 * S, 0.045 * S);
    neckCollar.rotation.x = 0.16;
    scannerGroup.add(neckCollar);

    // ---- 3. Articulated Trigger Pivot (Zeroed Rest Pose) ----
    const triggerPivotY = L.gripTopY - 0.025 * S;
    const triggerPivotZ = 0.125 * S;
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', scannerGroup, [0, triggerPivotY, triggerPivotZ], {
        role: 'trigger_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 0] }
    }));
    const trigPts = [
        [-0.025 * S, 0.015 * S],
        [0.048 * S, 0.005 * S],
        [0.062 * S, -0.055 * S],
        [0.042 * S, -0.125 * S],
        [0.005 * S, -0.128 * S],
        [-0.022 * S, -0.060 * S]
    ];
    const triggerBlade = markNamedPart(makeMesh(
        'scanner_trigger_blade',
        bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.082 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10),
        matTrigger
    ));
    triggerPivot.add(triggerBlade);

    // ---- 4. Tapered Overhanging Scan Head & Optical Muzzle ----
    const headRearZ = L.headZMid - L.headLen * 0.44;
    const headFrontZ = L.headZMid + L.headLen * 0.56;
    const headPath = [
        [0, L.headY - 0.022 * S, headRearZ],
        [0, L.headY - 0.006 * S, headRearZ + L.headLen * 0.34],
        [0, L.headY + 0.014 * S, headRearZ + L.headLen * 0.72],
        [0, L.headY + 0.026 * S, headFrontZ]
    ];
    const headStations = [
        { t: 0.0, profile: 'rect', scaleX: L.headRearW * 0.5, scaleY: L.headRearH * 0.5 },
        { t: 0.34, profile: 'rect', scaleX: (L.headRearW * 0.55 + L.headFrontW * 0.45) * 0.5, scaleY: (L.headRearH * 0.55 + L.headFrontH * 0.45) * 0.5 },
        { t: 0.72, profile: 'rect', scaleX: L.headFrontW * 0.48, scaleY: L.headFrontH * 0.48 },
        { t: 1.0, profile: 'rect', scaleX: L.headFrontW * 0.52, scaleY: L.headFrontH * 0.52 }
    ];
    const headBody = markNamedPart(makeMesh(
        'scanner_head_shell',
        makeLoftSurface(headPath, headStations, { tubularSeg: 16, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }),
        matBody
    ));
    scannerGroup.add(headBody);

    const muzzleY = L.headY + 0.026 * S;
    const scanBay = markNamedPart(makeMesh(
        'scanner_optical_bay',
        makeRecessedPanel(L.headFrontW * 0.90, L.headFrontH * 0.84, 0.065 * S, 0.028 * S, 0.048 * S, 0.010 * S, { upAxis: '+z' }),
        matRubber
    ));
    scanBay.position.set(0, muzzleY, headFrontZ - 0.010 * S);
    scannerGroup.add(scanBay);

    const scanGlass = markNamedPart(makeMesh(
        'scanner_optical_glass',
        makeRoundedBox(L.headFrontW * 0.70, L.headFrontH * 0.62, 0.014 * S, 0.005 * S, 2, 2.4),
        matGlass,
        false
    ));
    scanGlass.position.set(0, muzzleY, headFrontZ + 0.010 * S);
    scannerGroup.add(scanGlass);

    // ---- 5. Core Pivot (Spinning Optical Laser Prism & Slit) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', scannerGroup, [0, muzzleY, headFrontZ - 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const prismMesh = makeMesh(
        'scanner_laser_prism',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.16),
        matLaser,
        false
    );
    prismMesh.scale.set(1.15, 0.75, 0.65);
    const laserSlit = makeMesh(
        'scanner_laser_slit',
        makeRoundedBox(L.headFrontW * 0.56, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matLaser,
        false
    );
    corePivot.add(prismMesh, laserSlit);

    // ---- 6. Top Crown, Status LED Bar, Buttons & Speaker Grille (Top-Down Polish) ----
    const crownCap = markNamedPart(makeMesh(
        'scanner_top_crown',
        makeRoundedBox(L.headRearW * 0.82, 0.032 * S, L.headLen * 0.68, 0.012 * S, 2, L.sm),
        matMetal
    ));
    crownCap.position.set(0, L.headY + L.headFrontH * 0.50 + 0.004 * S, L.headZMid + 0.01 * S);
    crownCap.rotation.x = -0.07;
    scannerGroup.add(crownCap);

    const statusLed = markNamedPart(makeMesh(
        'scanner_status_led_bar',
        makeRoundedBox(L.headRearW * 0.56, 0.016 * S, 0.048 * S, 0.006 * S, 2, 2.4),
        matLaser,
        false
    ));
    statusLed.position.set(0, L.headY + L.headFrontH * 0.53 + 0.012 * S, L.headZMid + L.headLen * 0.22);
    statusLed.rotation.x = -0.07;
    scannerGroup.add(statusLed);

    const btnGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    for (let i = -1; i <= 1; i++) {
        const btn = makeMesh(`scanner_top_btn_${i + 2}`, btnGeo, i === 0 ? matTrigger : matRubber);
        btn.position.set(i * 0.048 * S, L.headY + L.headFrontH * 0.52 + 0.004 * S, L.headZMid - L.headLen * 0.14);
        btn.rotation.x = -0.07;
        scannerGroup.add(btn);
    }
    btnGeo.dispose();

    const speakerVent = makeMesh(
        'scanner_top_beeper_grille',
        makeRecessedPanel(0.095 * S, 0.018 * S, 0.068 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }),
        matRubber
    );
    speakerVent.position.set(0, L.headY + L.headFrontH * 0.52 + 0.008 * S, L.headZMid + 0.02 * S);
    speakerVent.rotation.x = -0.07;
    scannerGroup.add(speakerVent);

    // ---- 7. Rear OLED Telemetry Readout (Back 3/4 Polish) ----
    const rearDisplayBay = markNamedPart(makeMesh(
        'scanner_rear_oled_bay',
        makeRecessedPanel(L.headRearW * 0.80, L.headRearH * 0.72, 0.038 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matRubber
    ));
    rearDisplayBay.position.set(0, L.headY - 0.022 * S, headRearZ + 0.004 * S);
    scannerGroup.add(rearDisplayBay);

    const oledBackplate = makeMesh(
        'scanner_rear_oled_plate',
        makeRoundedBox(L.headRearW * 0.64, L.headRearH * 0.52, 0.016 * S, 0.004 * S, 2, 2.4),
        matCradle
    );
    oledBackplate.position.set(0, L.headY - 0.022 * S, headRearZ - 0.006 * S);
    scannerGroup.add(oledBackplate);

    const matOledDecal = makeCanvasDecal('mat_scanner_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('SCAN OK', 34, 68, 220);
        ctx2d.fillStyle = '#9FB2C8';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('98% BAT', 320, 68, 160);
        ctx2d.fillStyle = '#FFFFFF';
        const bars = [10, 5, 16, 6, 8, 14, 5, 10, 8, 16, 6, 12, 5, 14, 8];
        let bx = 36;
        for (const bw of bars) {
            ctx2d.fillRect(bx, 106, bw, 118);
            bx += bw + 12;
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 160, w - 56, 8);
        ctx2d.fillStyle = '#D8E4F0';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('SKU-8842-OP3D', 36, 276, w - 72);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: '#3FB950', dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('scanner_rear_oled_screen', oledBackplate, matOledDecal, [L.headRearW * 0.58, L.headRearH * 0.46], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: scannerGroup
    });

    // ---- 8. Side Trim Plates, Fasteners & Asymmetric Wireless Module ----
    const fastenerGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
    fastenerGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const sidePlate = makeMesh(
            `scanner_side_plate_${sideTag}`,
            makeRoundedBox(0.024 * S, L.headRearH * 0.42, L.headLen * 0.46, 0.008 * S, 2, L.sm),
            matMetal
        );
        sidePlate.position.set(sx * (L.headFrontW * 0.46), L.headY + 0.002 * S, L.headZMid - 0.02 * S);
        scannerGroup.add(sidePlate);

        for (const sz of [-0.14, 0.10]) {
            const bolt = makeMesh(`scanner_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, fastenerGeo, matBrass);
            bolt.position.set(sx * (L.headFrontW * 0.48), L.headY + 0.002 * S, L.headZMid + sz * S);
            scannerGroup.add(bolt);
        }
    }
    fastenerGeo.dispose();

    const btPod = makeMesh(
        'scanner_wireless_pod_l',
        makeRoundedBox(0.032 * S, 0.072 * S, 0.11 * S, 0.012 * S, 2, L.sm),
        matRubber
    );
    btPod.position.set(L.headRearW * 0.50, L.headY - 0.014 * S, headRearZ + 0.11 * S);
    scannerGroup.add(btPod);

    // ---- 9. Optional Rugged Shock Bumper & Heel Lanyard D-Ring ----
    if (hasGuardBumper) {
        const bx = L.headFrontW * 0.525;
        const by = L.headFrontH * 0.515;
        const bz = headFrontZ - 0.012 * S;
        const bumperLoop = [
            [-bx, muzzleY - by * 0.82, bz],
            [0, muzzleY - by, bz],
            [bx, muzzleY - by * 0.82, bz],
            [bx, muzzleY + by * 0.82, bz],
            [0, muzzleY + by, bz],
            [-bx, muzzleY + by * 0.82, bz]
        ];
        const muzzleBumper = markNamedPart(makeMesh(
            'scanner_shock_bumper',
            makeTaperedTube(bumperLoop, 0.030 * S, 24, 10, { closed: true, profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] }),
            matRubber
        ));
        scannerGroup.add(muzzleBumper);

        const rearBumper = makeMesh(
            'scanner_rear_crown_bumper',
            makeRoundedBox(L.headRearW * 0.96, 0.044 * S, 0.075 * S, 0.018 * S, 2, L.sm),
            matRubber
        );
        rearBumper.position.set(0, L.headY + L.headRearH * 0.44, headRearZ + 0.038 * S);
        scannerGroup.add(rearBumper);

        const lanyardGeo = makeTaperedTube(
            [
                [-0.032 * S, L.yBase + 0.048 * S, -0.055 * S - L.heelD * 0.46],
                [-0.036 * S, L.yBase + 0.048 * S, -0.055 * S - L.heelD * 0.64],
                [0.036 * S, L.yBase + 0.048 * S, -0.055 * S - L.heelD * 0.64],
                [0.032 * S, L.yBase + 0.048 * S, -0.055 * S - L.heelD * 0.46]
            ],
            0.011 * S, 12, 8, { capEnds: true }
        );
        const lanyardRing = markNamedPart(makeMesh('scanner_lanyard_ring', lanyardGeo, matMetal));
        scannerGroup.add(lanyardRing);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.headY + L.headFrontH * 0.5 + 0.16 * S, L.headZMid], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', scannerGroup, [0, L.yBase + 0.30 * S, -0.01 * S], [0, 0, 0], { provides: 'tool' });
    addSocket('muzzle_fx', scannerGroup, [0, muzzleY, headFrontZ + 0.028 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(scannerGroup, { name: 'col_scanner_body', type: 'box', parentNode: scannerGroup, layer: 'prop' });
    if (hasCradle) {
        addAutoCollider(cradleGroup, { name: 'col_scanner_cradle', type: 'box', parentNode: cradleGroup, layer: 'prop' });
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